"use client";

import { useUser } from "@clerk/nextjs";
import React, { useEffect, useState } from "react";
import InterviewItemCard from "./InterviewItemCard";

function InterviewList() {
  const { user } = useUser();

  const [interviewList, setInterviewList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      getInterviewList();
    }
  }, [user]);

  const getInterviewList = async () => {
    try {
      setLoading(true);

      const response = await fetch("/api/interviews");

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch interviews");
      }

      setInterviewList(data.interviews || []);
    } catch (error) {
      console.error("Failed to fetch interviews:", error);
      setInterviewList([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="mt-6">
        <h2 className="font-bold text-xl">
          Previous Mock Interviews
        </h2>

        <p className="mt-4 text-gray-500">
          Loading interviews...
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <h2 className="font-bold text-xl">
        Previous Mock Interviews
      </h2>

      {interviewList.length === 0 ? (
        <p className="mt-4 text-gray-500">
          No interviews found. Create your first mock interview!
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">
          {interviewList.map((interview) => (
            <InterviewItemCard
              key={interview._id}
              interview={interview}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default InterviewList;