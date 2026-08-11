"use client";

import React, { useEffect, useState } from "react";
import QuestionSection from "./_components/QuestionsSection";
import { useParams, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";

const RecordAnswerSection = dynamic(
  () => import("./_components/RecordAnswerSection"),
  {
    ssr: false,
  }
);

function StartInterview() {
  const params = useParams();
  const router = useRouter();

  const interviewId = params?.interviewId;

  const [interviewData, setInterviewData] = useState(null);
  const [mockInterviewQuestion, setMockInterviewQuestion] = useState([]);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (interviewId) {
      getInterviewDetails();
    }
  }, [interviewId]);

  const getInterviewDetails = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `/api/interviews/${interviewId}`
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.error || "Failed to load interview"
        );
      }

      const interview = data.interview;

      setInterviewData(interview);
      setMockInterviewQuestion(interview.questions || []);
    } catch (error) {
      console.error("Interview loading error:", error);
    } finally {
      setLoading(false);
    }
  };

  const goToNextQuestion = () => {
    if (
      activeQuestionIndex <
      mockInterviewQuestion.length - 1
    ) {
      setActiveQuestionIndex(
        activeQuestionIndex + 1
      );
    }
  };

  const goToPreviousQuestion = () => {
    if (activeQuestionIndex > 0) {
      setActiveQuestionIndex(
        activeQuestionIndex - 1
      );
    }
  };

  const endInterview = () => {
    router.push(
      `/dashboard/interview/${interviewId}/feedback`
    );
  };

  if (loading) {
    return (
      <div className="p-10 text-center">
        Loading interview...
      </div>
    );
  }

  if (!interviewData || mockInterviewQuestion.length === 0) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-xl font-bold">
          Interview not found
        </h2>

        <Button
          className="mt-5"
          onClick={() => router.push("/dashboard")}
        >
          Back to Dashboard
        </Button>
      </div>
    );
  }

  return (
    <div className="p-5 md:p-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">
          {interviewData.jobRole}
        </h1>

        <p className="text-gray-500">
          {interviewData.interviewType} Interview •{" "}
          {interviewData.difficulty}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <QuestionSection
          mockInterviewQuestion={mockInterviewQuestion}
          activeQuestionIndex={activeQuestionIndex}
        />

        <RecordAnswerSection
          mockInterviewQuestion={mockInterviewQuestion}
          activeQuestionIndex={activeQuestionIndex}
          interviewData={interviewData}
        />
      </div>

      <div className="flex justify-between gap-4 mt-8">
        <Button
          variant="outline"
          disabled={activeQuestionIndex === 0}
          onClick={goToPreviousQuestion}
        >
          Previous Question
        </Button>

        {activeQuestionIndex <
        mockInterviewQuestion.length - 1 ? (
          <Button onClick={goToNextQuestion}>
            Next Question
          </Button>
        ) : (
          <Button onClick={endInterview}>
            End Interview
          </Button>
        )}
      </div>

      <p className="text-center text-sm text-gray-500 mt-4">
        Question {activeQuestionIndex + 1} of{" "}
        {mockInterviewQuestion.length}
      </p>
    </div>
  );
}

export default StartInterview;