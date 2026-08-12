"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LoaderCircle } from "lucide-react";

function MCQTest() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const jobRole = searchParams.get("jobRole") || "";
  const topic = searchParams.get("topic") || "";
  const difficulty =
    searchParams.get("difficulty") || "Medium";

  const [questions, setQuestions] = useState([]);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [currentQuestion, setCurrentQuestion] =
    useState(0);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const generateQuestions = async () => {
      if (!jobRole || !topic) {
        setError("Job role and topic are required.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          "/api/mcq/generate",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              jobRole,
              topic,
              difficulty,
            }),
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.error ||
              "Unable to generate test."
          );
        }

        setQuestions(data.questions || []);
      } catch (error) {
        console.error(
          "Generate MCQ error:",
          error
        );

        setError(
          error.message ||
            "Unable to generate test."
        );
      } finally {
        setLoading(false);
      }
    };

    generateQuestions();
  }, [jobRole, topic, difficulty]);

  const selectAnswer = (answer) => {
    setSelectedAnswers((previous) => ({
      ...previous,
      [currentQuestion]: answer,
    }));
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(
        currentQuestion + 1
      );
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(
        currentQuestion - 1
      );
    }
  };

  const submitTest = async () => {
    try {
      setSubmitting(true);

      let score = 0;

      questions.forEach(
        (question, index) => {
          if (
            selectedAnswers[index] ===
            question.correctAnswer
          ) {
            score++;
          }
        }
      );

      const result = {
        score,
        total: questions.length,
        jobRole,
        topic,
        difficulty,
      };

      // Save result permanently in MongoDB
      const response = await fetch(
        "/api/mcq/results",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(result),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.error ||
            "Failed to save MCQ result."
        );
      }

      // Temporary data for result page
      sessionStorage.setItem(
        "mcqResult",
        JSON.stringify(result)
      );

      router.push("/dashboard/mcq/result");
    } catch (error) {
      console.error(
        "Submit MCQ error:",
        error
      );

      alert(
        error.message ||
          "Failed to submit MCQ test."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="flex items-center gap-3">
          <LoaderCircle className="animate-spin" />

          <p>
            Generating your 20 questions...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-5">
        <div className="text-center">
          <h2 className="font-bold text-xl text-red-600">
            Unable to generate test
          </h2>

          <p className="text-gray-500 mt-3">
            {error}
          </p>

          <Button
            className="mt-5"
            onClick={() =>
              router.push("/dashboard/mcq")
            }
          >
            Back to MCQ
          </Button>
        </div>
      </div>
    );
  }

  if (!questions.length) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <p>No questions were generated.</p>
      </div>
    );
  }

  const question = questions[currentQuestion];

  const answeredCount =
    Object.keys(selectedAnswers).length;

  const isLastQuestion =
    currentQuestion === questions.length - 1;

  const allAnswered =
    answeredCount === questions.length;

  return (
    <div className="p-5 md:p-10 max-w-4xl mx-auto">

      {/* Header */}
      <div className="mb-6">

        <h1 className="font-bold text-2xl">
          MCQ Test
        </h1>

        <p className="text-gray-500 mt-1">
          {jobRole} • {difficulty}
        </p>

        <p className="text-gray-500">
          {topic}
        </p>

      </div>

      {/* Progress */}
      <div className="border rounded-lg p-4 mb-6">

        <div className="flex justify-between text-sm mb-2">

          <span>
            Question {currentQuestion + 1} of{" "}
            {questions.length}
          </span>

          <span>
            {answeredCount}/{questions.length} answered
          </span>

        </div>

        <div className="w-full bg-gray-200 rounded-full h-2">

          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{
              width: `${
                ((currentQuestion + 1) /
                  questions.length) *
                100
              }%`,
            }}
          />

        </div>

      </div>

      {/* Question */}
      <div className="border rounded-xl p-6 shadow-sm">

        <div className="flex justify-between items-start gap-4">

          <h2 className="font-semibold text-lg">
            {currentQuestion + 1}.{" "}
            {question.question}
          </h2>

          <span className="text-sm whitespace-nowrap bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
            1 Mark
          </span>

        </div>

        {/* Options */}
        <div className="space-y-3 mt-6">

          {question.options.map(
            (option, index) => {

              const selected =
                selectedAnswers[
                  currentQuestion
                ] === option;

              return (
                <button
                  key={index}
                  type="button"
                  onClick={() =>
                    selectAnswer(option)
                  }
                  className={`w-full text-left border rounded-lg p-4 transition ${
                    selected
                      ? "border-blue-600 bg-blue-50"
                      : "hover:bg-gray-50"
                  }`}
                >

                  <div className="flex items-center gap-3">

                    <div
                      className={`w-6 h-6 rounded-full border flex items-center justify-center text-sm ${
                        selected
                          ? "bg-blue-600 text-white border-blue-600"
                          : "text-gray-500"
                      }`}
                    >
                      {String.fromCharCode(
                        65 + index
                      )}
                    </div>

                    <span>
                      {option}
                    </span>

                  </div>

                </button>
              );
            }
          )}

        </div>

      </div>

      {/* Navigation */}
      <div className="flex justify-between gap-4 mt-6">

        <Button
          variant="outline"
          onClick={previousQuestion}
          disabled={currentQuestion === 0}
        >
          Previous
        </Button>

        {!isLastQuestion ? (
          <Button
            onClick={nextQuestion}
          >
            Next
          </Button>
        ) : (
          <Button
            onClick={submitTest}
            disabled={
              submitting || !allAnswered
            }
          >
            {submitting
              ? "Submitting..."
              : "Submit Test"}
          </Button>
        )}

      </div>

      {/* Last question warning */}
      {isLastQuestion &&
        !allAnswered && (
          <p className="text-sm text-red-500 text-right mt-3">
            Please answer all 20 questions before
            submitting.
          </p>
        )}

    </div>
  );
}

export default MCQTest;