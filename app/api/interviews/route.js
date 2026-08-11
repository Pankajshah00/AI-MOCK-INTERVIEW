import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getDatabase } from "@/lib/db";

const COLLECTION = "interviews";

export async function POST(request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();

    const {
      jobRole,
      jobDescription,
      experience,
      interviewType,
      difficulty,
      questions = [],
    } = body;

    if (!jobRole || !jobDescription || experience === undefined) {
      return NextResponse.json(
        {
          error:
            "Job role, job description and experience are required",
        },
        { status: 400 }
      );
    }

    const db = await getDatabase();

    const interview = {
      userId,
      jobRole,
      jobDescription,
      experience,
      interviewType: interviewType || "Mixed",
      difficulty: difficulty || "Medium",
      questions,
      status: "created",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await db
      .collection(COLLECTION)
      .insertOne(interview);

    return NextResponse.json({
      success: true,
      interview: {
        ...interview,
        id: result.insertedId.toString(),
      },
    });
  } catch (error) {
    console.error("Create interview error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to create interview",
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
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const db = await getDatabase();

    const interviews = await db
      .collection(COLLECTION)
      .find({ userId })
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json({
      success: true,
      interviews,
    });
  } catch (error) {
    console.error("Get interviews error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch interviews",
      },
      { status: 500 }
    );
  }
}