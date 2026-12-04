import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// getAll tasks
export async function GET() {
  try {
    const tasks = await prisma.task.findMany();
    return NextResponse.json({ success: true, data: tasks });
  } catch {
    return NextResponse.json({ success: false, msg: "Database error" }, { status: 500 });
  }
}
