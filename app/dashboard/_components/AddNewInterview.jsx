"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  LoaderCircle,
  Plus,
} from "lucide-react";

import { useRouter } from "next/navigation";

function AddNewInterview() {
  const [openDialog, setOpenDialog] = useState(false);

  const [jobPosition, setJobPosition] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [jobExperience, setJobExperience] = useState("");

  const [interviewType, setInterviewType] = useState("Mixed");
  const [difficulty, setDifficulty] = useState("Medium");

  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!jobPosition || !jobDesc || !jobExperience) {
      alert("Please fill all required fields.");
      return;
    }

    try {
      setLoading(true);

      // Generate interview questions
      const aiResponse = await fetch(
        "/api/ai/generate-questions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            jobPosition,
            jobDescription: jobDesc,
            experience: jobExperience,
            interviewType,
            difficulty,
            questionCount: 10,
          }),
        }
      );

      const aiData = await aiResponse.json();

      if (!aiResponse.ok || !aiData.success) {
        throw new Error(
          aiData.error ||
            "Failed to generate interview questions."
        );
      }

      // Save interview
      const dbResponse = await fetch(
        "/api/interviews",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            jobRole: jobPosition,
            jobDescription: jobDesc,
            experience: Number(jobExperience),
            interviewType,
            difficulty,
            questions: aiData.questions,
          }),
        }
      );

      const dbData = await dbResponse.json();

      if (!dbResponse.ok || !dbData.success) {
        throw new Error(
          dbData.error ||
            "Failed to save interview."
        );
      }

      setOpenDialog(false);

      router.push(
        `/dashboard/interview/${dbData.interview.id}/start`
      );
    } catch (error) {
      console.error(
        "Create interview error:",
        error
      );

      alert(
        error.message ||
          "Something went wrong while creating the interview."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={openDialog}
      onOpenChange={setOpenDialog}
    >
      <DialogTrigger asChild>
        <div
          className="cursor-pointer h-full"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              setOpenDialog(true);
            }
          }}
        >
          <div className="border rounded-xl p-5 hover:shadow-md transition h-full min-h-[220px] flex flex-col">

            {/* Icon */}
            <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-5">
              <Plus className="w-8 h-8 text-blue-600" />
            </div>

            {/* Title */}
            <h2 className="font-bold text-xl">
              Create Interview
            </h2>

            {/* Description */}
            <p className="text-gray-500 text-sm mt-2 leading-6">
              Create a new AI mock interview based on
              your selected role and experience.
            </p>

            {/* Button */}
            <div className="mt-auto pt-5 pointer-events-none">
              <Button type="button">
                + Add New
              </Button>
            </div>

          </div>
        </div>
      </DialogTrigger>

      {/* Create Interview Dialog */}
      <DialogContent className="max-w-2xl">

        <DialogHeader>
          <DialogTitle>
            Create AI Mock Interview
          </DialogTitle>

          <DialogDescription>
            Enter the job details and our AI will
            generate a personalized mock interview.
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={onSubmit}
          className="space-y-5 mt-4"
        >

          {/* Job Position */}
          <div>
            <label className="font-medium">
              Job Position
            </label>

            <Input
              placeholder="e.g. Java Developer"
              value={jobPosition}
              onChange={(e) =>
                setJobPosition(e.target.value)
              }
              required
            />
          </div>

          {/* Job Description */}
          <div>
            <label className="font-medium">
              Job Description
            </label>

            <Textarea
              placeholder="Paste the job description here..."
              value={jobDesc}
              onChange={(e) =>
                setJobDesc(e.target.value)
              }
              required
            />
          </div>

          {/* Experience */}
          <div>
            <label className="font-medium">
              Years of Experience
            </label>

            <Input
              type="number"
              min="0"
              max="50"
              placeholder="e.g. 2"
              value={jobExperience}
              onChange={(e) =>
                setJobExperience(e.target.value)
              }
              required
            />
          </div>

          {/* Interview Type */}
          <div>
            <label className="font-medium">
              Interview Type
            </label>

            <select
              value={interviewType}
              onChange={(e) =>
                setInterviewType(e.target.value)
              }
              className="w-full border rounded-md p-2 mt-1"
            >
              <option value="Mixed">
                Mixed
              </option>

              <option value="Technical">
                Technical
              </option>

              <option value="Behavioral">
                Behavioral
              </option>

              <option value="HR">
                HR
              </option>
            </select>
          </div>

          {/* Difficulty */}
          <div>
            <label className="font-medium">
              Difficulty
            </label>

            <select
              value={difficulty}
              onChange={(e) =>
                setDifficulty(e.target.value)
              }
              className="w-full border rounded-md p-2 mt-1"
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

          {/* Submit */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full"
          >
            {loading ? (
              <>
                <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                Generating Interview...
              </>
            ) : (
              "Generate Interview"
            )}
          </Button>

        </form>
      </DialogContent>
    </Dialog>
  );
}

export default AddNewInterview;