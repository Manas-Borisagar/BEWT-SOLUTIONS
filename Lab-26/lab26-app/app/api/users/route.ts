import { NextResponse } from "next/server";
import { mysqlPool } from "@/lib/db";

// 5. (C) getAll users (Password excluded)
export async function GET() {
  try {
    const [rows] = await mysqlPool.query("SELECT UserID, UserName FROM User");
    return NextResponse.json({ success: true, data: rows });
  } catch {
    return NextResponse.json({ success: false, msg: "Database error" }, { status: 500 });
  }
}
