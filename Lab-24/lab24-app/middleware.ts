import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // 1. (A) Add pageNo=0 if request to /items has no pageNo parameter
  if (pathname === "/items" && !searchParams.has("pageNo")) {
    const url = request.nextUrl.clone();
    url.searchParams.set("pageNo", "0");
    return NextResponse.redirect(url);
  }

  // 2. (B) & 3. (C) Token check and expired token refresh on /dashboard
  if (pathname.startsWith("/dashboard")) {
    const token =
      request.cookies.get("token")?.value || searchParams.get("token");

    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    // 3. (C) If received token is expired, generate and set a fresh token
    if (token === "expired") {
      const response = NextResponse.next();
      const newToken = "fresh-token-" + Date.now();
      response.cookies.set("token", newToken, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
      });
      response.headers.set("x-token-refreshed", "true");
      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/items", "/dashboard/:path*"],
};
