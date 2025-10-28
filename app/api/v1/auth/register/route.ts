import { type NextRequest, NextResponse } from "next/server"
import { mockDatabase, generateToken } from "@/lib/api-utils"

export async function POST(request: NextRequest) {
  try {
    const { email, password, nickname } = await request.json()

    if (!email || !password || !nickname) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    if (mockDatabase.users.has(email)) {
      return NextResponse.json({ error: "Email already registered" }, { status: 400 })
    }

    const token = generateToken()
    mockDatabase.users.set(email, {
      email,
      password,
      nickname,
      totalScore: 0,
      gamesPlayed: 0,
      bestScore: 0,
    })
    mockDatabase.tokens.set(token, email)

    return NextResponse.json({ token, nickname }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Registration failed" }, { status: 500 })
  }
}
