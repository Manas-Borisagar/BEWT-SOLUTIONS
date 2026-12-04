import { NextResponse } from "next/server";
import { mysqlPool } from "@/lib/db";

// 5. (C) getAll tasks
export async function GET() {
  try {
    const [rows] = await mysqlPool.query(
      "SELECT TaskID, TaskTitle, TaskDescription, IsCompleted, UserID FROM Task"
    );
    return NextResponse.json({ success: true, data: rows });
  } catch {
    return NextResponse.json({ success: false, msg: "Database error" }, { status: 500 });
  }
}
