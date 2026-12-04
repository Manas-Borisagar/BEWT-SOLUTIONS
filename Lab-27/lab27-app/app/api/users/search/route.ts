import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// search users by UserName
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").trim();

  try {
    const users = await prisma.user.findMany({
      where: { UserName: { contains: q } },
      select: { UserID: true, UserName: true },
    });
    return NextResponse.json({ success: true, data: users });
  } catch {
    return NextResponse.json({ success: false, msg: "Database error" }, { status: 500 });
  }
}
