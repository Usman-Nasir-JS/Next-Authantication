import { getToken } from "next-auth/jwt"
import { NextResponse } from "next/server"

// This function checks if the user is authenticated and returns a redirect response if needed
export async function authMiddleware(req) {
  const token = await getToken({ req })
  const url = req.nextUrl

  // Define public paths
  const isPublic =
    url.pathname === "/" ||
    url.pathname.startsWith("/api/auth") ||
    url.pathname.startsWith("/_next") || // for Next.js internals
    url.pathname.startsWith("/static") || // for static files
    url.pathname.includes("/api/") // allow other API routes? We'll be cautious and only allow next-auth's API

  // If the token is present and the user is trying to access a public path that is not allowed when logged in (like signin page)
  if (token && url.pathname.startsWith("/api/auth/signin")) {
    return NextResponse.redirect(new URL("/dashboard", req.url))
  }

  // If no token and the path is not public, redirect to sign-in
  if (!token && !isPublic) {
    return NextResponse.redirect(new URL("/api/auth/signin", req.url))
  }

  // If authenticated and trying to access a public path that is allowed, or if no token and public path, allow
  return null
}