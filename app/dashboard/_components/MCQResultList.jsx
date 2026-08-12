"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LoaderCircle } from "lucide-react";

function MCQResultList() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const response = await fetch(
          "/api/mcq/results"
        );

        const data = await response.json();

        if (data.success) {
          setResults(data.results || []);
        }
      } catch (error) {
        console.error(
          "Fetch MCQ results error:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center gap-2 mt-5">
        <LoaderCircle className="animate-spin" />

        <span>
          Loading previous MCQ tests...
        </span>
      </div>
    );
  }

  return (
    <div className="mt-10">

      <h2 className="font-bold text-xl mb-5">
        Previous MCQ Tests
      </h2>

      {results.length === 0 ? (
        <div className="border rounded-lg p-6 text-gray-500">
          No MCQ tests attempted yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

          {results.map((result) => (
            <div
              key={result._id}
              className="border rounded-lg p-5 shadow-sm"
            >

              <div className="flex justify-between items-start gap-3">

                <h3 className="font-bold text-lg">
                  {result.topic}
                </h3>

                <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                  {result.difficulty}
                </span>

              </div>

              <p className="text-gray-500 mt-2">
                {result.jobRole}
              </p>

              <div className="mt-5">

                <p className="text-3xl font-bold text-blue-600">
                  {result.score}/{result.total}
                </p>

                <p className="text-gray-500">
                  {result.percentage}% —{" "}
                  {result.performance}
                </p>

              </div>

              <p className="text-sm text-gray-400 mt-4">
                {result.createdAt
                  ? new Date(
                      result.createdAt
                    ).toLocaleDateString()
                  : ""}
              </p>

              <Link href="/dashboard/mcq">
                <Button
                  variant="outline"
                  className="w-full mt-4"
                >
                  Take Another Test
                </Button>
              </Link>

            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default MCQResultList;