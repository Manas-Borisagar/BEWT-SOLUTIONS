import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// search tasks by TaskTitle or TaskDescription
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").trim();

  try {
    const tasks = await prisma.task.findMany({
      where: {
        OR: [
          { TaskTitle: { contains: q } },
          { TaskDescription: { contains: q } },
        ],
      },
    });
    return NextResponse.json({ success: true, data: tasks });
  } catch {
    return NextResponse.json({ success: false, msg: "Database error" }, { status: 500 });
  }
}
