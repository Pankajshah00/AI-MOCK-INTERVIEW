import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(request) {
  try {
    const body = await request.json();

    const {
      jobPosition,
      jobDescription,
      experience,
      interviewType = "Mixed",
      difficulty = "Medium",
      questionCount = 10,
    } = body;

    if (
      !jobPosition ||
      !jobDescription ||
      experience === undefined ||
      experience === null ||
      experience === ""
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Job position, job description and experience are required.",
        },
        { status: 400 }
      );
    }

    const prompt = `
You are an expert technical interviewer.

Create a mock interview for:

Job Position: ${jobPosition}
Job Description: ${jobDescription}
Years of Experience: ${experience}
Interview Type: ${interviewType}
Difficulty: ${difficulty}

Generate exactly ${questionCount} interview questions.

Make the questions relevant to the job position.

Include an appropriate mixture of:
- Technical questions
- Practical questions
- Problem-solving questions
- Situational questions
- Behavioral questions when appropriate

For every question provide an ideal answer that explains the
important points a good candidate should mention.

Return ONLY valid JSON.

Required format:

[
  {
    "question": "Question text",
    "answer": "Ideal answer"
  }
]

Do not return markdown.
Do not use code fences.
Do not include explanations outside the JSON array.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text;

    if (!text) {
      throw new Error("Gemini returned an empty response.");
    }

    let questions;

    try {
      questions = JSON.parse(text);
    } catch (error) {
      console.error("Gemini returned invalid JSON:");
      console.error(text);

      throw new Error("Gemini returned invalid JSON.");
    }

    if (!Array.isArray(questions)) {
      throw new Error("Gemini response is not an array.");
    }

    return NextResponse.json({
      success: true,
      questions,
    });
  } catch (error) {
    console.error("Generate questions error:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error.message ||
          "Failed to generate interview questions.",
      },
      { status: 500 }
    );
  }
}