import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// getByID task
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const taskId = parseInt(id, 10);
  if (isNaN(taskId)) {
    return NextResponse.json({ success: false, msg: "Invalid TaskID" }, { status: 400 });
  }

  try {
    const task = await prisma.task.findUnique({
      where: { TaskID: taskId },
    });
    if (!task) {
      return NextResponse.json({ success: false, msg: "Task not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: task });
  } catch {
    return NextResponse.json({ success: false, msg: "Database error" }, { status: 500 });
  }
}
