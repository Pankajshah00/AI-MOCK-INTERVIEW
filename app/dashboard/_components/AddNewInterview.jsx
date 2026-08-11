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

import { LoaderCircle } from "lucide-react";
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

      // Step 1: Generate questions using YOUR Gemini API
      const aiResponse = await fetch("/api/ai/generate-questions", {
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
      });

      const aiData = await aiResponse.json();

      if (!aiResponse.ok || !aiData.success) {
        throw new Error(
          aiData.error || "Failed to generate interview questions."
        );
      }

      console.log("Generated questions:", aiData.questions);

      // Step 2: Save interview to YOUR MongoDB
      const dbResponse = await fetch("/api/interviews", {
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
      });

      const dbData = await dbResponse.json();

      if (!dbResponse.ok || !dbData.success) {
        throw new Error(
          dbData.error || "Failed to save interview."
        );
      }

      console.log("Interview created:", dbData.interview);

      setOpenDialog(false);

      // Step 3: Open interview
      router.push(
        `/dashboard/interview/${dbData.interview.id}/start`
      );
    } catch (error) {
      console.error("Create interview error:", error);

      alert(
        error.message ||
          "Something went wrong while creating the interview."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div
        className="p-10 border rounded-lg bg-secondary hover:scale-105 hover:shadow-md cursor-pointer transition-all"
        onClick={() => setOpenDialog(true)}
      >
        <h2 className="text-lg text-center">
          + Add New
        </h2>
      </div>

      <Dialog
        open={openDialog}
        onOpenChange={setOpenDialog}
      >
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              Create AI Mock Interview
            </DialogTitle>

            <DialogDescription>
              Enter the job details and our AI will generate
              a personalized mock interview.
            </DialogDescription>
          </DialogHeader>

          <form
            onSubmit={onSubmit}
            className="space-y-5 mt-4"
          >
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
    </>
  );
}

export default AddNewInterview;