import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { ObjectId } from "mongodb";
import { getDatabase } from "@/lib/db";

const COLLECTION = "interviews";

export async function GET(request, { params }) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Invalid interview ID" },
        { status: 400 }
      );
    }

    const db = await getDatabase();

    const interview = await db
      .collection(COLLECTION)
      .findOne({
        _id: new ObjectId(id),
        userId,
      });

    if (!interview) {
      return NextResponse.json(
        { error: "Interview not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      interview,
    });
  } catch (error) {
    console.error("Get interview error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch interview",
      },
      { status: 500 }
    );
  }
}