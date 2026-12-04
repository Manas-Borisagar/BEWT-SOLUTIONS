import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// getTasksByUserID using Prisma
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const userId = parseInt(id, 10);
  if (isNaN(userId)) {
    return NextResponse.json({ success: false, msg: "Invalid UserID" }, { status: 400 });
  }

  try {
    const tasks = await prisma.task.findMany({
      where: { UserID: userId },
    });
    return NextResponse.json({ success: true, data: tasks });
  } catch {
    return NextResponse.json({ success: false, msg: "Database error" }, { status: 500 });
  }
}
