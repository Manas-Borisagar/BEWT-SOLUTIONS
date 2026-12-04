import { NextResponse } from "next/server";
import { students } from "@/lib/students";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const studentId = parseInt(id, 10);

  if (isNaN(studentId)) {
    return NextResponse.json({ success: false, msg: "Invalid ID" }, { status: 400 });
  }

  const student = students.find((s) => s.id === studentId);
  if (!student) {
    return NextResponse.json({ success: false, msg: "Student not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true, data: student });
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const studentId = parseInt(id, 10);
  const student = students.find((s) => s.id === studentId);

  if (!student) {
    return NextResponse.json({ success: false, msg: "Student not found" }, { status: 404 });
  }

  const body = (await request.json().catch(() => null)) as
    | { name?: unknown; branch?: unknown }
    | null;

  if (body && typeof body.name === "string" && body.name.trim()) {
    student.name = body.name.trim();
  }
  if (body && typeof body.branch === "string" && body.branch.trim()) {
    student.branch = body.branch.trim();
  }

  return NextResponse.json({ success: true, data: student });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const studentId = parseInt(id, 10);
  const index = students.findIndex((s) => s.id === studentId);

  if (index === -1) {
    return NextResponse.json({ success: false, msg: "Student not found" }, { status: 404 });
  }

  students.splice(index, 1);
  return NextResponse.json({ success: true, msg: "Student deleted" });
}
