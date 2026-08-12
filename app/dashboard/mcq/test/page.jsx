import React, { Suspense } from "react";
import MCQTest from "./MCQTest";

function MCQTestPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[70vh] flex items-center justify-center">
          <p className="text-gray-500">
            Loading MCQ test...
          </p>
        </div>
      }
    >
      <MCQTest />
    </Suspense>
  );
}

export default MCQTestPage;