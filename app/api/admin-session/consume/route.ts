import { NextResponse } from "next/server"
import { cookies } from "next/headers"

export const dynamic = "force-dynamic"

export async function POST() {
  const c = await cookies()
  c.set("admin_session", "", {
    httpOnly: true,
    path: "/",
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    maxAge: 0, // delete immediately
  })
  return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } })
}
