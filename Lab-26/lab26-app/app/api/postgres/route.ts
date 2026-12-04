import { NextResponse } from "next/server";
import { getPgPool } from "@/lib/db";

// 2. (A) Fetch data from PostgreSQL
export async function GET() {
  const pool = getPgPool();
  try {
    const result = await pool.query("SELECT id, name FROM users");
    return NextResponse.json({ success: true, data: result.rows });
  } catch {
    return NextResponse.json(
      { success: false, msg: "Could not fetch from PostgreSQL" },
      { status: 500 }
    );
  } finally {
    await pool.end().catch(() => undefined);
  }
}
