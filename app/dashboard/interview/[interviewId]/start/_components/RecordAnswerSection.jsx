"use client";

import Webcam from "react-webcam";
import Image from "next/image";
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
  const [loading, setLoading] = useState(false);
  const [speechError, setSpeechError] = useState("");

  const recognitionRef = useRef(null);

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

    recognition.continuous = true;
    recognition.interimResults = true;

    // Indian English
    recognition.lang = "en-IN";

    recognition.onstart = () => {
      console.log("Speech recognition started");
      setIsRecording(true);
      setSpeechError("");
    };

    recognition.onresult = (event) => {
      let finalTranscript = "";
      let interimTranscript = "";

      for (
        let i = event.resultIndex;
        i < event.results.length;
        i++
      ) {
        const transcript =
          event.results[i][0].transcript;

        if (event.results[i].isFinal) {
          finalTranscript += transcript + " ";
        } else {
          interimTranscript += transcript;
        }
      }

      console.log(
        "Final:",
        finalTranscript
      );

      console.log(
        "Interim:",
        interimTranscript
      );

      if (finalTranscript) {
        setUserAnswer((previous) => {
          return (
            previous +
            finalTranscript
          );
        });
      }
    };

    recognition.onerror = (event) => {
      console.error(
        "Speech recognition error:",
        event.error
      );

      if (event.error === "not-allowed") {
        setSpeechError(
          "Microphone permission was denied. Please allow microphone access."
        );
      } else if (
        event.error === "no-speech"
      ) {
        console.log(
          "No speech detected."
        );
      } else {
        setSpeechError(
          "Speech recognition error: " +
            event.error
        );
      }

      setIsRecording(false);
    };

    recognition.onend = () => {
      console.log(
        "Speech recognition ended"
      );

      setIsRecording(false);
    };

    recognitionRef.current =
      recognition;

    return () => {
      try {
        recognition.stop();
      } catch (error) {
        console.log(
          "Recognition cleanup"
        );
      }

      recognitionRef.current = null;
    };
  }, []);

  const startRecording = () => {
    if (!recognitionRef.current) {
      toast.error(
        "Speech recognition is not available."
      );
      return;
    }

    if (isRecording) {
      return;
    }

    setUserAnswer("");
    setSpeechError("");

    try {
      recognitionRef.current.start();
    } catch (error) {
      console.error(
        "Start recognition error:",
        error
      );
    }
  };

  const stopRecording = () => {
    if (!recognitionRef.current) {
      return;
    }

    try {
      recognitionRef.current.stop();
    } catch (error) {
      console.error(
        "Stop recognition error:",
        error
      );
    }

    setIsRecording(false);
  };

  const submitAnswer = async () => {
    if (!userAnswer.trim()) {
      toast.error(
        "No answer detected. Please record your answer."
      );
      return;
    }

    setLoading(true);

    try {
      const currentQuestion =
        mockInterviewQuestion[
          activeQuestionIndex
        ];

      const response = await fetch(
        "/api/ai/evaluate-answer",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            question:
              currentQuestion.question,

            correctAnswer:
              currentQuestion.answer,

            userAnswer:
              userAnswer.trim(),
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.error ||
            "Failed to evaluate answer."
        );
      }

      const evaluation =
        data.evaluation;

      const saveResponse =
        await fetch("/api/answers", {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            interviewId:
              interviewData._id,

            questionIndex:
              activeQuestionIndex,

            question:
              currentQuestion.question,

            correctAnswer:
              currentQuestion.answer,

            userAnswer:
              userAnswer.trim(),

            rating:
              evaluation.rating,

            feedback:
              evaluation.feedback,
          }),
        });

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

  return (
    <div>
      {/* Webcam */}
      <div className="relative rounded-xl overflow-hidden border">
        <Image
          src="/image.png"
          alt=""
          width={400}
          height={400}
          className="absolute"
        />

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

      {/* Recording button */}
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

        {/* Error */}
        {speechError && (
          <div className="w-full p-3 mb-4 border rounded-lg text-red-600 bg-red-50">
            {speechError}
          </div>
        )}

        {/* Answer */}
        {userAnswer && (
          <div className="w-full border rounded-lg p-4">
            <h3 className="font-semibold mb-2">
              Your Answer
            </h3>

            <p className="text-gray-700 leading-7">
              {userAnswer}
            </p>
          </div>
        )}

        {loading && (
          <div className="flex items-center gap-2 mt-4">
            <LoaderCircle className="animate-spin" />

            <span>
              AI is evaluating your answer...
            </span>
          </div>
        )}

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