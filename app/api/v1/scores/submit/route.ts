import { type NextRequest, NextResponse } from "next/server"
import { mockDatabase, validateToken } from "@/lib/api-utils"

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const email = validateToken(token)

    if (!email) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    const { score, mode } = await request.json()

    if (!score || !mode) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    if (typeof score !== "number" || score < 0) {
      return NextResponse.json({ error: "Invalid score" }, { status: 400 })
    }

    const user = mockDatabase.users.get(email)
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    // Update user stats
    user.totalScore += score
    user.gamesPlayed += 1
    if (score > user.bestScore) {
      user.bestScore = score
    }

    // Store score
    mockDatabase.scores.push({
      email,
      score,
      mode,
      timestamp: new Date(),
    })

    return NextResponse.json({ success: true, message: "Score submitted successfully" }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to submit score" }, { status: 500 })
  }
}
