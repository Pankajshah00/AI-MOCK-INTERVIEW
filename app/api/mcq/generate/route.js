import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(request) {
  try {
    const body = await request.json();

    const {
      jobRole,
      topic,
      difficulty = "Medium",
    } = body;

    if (!jobRole || !topic) {
      return NextResponse.json(
        {
          success: false,
          error: "Job role and topic are required.",
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          error: "GEMINI_API_KEY is not configured.",
        },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({
      apiKey,
    });

    const prompt = `
You are an expert technical assessment creator.

Create exactly 20 multiple-choice questions for a technical assessment.

Job Role: ${jobRole}
Topic: ${topic}
Difficulty: ${difficulty}

Requirements:

1. Generate exactly 20 questions.
2. Each question must have exactly 4 options.
3. Only one option must be correct.
4. Each question carries exactly 1 mark.
5. Questions must be relevant to the selected job role and topic.
6. Avoid duplicate or nearly identical questions.
7. Use clear and professional English.
8. For programming topics, include conceptual and practical questions.
9. Do not include explanations.
10. Do not include markdown.
11. Return only valid JSON.
`;

    const response = await ai.models.generateContent({
      model:
        process.env.GEMINI_MODEL ||
        "gemini-3.6-flash",

      contents: prompt,

      config: {
        responseMimeType: "application/json",

        responseSchema: {
          type: "object",

          properties: {
            questions: {
              type: "array",

              minItems: 20,
              maxItems: 20,

              items: {
                type: "object",

                properties: {
                  question: {
                    type: "string",
                  },

                  options: {
                    type: "array",

                    minItems: 4,
                    maxItems: 4,

                    items: {
                      type: "string",
                    },
                  },

                  correctAnswer: {
                    type: "string",
                  },
                },

                required: [
                  "question",
                  "options",
                  "correctAnswer",
                ],
              },
            },
          },

          required: ["questions"],
        },
      },
    });

    const text = response.text;

    if (!text) {
      throw new Error(
        "Gemini returned an empty response."
      );
    }

    const result = JSON.parse(text);

    if (
      !result.questions ||
      result.questions.length !== 20
    ) {
      throw new Error(
        "AI did not generate exactly 20 questions."
      );
    }

    // Validate every question
    for (const item of result.questions) {
      if (
        !item.question ||
        !Array.isArray(item.options) ||
        item.options.length !== 4 ||
        !item.correctAnswer
      ) {
        throw new Error(
          "Invalid MCQ format returned by AI."
        );
      }

      if (
        !item.options.includes(
          item.correctAnswer
        )
      ) {
        throw new Error(
          "Correct answer is not one of the options."
        );
      }
    }

    return NextResponse.json({
      success: true,
      questions: result.questions,
      totalQuestions: 20,
      marksPerQuestion: 1,
      totalMarks: 20,
    });
  } catch (error) {
    console.error(
      "MCQ generation error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error.message ||
          "Failed to generate MCQs.",
      },
      { status: 500 }
    );
  }
}