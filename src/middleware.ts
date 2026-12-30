import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PRIVATE_PREFIXES = [
  "/dashboard",
  "/donor",
  "/admin",
  "/volunteer",
  "/payment",
  "/payment-history",
];

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const isPrivate = PRIVATE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

  if (!isPrivate) return NextResponse.next();

  const hasSession = Boolean(request.cookies.get("auth_token")?.value);
  if (!hasSession) {
    const loginUrl = new URL("/auth/login", request.url);
    loginUrl.searchParams.set("redirect", `${pathname}${search}`);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/donor/:path*",
    "/admin/:path*",
    "/volunteer/:path*",
    "/payment/:path*",
    "/payment-history/:path*",
  ],
};
