"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

function InterviewItemCard({ interview }) {
  const router = useRouter();

  const interviewId = interview?._id;

  const onStart = () => {
    if (!interviewId) return;

    router.push(`/dashboard/interview/${interviewId}/start`);
  };

  const onFeedbackPress = () => {
    if (!interviewId) return;

    router.push(`/dashboard/interview/${interviewId}/feedback`);
  };

  const createdDate = interview?.createdAt
    ? new Date(interview.createdAt).toLocaleDateString()
    : "N/A";

  return (
    <div className="border rounded-xl p-5 shadow-sm bg-white">
      <div className="flex justify-between items-start gap-3">
        <div>
          <h3 className="font-bold text-lg">
            {interview?.jobRole || "Interview"}
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            {interview?.experience || 0} Years of Experience
          </p>

          <p className="text-xs text-gray-400 mt-2">
            Created: {createdDate}
          </p>
        </div>

        <span className="text-xs px-2 py-1 rounded-full bg-gray-100">
          {interview?.interviewType || "Mixed"}
        </span>
      </div>

      <div className="flex gap-3 mt-5">
        <Button
          size="sm"
          className="w-full"
          onClick={onStart}
        >
          Start
        </Button>

        <Button
          size="sm"
          variant="outline"
          className="w-full"
          onClick={onFeedbackPress}
        >
          Feedback
        </Button>
      </div>
    </div>
  );
}

export default InterviewItemCard;