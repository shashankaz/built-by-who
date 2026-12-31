import { NextResponse, type NextRequest } from "next/server";

import { readSessionToken, sessionCookie } from "@/lib/session-token";

export const proxy = async (request: NextRequest) => {
  const cookie = request.cookies.get(sessionCookie);
  const token = cookie?.value;

  const sessionId = await readSessionToken(token);

  if (sessionId) {
    return NextResponse.next();
  }

  const loginUrl = new URL("/login", request.url);

  return NextResponse.redirect(loginUrl);
};

export const config = {
  matcher: [
    {
      source: "/admin/:path*",
      missing: [{ type: "header", key: "next-action" }],
    },
  ],
};
