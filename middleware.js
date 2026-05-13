import { NextResponse } from "next/server"
import { authMiddleware } from "./middleware/authMiddleware"


export async function middleware(req) {

  return (await authMiddleware(req)) || NextResponse.next()

}
