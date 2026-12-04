import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    msg: "Hello from Next.js Route Handler!",
  });
}

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  return NextResponse.json({
    success: true,
    msg: "POST received",
    data: body,
  });
}
