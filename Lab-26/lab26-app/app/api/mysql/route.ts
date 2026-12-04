import { NextResponse } from "next/server";
import { mysqlPool } from "@/lib/db";

// 1. (A) Fetch data from MySQL
export async function GET() {
  try {
    const [rows] = await mysqlPool.query("SELECT UserID, UserName FROM User");
    return NextResponse.json({ success: true, data: rows });
  } catch {
    return NextResponse.json(
      { success: false, msg: "Could not fetch from MySQL" },
      { status: 500 }
    );
  }
}
