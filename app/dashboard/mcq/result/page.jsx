"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, Award } from "lucide-react";
import Link from "next/link";

function MCQResultPage() {
  const [result, setResult] = useState(null);

  useEffect(() => {
    const savedResult =
      sessionStorage.getItem("mcqResult");

    if (savedResult) {
      setResult(JSON.parse(savedResult));
    }
  }, []);

  if (!result) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-bold text-xl">
            Result not found
          </h2>

          <Link href="/dashboard/mcq">
            <Button className="mt-4">
              Back to MCQ
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const percentage = Math.round(
    (result.score / result.total) * 100
  );

  let performance = "";

  if (percentage >= 80) {
    performance = "Excellent";
  } else if (percentage >= 60) {
    performance = "Good";
  } else if (percentage >= 40) {
    performance = "Average";
  } else {
    performance = "Needs Improvement";
  }

  return (
    <div className="p-5 md:p-10 max-w-3xl mx-auto">

      {/* Header */}
      <div className="text-center">
        <Award className="mx-auto w-14 h-14 text-blue-600" />

        <h1 className="font-bold text-3xl mt-4">
          MCQ Result
        </h1>

        <p className="text-gray-500 mt-2">
          {result.jobRole}
        </p>

        <p className="text-gray-500">
          {result.topic}
        </p>
      </div>

      {/* Score */}
      <div className="border rounded-xl p-8 mt-8 text-center shadow-sm">

        <p className="text-gray-500">
          Your Score
        </p>

        <h2 className="text-5xl font-bold text-blue-600 mt-2">
          {result.score}/{result.total}
        </h2>

        <p className="text-xl font-semibold mt-3">
          {percentage}%
        </p>

        <div className="mt-5">
          <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-medium">
            {performance}
          </span>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 gap-4 mt-6">

        <div className="border rounded-lg p-5 text-center">
          <CheckCircle2 className="mx-auto text-green-600" />

          <p className="text-gray-500 mt-2">
            Correct
          </p>

          <p className="text-2xl font-bold text-green-600">
            {result.score}
          </p>
        </div>

        <div className="border rounded-lg p-5 text-center">
          <XCircle className="mx-auto text-red-600" />

          <p className="text-gray-500 mt-2">
            Wrong
          </p>

          <p className="text-2xl font-bold text-red-600">
            {result.total - result.score}
          </p>
        </div>

      </div>

      {/* Test Information */}
      <div className="border rounded-lg p-5 mt-6">

        <h3 className="font-semibold text-lg">
          Test Details
        </h3>

        <div className="mt-4 space-y-2 text-sm">

          <p>
            <strong>Job Role:</strong>{" "}
            {result.jobRole}
          </p>

          <p>
            <strong>Topic:</strong>{" "}
            {result.topic}
          </p>

          <p>
            <strong>Difficulty:</strong>{" "}
            {result.difficulty}
          </p>

          <p>
            <strong>Total Questions:</strong>{" "}
            {result.total}
          </p>

          <p>
            <strong>Marks per Question:</strong>{" "}
            1
          </p>

          <p>
            <strong>Total Marks:</strong>{" "}
            {result.total}
          </p>

        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col md:flex-row gap-4 mt-8">

        <Link
          href="/dashboard/mcq"
          className="flex-1"
        >
          <Button className="w-full">
            Take Another Test
          </Button>
        </Link>

        <Link
          href="/dashboard"
          className="flex-1"
        >
          <Button
            variant="outline"
            className="w-full"
          >
            Back to Dashboard
          </Button>
        </Link>

      </div>

    </div>
  );
}

export default MCQResultPage;