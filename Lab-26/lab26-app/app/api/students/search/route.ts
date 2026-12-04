import { NextResponse } from "next/server";
import { mysqlPool } from "@/lib/db";

// 4. (B) search students in MySQL
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").trim();

  try {
    const [rows] = await mysqlPool.query(
      "SELECT id, name, branch FROM students WHERE name LIKE ? OR branch LIKE ?",
      [`%${q}%`, `%${q}%`]
    );
    return NextResponse.json({ success: true, data: rows });
  } catch {
    return NextResponse.json({ success: false, msg: "Database error" }, { status: 500 });
  }
}
