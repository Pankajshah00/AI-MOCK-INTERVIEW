import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getDatabase } from "@/lib/db";
import { ObjectId } from "mongodb";

export async function POST(request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        { status: 401 }
      );
    }

    const body = await request.json();

    const {
      interviewId,
      questionIndex,
      question,
      correctAnswer,
      userAnswer,
      rating,
      feedback,
    } = body;

    if (
      !interviewId ||
      questionIndex === undefined ||
      !question ||
      !userAnswer
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Required answer information is missing.",
        },
        { status: 400 }
      );
    }

    if (!ObjectId.isValid(interviewId)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid interview ID.",
        },
        { status: 400 }
      );
    }

    const db = await getDatabase();

    const answer = {
      interviewId: new ObjectId(interviewId),
      userId,
      questionIndex,
      question,
      correctAnswer: correctAnswer || "",
      userAnswer,
      rating: Number(rating) || 0,
      feedback: feedback || "",
      createdAt: new Date(),
    };

    const result = await db
      .collection("answers")
      .insertOne(answer);

    return NextResponse.json({
      success: true,
      answer: {
        ...answer,
        id: result.insertedId.toString(),
      },
    });
  } catch (error) {
    console.error("Save answer error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to save answer.",
      },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        { status: 401 }
      );
    }

    const { searchParams } =
      new URL(request.url);

    const interviewId =
      searchParams.get("interviewId");

    if (
      !interviewId ||
      !ObjectId.isValid(interviewId)
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Valid interview ID is required.",
        },
        { status: 400 }
      );
    }

    const db = await getDatabase();

    const answers = await db
      .collection("answers")
      .find({
        interviewId: new ObjectId(interviewId),
        userId,
      })
      .sort({ questionIndex: 1 })
      .toArray();

    return NextResponse.json({
      success: true,
      answers,
    });
  } catch (error) {
    console.error("Get answers error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch answers.",
      },
      { status: 500 }
    );
  }
}