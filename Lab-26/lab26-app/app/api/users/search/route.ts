import { NextResponse } from "next/server";
import { mysqlPool } from "@/lib/db";

// 5. (C) search users by UserName
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").trim();

  try {
    const [rows] = await mysqlPool.query(
      "SELECT UserID, UserName FROM User WHERE UserName LIKE ?",
      [`%${q}%`]
    );
    return NextResponse.json({ success: true, data: rows });
  } catch {
    return NextResponse.json({ success: false, msg: "Database error" }, { status: 500 });
  }
}
