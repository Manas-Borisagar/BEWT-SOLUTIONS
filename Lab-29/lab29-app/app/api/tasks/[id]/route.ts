import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// 4. (A) Delete Task by TaskID using Prisma ORM
export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const taskId = parseInt(id, 10);

  if (isNaN(taskId) || taskId < 1) {
    return NextResponse.json({ success: false, msg: "Invalid TaskID" }, { status: 400 });
  }

  try {
    await prisma.task.delete({
      where: { TaskID: taskId },
    });
    return NextResponse.json({ success: true, msg: `Task ${taskId} deleted` });
  } catch {
    return NextResponse.json(
      { success: false, msg: "Task not found or database error" },
      { status: 404 }
    );
  }
}
