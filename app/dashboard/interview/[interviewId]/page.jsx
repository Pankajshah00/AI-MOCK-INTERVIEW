"use client";

import React, { useEffect, useState } from "react";
import { WebcamIcon, Lightbulb } from "lucide-react";
import Webcam from "react-webcam";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useParams } from "next/navigation";

function Interview() {
  const params = useParams();
  const interviewId = params?.interviewId;

  const [interviewData, setInterviewData] = useState(null);
  const [webCamEnabled, setWebCamEnabled] = useState(false);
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
          data.error || "Failed to load interview."
        );
      }

      setInterviewData(data.interview);
    } catch (error) {
      console.error("Interview details error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-10 text-center">
        Loading interview...
      </div>
    );
  }

  if (!interviewData) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-xl font-bold">
          Interview not found
        </h2>

        <Link href="/dashboard">
          <Button className="mt-5">
            Back to Dashboard
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="p-5 md:p-10">
      <h1 className="text-2xl font-bold">
        Let's Get Started
      </h1>

      <div className="mt-6 border rounded-xl p-6">
        <h2 className="text-xl font-bold">
          {interviewData.jobRole}
        </h2>

        <p className="text-gray-500 mt-2">
          {interviewData.experience} years experience
        </p>

        <div className="flex gap-3 mt-4">
          <span className="px-3 py-1 rounded-full bg-gray-100 text-sm">
            {interviewData.interviewType}
          </span>

          <span className="px-3 py-1 rounded-full bg-gray-100 text-sm">
            {interviewData.difficulty}
          </span>
        </div>

        <div className="mt-6">
          <h3 className="font-semibold">
            Job Description
          </h3>

          <p className="text-gray-600 mt-2">
            {interviewData.jobDescription}
          </p>
        </div>

        <div className="mt-6 flex items-start gap-3 p-4 rounded-lg bg-yellow-50">
          <Lightbulb className="text-yellow-600 mt-1" />

          <p className="text-sm text-yellow-800">
            Make sure you are in a quiet environment,
            allow microphone access, and answer each
            question clearly.
          </p>
        </div>

        {webCamEnabled && (
          <div className="mt-6">
            <Webcam
              mirrored
              audio={false}
              className="rounded-lg w-full max-w-xl"
            />
          </div>
        )}

        <div className="flex justify-end gap-4 mt-8">
          <Button
            variant="outline"
            onClick={() =>
              setWebCamEnabled(!webCamEnabled)
            }
          >
            <WebcamIcon className="mr-2 h-4 w-4" />

            {webCamEnabled
              ? "Disable Camera"
              : "Enable Camera"}
          </Button>

          <Link
            href={`/dashboard/interview/${interviewId}/start`}
          >
            <Button>
              Start Interview
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Interview;