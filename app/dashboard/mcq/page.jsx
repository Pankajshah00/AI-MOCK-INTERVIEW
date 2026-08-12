"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

function MCQPage() {
  const router = useRouter();

  const [jobRole, setJobRole] = useState("");
  const [difficulty, setDifficulty] = useState("Medium");
  const [topic, setTopic] = useState("");

  const startTest = () => {
    const cleanJobRole = jobRole.trim();
    const cleanTopic = topic.trim();

    if (!cleanJobRole) {
      alert("Please enter a job role.");
      return;
    }

    if (!cleanTopic) {
      alert("Please enter a topic.");
      return;
    }

    const params = new URLSearchParams();

    params.set("jobRole", cleanJobRole);
    params.set("topic", cleanTopic);
    params.set("difficulty", difficulty);

    router.push(
      `/dashboard/mcq/test?${params.toString()}`
    );
  };

  return (
    <div className="p-5 md:p-10">

      <h1 className="font-bold text-2xl">
        MCQ Test
      </h1>

      <p className="text-gray-500 mt-2">
        Test your technical knowledge with 20
        AI-generated MCQs.
      </p>

      <div className="max-w-xl border rounded-lg p-6 mt-8 shadow-sm">

        {/* Job Role */}
        <div className="mb-5">
          <label className="font-medium">
            Job Role
          </label>

          <input
            type="text"
            placeholder="e.g. Java Developer"
            value={jobRole}
            onChange={(e) =>
              setJobRole(e.target.value)
            }
            className="w-full border rounded-md p-2 mt-2"
          />
        </div>

        {/* Topic */}
        <div className="mb-5">
          <label className="font-medium">
            Topic
          </label>

          <input
            type="text"
            placeholder="e.g. Java, DSA, OOP, SQL"
            value={topic}
            onChange={(e) =>
              setTopic(e.target.value)
            }
            className="w-full border rounded-md p-2 mt-2"
          />
        </div>

        {/* Difficulty */}
        <div className="mb-6">
          <label className="font-medium">
            Difficulty
          </label>

          <select
            value={difficulty}
            onChange={(e) =>
              setDifficulty(e.target.value)
            }
            className="w-full border rounded-md p-2 mt-2"
          >
            <option value="Easy">
              Easy
            </option>

            <option value="Medium">
              Medium
            </option>

            <option value="Hard">
              Hard
            </option>
          </select>
        </div>

        {/* Start */}
        <Button
          type="button"
          onClick={startTest}
          disabled={
            !jobRole.trim() ||
            !topic.trim()
          }
          className="w-full"
        >
          Start MCQ Test
        </Button>

      </div>
    </div>
  );
}

export default MCQPage;