import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export async function middleware(req) {
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const { pathname } = req.nextUrl;

  // Static files skip
  if (
    pathname.startsWith("/_next") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // Agar user login hai aur signin page par jaye
  if (token && pathname.startsWith("/api/auth/signin")) {
    return NextResponse.redirect(
      new URL("/dashboard", req.url)
    );
  }

  // Agar login nahi hai aur dashboard open kare
  if (!token && pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(
      new URL("/api/auth/signin", req.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/api/auth/signin"],
};
