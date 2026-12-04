import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ success: true, msg: "Demo token set" });
  response.cookies.set("token", "demo-valid-token", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
  return response;
}
