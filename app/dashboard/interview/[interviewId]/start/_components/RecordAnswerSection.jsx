"use client";

import Webcam from "react-webcam";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Mic,
  StopCircle,
  LoaderCircle,
} from "lucide-react";
import { toast } from "sonner";

function RecordAnswerSection({
  mockInterviewQuestion,
  activeQuestionIndex,
  interviewData,
}) {
  const [isRecording, setIsRecording] = useState(false);
  const [userAnswer, setUserAnswer] = useState("");
  const [liveTranscript, setLiveTranscript] = useState("");
  const [loading, setLoading] = useState(false);
  const [speechError, setSpeechError] = useState("");

  const recognitionRef = useRef(null);
  const recognitionRunningRef = useRef(false);

  // --------------------------------------------------
  // Initialize Speech Recognition
  // --------------------------------------------------

  useEffect(() => {
    if (typeof window === "undefined") return;

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSpeechError(
        "Speech recognition is not supported in this browser. Please use Google Chrome."
      );
      return;
    }

    const recognition = new SpeechRecognition();

    // Keep listening until user presses Stop
    recognition.continuous = true;

    // Show live/interim speech
    recognition.interimResults = true;

    // Indian English
    recognition.lang = "en-IN";

    recognition.onstart = () => {
      console.log("Speech recognition started");

      recognitionRunningRef.current = true;
      setIsRecording(true);
      setSpeechError("");
    };

    recognition.onresult = (event) => {
      let finalText = "";
      let interimText = "";

      for (
        let i = event.resultIndex;
        i < event.results.length;
        i++
      ) {
        const transcript =
          event.results[i][0]?.transcript || "";

        if (event.results[i].isFinal) {
          finalText += transcript;
        } else {
          interimText += transcript;
        }
      }

      // Show what Chrome is currently hearing
      setLiveTranscript(interimText);

      // Add only finalized speech to the actual answer
      if (finalText.trim()) {
        setUserAnswer((previous) => {
          const separator =
            previous && !previous.endsWith(" ")
              ? " "
              : "";

          return (
            previous +
            separator +
            finalText.trim() +
            " "
          );
        });
      }

      console.log("Interim:", interimText);
      console.log("Final:", finalText);
    };

    recognition.onerror = (event) => {
      console.error(
        "Speech recognition error:",
        event.error
      );

      recognitionRunningRef.current = false;

      if (event.error === "not-allowed") {
        setSpeechError(
          "Microphone permission was denied. Please allow microphone access in Chrome."
        );
        setIsRecording(false);
      } else if (event.error === "audio-capture") {
        setSpeechError(
          "No microphone was detected. Please check your microphone."
        );
        setIsRecording(false);
      } else if (event.error === "no-speech") {
        // Don't show this as a serious error.
        console.log("No speech detected.");
      } else if (event.error === "aborted") {
        console.log("Speech recognition aborted.");
      } else {
        setSpeechError(
          "Speech recognition error: " + event.error
        );
      }
    };

    recognition.onend = () => {
      console.log("Speech recognition ended");

      recognitionRunningRef.current = false;
      setIsRecording(false);
      setLiveTranscript("");
    };

    recognitionRef.current = recognition;

    return () => {
      recognitionRunningRef.current = false;

      try {
        recognition.stop();
      } catch (error) {
        console.log("Recognition cleanup");
      }

      recognitionRef.current = null;
    };
  }, []);

  // --------------------------------------------------
  // Start Recording
  // --------------------------------------------------

  const startRecording = () => {
    const recognition = recognitionRef.current;

    if (!recognition) {
      toast.error(
        "Speech recognition is not available."
      );
      return;
    }

    // Prevent duplicate start()
    if (recognitionRunningRef.current) {
      console.log(
        "Speech recognition is already running."
      );
      return;
    }

    // New answer
    setUserAnswer("");
    setLiveTranscript("");
    setSpeechError("");

    try {
      recognitionRunningRef.current = true;
      recognition.start();

      console.log("Starting recording...");
    } catch (error) {
      recognitionRunningRef.current = false;

      console.error(
        "Start recognition error:",
        error
      );

      toast.error(
        "Could not start microphone. Please try again."
      );
    }
  };

  // --------------------------------------------------
  // Stop Recording
  // --------------------------------------------------

  const stopRecording = () => {
    const recognition = recognitionRef.current;

    if (!recognition) return;

    if (!recognitionRunningRef.current) {
      return;
    }

    try {
      recognition.stop();

      console.log("Stopping recording...");
    } catch (error) {
      console.error(
        "Stop recognition error:",
        error
      );

      recognitionRunningRef.current = false;
      setIsRecording(false);
    }
  };

  // --------------------------------------------------
  // Submit Answer
  // --------------------------------------------------

  const submitAnswer = async () => {
    const finalAnswer = userAnswer.trim();

    if (!finalAnswer) {
      toast.error(
        "No answer detected. Please record your answer."
      );
      return;
    }

    setLoading(true);

    try {
      const currentQuestion =
        mockInterviewQuestion?.[activeQuestionIndex];

      if (!currentQuestion) {
        throw new Error(
          "Current interview question was not found."
        );
      }

      // ----------------------------------------------
      // Evaluate answer using your existing API
      // ----------------------------------------------

      const response = await fetch(
        "/api/ai/evaluate-answer",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            question: currentQuestion.question,

            correctAnswer:
              currentQuestion.answer,

            userAnswer: finalAnswer,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.error ||
            "Failed to evaluate answer."
        );
      }

      const evaluation = data.evaluation;

      // ----------------------------------------------
      // Save answer using your existing API
      // ----------------------------------------------

      const saveResponse = await fetch(
        "/api/answers",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            interviewId: interviewData?._id,

            questionIndex:
              activeQuestionIndex,

            question:
              currentQuestion.question,

            correctAnswer:
              currentQuestion.answer,

            userAnswer: finalAnswer,

            rating: evaluation.rating,

            feedback:
              evaluation.feedback,
          }),
        }
      );

      const saveData =
        await saveResponse.json();

      if (
        !saveResponse.ok ||
        !saveData.success
      ) {
        throw new Error(
          saveData.error ||
            "Failed to save answer."
        );
      }

      toast.success(
        `Answer saved! Rating: ${evaluation.rating}/10`
      );
    } catch (error) {
      console.error(
        "Submit answer error:",
        error
      );

      toast.error(
        error.message ||
          "Failed to submit answer."
      );
    } finally {
      setLoading(false);
    }
  };

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <div className="w-full">

      {/* Webcam */}
      <div className="relative">
        <Webcam
          mirrored
          audio={false}
          style={{
            height: 300,
            width: "100%",
            zIndex: 10,
            objectFit: "cover",
          }}
        />
      </div>

      {/* Recording Controls */}
      <div className="flex flex-col items-center">

        <Button
          disabled={loading}
          variant="outline"
          className="my-6"
          onClick={
            isRecording
              ? stopRecording
              : startRecording
          }
        >
          {isRecording ? (
            <span className="text-red-600 flex gap-2 items-center">
              <StopCircle />
              Stop Recording
            </span>
          ) : (
            <span className="text-primary flex gap-2 items-center">
              <Mic />
              Record Answer
            </span>
          )}
        </Button>

        {/* Speech Error */}
        {speechError && (
          <div className="w-full p-3 mb-4 border rounded-lg text-red-600 bg-red-50">
            {speechError}
          </div>
        )}

        {/* Live Transcript */}
        {isRecording && (
          <div className="w-full border rounded-lg p-4 bg-yellow-50">
            <h3 className="font-semibold mb-2 text-yellow-700">
              🎤 Listening...
            </h3>

            <p className="text-gray-700 leading-7">
              {liveTranscript ||
                "Start speaking..."}
            </p>
          </div>
        )}

        {/* Final Answer */}
        {userAnswer && (
          <div className="w-full border rounded-lg p-4 mt-4">
            <h3 className="font-semibold mb-2">
              Your Answer
            </h3>

            <p className="text-gray-700 leading-7">
              {userAnswer}
            </p>
          </div>
        )}

        {/* AI Evaluation Loading */}
        {loading && (
          <div className="flex items-center gap-2 mt-4">
            <LoaderCircle className="animate-spin" />

            <span>
              AI is evaluating your answer...
            </span>
          </div>
        )}

        {/* Submit */}
        {userAnswer &&
          !isRecording &&
          !loading && (
            <Button
              className="mt-4 w-full"
              onClick={submitAnswer}
            >
              Submit Answer
            </Button>
          )}
      </div>
    </div>
  );
}

export default RecordAnswerSection;