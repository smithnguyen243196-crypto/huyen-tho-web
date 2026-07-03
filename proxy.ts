import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { NOIBO_COOKIE, expectedSessionValue } from "@/lib/auth";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/noi-bo/dang-nhap") {
    return NextResponse.next();
  }

  const cookie = request.cookies.get(NOIBO_COOKIE)?.value;
  const expected = await expectedSessionValue();
  if (cookie !== expected) {
    const loginUrl = new URL("/noi-bo/dang-nhap", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/noi-bo", "/noi-bo/:path*"],
};
