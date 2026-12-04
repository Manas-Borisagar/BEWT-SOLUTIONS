import { NextResponse } from "next/server";
import { mysqlPool } from "@/lib/db";

// 5. (C) getByID task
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
    const [rows] = await mysqlPool.query(
      "SELECT TaskID, TaskTitle, TaskDescription, IsCompleted, UserID FROM Task WHERE TaskID = ?",
      [taskId]
    );
    return NextResponse.json({ success: true, data: rows });
  } catch {
    return NextResponse.json({ success: false, msg: "Database error" }, { status: 500 });
  }
}
