import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// getByID user (Password excluded)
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
    const user = await prisma.user.findUnique({
      where: { UserID: userId },
      select: { UserID: true, UserName: true, tasks: true },
    });
    if (!user) {
      return NextResponse.json({ success: false, msg: "User not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: user });
  } catch {
    return NextResponse.json({ success: false, msg: "Database error" }, { status: 500 });
  }
}
