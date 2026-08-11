import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(request) {
  try {
    const {
      question,
      correctAnswer,
      userAnswer,
    } = await request.json();

    if (!question || !userAnswer) {
      return NextResponse.json(
        {
          success: false,
          error: "Question and user answer are required.",
        },
        { status: 400 }
      );
    }

    const prompt = `
You are an expert interview evaluator.

Evaluate the candidate's answer.

Question:
${question}

Ideal Answer:
${correctAnswer || "No ideal answer provided."}

Candidate Answer:
${userAnswer}

Evaluate based on:
1. Technical correctness
2. Relevance
3. Completeness
4. Clarity

Give a score from 0 to 10.

Return ONLY valid JSON:

{
  "rating": 8,
  "feedback": "Brief explanation of what was good and what could be improved."
}

Do not use markdown.
Do not use code fences.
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

    const cleanedText = text
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

    const evaluation = JSON.parse(cleanedText);

    return NextResponse.json({
      success: true,
      evaluation,
    });
  } catch (error) {
    console.error("Answer evaluation error:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error.message ||
          "Failed to evaluate answer.",
      },
      { status: 500 }
    );
  }
}