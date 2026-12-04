import { NextResponse } from "next/server";
import { mysqlPool } from "@/lib/db";

// 5. (C) getByID user (Password excluded)
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const userId = parseInt(id, 10);
  if (isNaN(userId)) {
    return NextResponse.json({ success: false, msg: "Invalid UserID" }, { status: 400 });
  }

  try {
    const [rows] = await mysqlPool.query(
      "SELECT UserID, UserName FROM User WHERE UserID = ?",
      [userId]
    );
    return NextResponse.json({ success: true, data: rows });
  } catch {
    return NextResponse.json({ success: false, msg: "Database error" }, { status: 500 });
  }
}
