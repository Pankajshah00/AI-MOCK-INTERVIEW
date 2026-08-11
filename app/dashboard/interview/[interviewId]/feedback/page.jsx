"use client";

import React, { useEffect, useState } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

import { ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useParams, useRouter } from "next/navigation";

function Feedback() {
  const params = useParams();
  const interviewId = params?.interviewId;

  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  useEffect(() => {
    if (interviewId) {
      getFeedback();
    }
  }, [interviewId]);

  const getFeedback = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `/api/answers?interviewId=${interviewId}`
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.error || "Failed to fetch feedback."
        );
      }

      setFeedbackList(data.answers || []);
    } catch (error) {
      console.error("Feedback error:", error);
    } finally {
      setLoading(false);
    }
  };

  const averageRating =
    feedbackList.length > 0
      ? (
          feedbackList.reduce(
            (sum, item) =>
              sum + Number(item.rating || 0),
            0
          ) / feedbackList.length
        ).toFixed(1)
      : "N/A";

  if (loading) {
    return (
      <div className="p-10 text-center">
        Loading feedback...
      </div>
    );
  }

  return (
    <div className="p-5 md:p-10">
      {feedbackList.length === 0 ? (
        <div className="text-center">
          <h2 className="font-bold text-xl text-gray-500">
            No Interview Feedback Record Found
          </h2>

          <p className="text-gray-500 mt-3">
            Complete at least one interview answer
            to see your feedback.
          </p>

          <Button
            className="mt-5"
            onClick={() =>
              router.push(
                `/dashboard/interview/${interviewId}/start`
              )
            }
          >
            Back to Interview
          </Button>
        </div>
      ) : (
        <>
          <h1 className="text-2xl font-bold">
            Congratulations! 🎉
          </h1>

          <p className="text-gray-500 mt-2">
            Here is your interview feedback.
          </p>

          <div className="mt-6 border rounded-xl p-6">
            <p className="text-gray-500">
              Your overall interview rating
            </p>

            <h2 className="text-3xl font-bold text-primary mt-2">
              {averageRating}/10
            </h2>
          </div>

          <h2 className="text-sm text-gray-500 mt-6">
            Find below each interview question,
            the expected answer, your answer, and
            feedback for improvement.
          </h2>

          {feedbackList.map((item, index) => (
            <Collapsible
              key={item._id || index}
              className="mt-7 border rounded-xl"
            >
              <CollapsibleTrigger className="w-full p-4 flex justify-between text-left">
                <div>
                  <p className="text-sm text-gray-500">
                    Question {index + 1}
                  </p>

                  <h3 className="font-semibold mt-1">
                    {item.question}
                  </h3>
                </div>

                <ChevronsUpDown className="h-5 w-5" />
              </CollapsibleTrigger>

              <CollapsibleContent className="p-4 space-y-4">
                <div className="p-3 border rounded-lg bg-green-50 text-sm text-green-900">
                  <strong>
                    Expected Answer:
                  </strong>

                  <p className="mt-1">
                    {item.correctAnswer}
                  </p>
                </div>

                <div className="p-3 border rounded-lg bg-blue-50 text-sm">
                  <strong>
                    Your Answer:
                  </strong>

                  <p className="mt-1">
                    {item.userAnswer}
                  </p>
                </div>

                <div className="p-3 border rounded-lg bg-purple-50 text-sm">
                  <strong>
                    AI Feedback:
                  </strong>

                  <p className="mt-1">
                    {item.feedback}
                  </p>
                </div>

                <div className="p-3 border rounded-lg">
                  <strong>
                    Rating:
                  </strong>

                  <span className="ml-2 font-bold">
                    {item.rating}/10
                  </span>
                </div>
              </CollapsibleContent>
            </Collapsible>
          ))}

          <div className="flex justify-end mt-8">
            <Button
              onClick={() =>
                router.replace("/dashboard")
              }
            >
              Go Home
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

export default Feedback;