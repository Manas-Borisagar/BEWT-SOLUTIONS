import { NextResponse } from "next/server";
import { students } from "@/lib/students";

export async function GET() {
  return NextResponse.json({ success: true, data: students });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as
    | { name?: unknown; branch?: unknown }
    | null;

  if (
    !body ||
    typeof body.name !== "string" ||
    !body.name.trim() ||
    typeof body.branch !== "string" ||
    !body.branch.trim()
  ) {
    return NextResponse.json(
      { success: false, msg: "Valid name and branch are required" },
      { status: 400 }
    );
  }

  const nextId =
    students.length > 0 ? Math.max(...students.map((s) => s.id)) + 1 : 1;

  const newStudent = {
    id: nextId,
    name: body.name.trim(),
    branch: body.branch.trim(),
  };

  students.push(newStudent);

  return NextResponse.json(
    { success: true, data: newStudent },
    { status: 201 }
  );
}
