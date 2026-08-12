import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getDatabase } from "@/lib/db";

const COLLECTION = "mcqResults";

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
      jobRole,
      topic,
      difficulty,
      score,
      total,
    } = body;

    if (
      !jobRole ||
      !topic ||
      score === undefined ||
      !total
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Required MCQ result data is missing.",
        },
        { status: 400 }
      );
    }

    const percentage = Math.round(
      (score / total) * 100
    );

    let performance = "Needs Improvement";

    if (percentage >= 80) {
      performance = "Excellent";
    } else if (percentage >= 60) {
      performance = "Good";
    } else if (percentage >= 40) {
      performance = "Average";
    }

    const db = await getDatabase();

    const result = {
      userId,
      jobRole,
      topic,
      difficulty,
      score,
      total,
      totalMarks: total,
      percentage,
      performance,
      createdAt: new Date(),
    };

    const inserted =
      await db
        .collection(COLLECTION)
        .insertOne(result);

    return NextResponse.json({
      success: true,
      result: {
        ...result,
        id: inserted.insertedId.toString(),
      },
    });
  } catch (error) {
    console.error(
      "Save MCQ result error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error: "Failed to save MCQ result.",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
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

    const db = await getDatabase();

    const results =
      await db
        .collection(COLLECTION)
        .find({ userId })
        .sort({ createdAt: -1 })
        .toArray();

    return NextResponse.json({
      success: true,
      results,
    });
  } catch (error) {
    console.error(
      "Get MCQ results error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch MCQ results.",
      },
      { status: 500 }
    );
  }
}