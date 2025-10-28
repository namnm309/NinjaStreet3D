import { type NextRequest, NextResponse } from "next/server"
import { mockDatabase, generateToken } from "@/lib/api-utils"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ error: "Missing email or password" }, { status: 400 })
    }

    const user = mockDatabase.users.get(email)
    if (!user || user.password !== password) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    const token = generateToken()
    mockDatabase.tokens.set(token, email)

    return NextResponse.json({ token, nickname: user.nickname }, { status: 200 })
  } catch (error) {
    return NextResponse.json({ error: "Login failed" }, { status: 500 })
  }
}
