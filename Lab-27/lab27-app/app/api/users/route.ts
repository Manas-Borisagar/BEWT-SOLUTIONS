import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// getAll users (Password excluded)
export async function GET() {
  try {
    const users = await prisma.user.findMany({
      select: { UserID: true, UserName: true },
    });
    return NextResponse.json({ success: true, data: users });
  } catch {
    return NextResponse.json({ success: false, msg: "Database error" }, { status: 500 });
  }
}
