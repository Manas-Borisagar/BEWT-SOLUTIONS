import { NextResponse } from "next/server";
import { mysqlPool } from "@/lib/db";

// 5. (C) search tasks by title or description
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").trim();

  try {
    const [rows] = await mysqlPool.query(
      "SELECT TaskID, TaskTitle, TaskDescription, IsCompleted, UserID FROM Task WHERE TaskTitle LIKE ? OR TaskDescription LIKE ?",
      [`%${q}%`, `%${q}%`]
    );
    return NextResponse.json({ success: true, data: rows });
  } catch {
    return NextResponse.json({ success: false, msg: "Database error" }, { status: 500 });
  }
}
