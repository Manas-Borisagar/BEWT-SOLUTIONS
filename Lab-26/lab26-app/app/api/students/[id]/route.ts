import { NextResponse } from "next/server";
import { mysqlPool } from "@/lib/db";

// 4. (B) getByID student from MySQL
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const studentId = parseInt(id, 10);
  if (isNaN(studentId)) {
    return NextResponse.json({ success: false, msg: "Invalid ID" }, { status: 400 });
  }

  try {
    const [rows] = await mysqlPool.query(
      "SELECT id, name, branch FROM students WHERE id = ?",
      [studentId]
    );
    return NextResponse.json({ success: true, data: rows });
  } catch {
    return NextResponse.json({ success: false, msg: "Database error" }, { status: 500 });
  }
}
