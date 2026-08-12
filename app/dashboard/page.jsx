"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  UserRound,
  ClipboardList,
} from "lucide-react";

import AddNewInterview from "./_components/AddNewInterview";
import InterviewList from "./_components/InterviewList";
import MCQResultList from "./_components/MCQResultList";

function Dashboard() {
  return (
    <div className="p-5 md:p-10 max-w-7xl mx-auto">

      {/* Dashboard Header */}
      <div className="mb-6">
        <h2 className="font-bold text-2xl md:text-3xl">
          Dashboard
        </h2>

        <p className="text-gray-500 mt-1">
          Create and Start your AI Mock Interview
        </p>
      </div>

      {/* Main Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 my-5 items-stretch">

        {/* Create Interview */}
        <AddNewInterview />

        {/* MCQ Test */}
        <Link
          href="/dashboard/mcq"
          className="h-full"
        >
          <div className="border rounded-xl p-5 hover:shadow-md transition h-full min-h-[220px] flex flex-col">

            <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-5">
              <ClipboardList className="w-8 h-8 text-blue-600" />
            </div>

            <h2 className="font-bold text-xl">
              MCQ Test
            </h2>

            <p className="text-gray-500 text-sm mt-2 leading-6">
              Take a 20-question technical MCQ test
              based on your selected topic.
            </p>

            <div className="mt-auto pt-5">
              <Button>
                Start MCQ Test
              </Button>
            </div>

          </div>
        </Link>

        {/* About Developer */}
        <Link
          href="/dashboard/about"
          className="h-full"
        >
          <div className="border rounded-xl p-5 hover:shadow-md transition h-full min-h-[220px] flex flex-col">

            <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-5">
              <UserRound className="w-8 h-8 text-blue-600" />
            </div>

            <h2 className="font-bold text-xl">
              About Developer
            </h2>

            <p className="text-gray-500 text-sm mt-2 leading-6">
              Learn more about the developer and this
              project.
            </p>

            <div className="mt-auto pt-5">
              <Button>
                View Profile
              </Button>
            </div>

          </div>
        </Link>

      </div>

      {/* Previous Mock Interviews */}
      <InterviewList />

      {/* Previous MCQ Tests */}
      <MCQResultList />

    </div>
  );
}

export default Dashboard;