import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import AddNewInterview from "./_components/AddNewInterview";
import InterviewList from "./_components/InterviewList";
import MCQResultList from "./_components/MCQResultList";

function Dashboard() {
  return (
    <div className='p-10'>
     <h2 className='font-bold text-2xl'>Dashboard</h2>
     <h2 className='text-gray-500'>Create and Start your AI Mock Interview</h2>

     <div className="grid grid-cols-1 md:grid-cols-3 gap-5 my-5">

  <AddNewInterview />

  <Link href="/dashboard/mcq">
    <div className="border rounded-lg p-5 cursor-pointer hover:shadow-md transition">
      <h2 className="font-bold text-lg">
        MCQ Test
      </h2>

      <p className="text-gray-500 text-sm mt-2">
        Take a 20-question technical MCQ test
        based on your selected topic.
      </p>

      <Button className="mt-5">
        Start MCQ Test
      </Button>
    </div>
  </Link>

</div>

      {/* Previous Interview List */}
     <InterviewList/>
     <MCQResultList />
    </div>
  )
}

export default Dashboard