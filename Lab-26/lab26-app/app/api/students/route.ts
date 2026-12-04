import { NextResponse } from "next/server";
import { mysqlPool } from "@/lib/db";

// 4. (B) getAll students from MySQL
export async function GET() {
  try {
    const [rows] = await mysqlPool.query("SELECT id, name, branch FROM students");
    return NextResponse.json({ success: true, data: rows });
  } catch {
    return NextResponse.json({ success: false, msg: "Database error" }, { status: 500 });
  }
}
