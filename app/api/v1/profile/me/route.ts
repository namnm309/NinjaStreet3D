import { type NextRequest, NextResponse } from "next/server"
import { mockDatabase, validateToken, getUserRank } from "@/lib/api-utils"

export async function GET(request: NextRequest) {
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

    const user = mockDatabase.users.get(email)
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const rank = getUserRank(email)

    return NextResponse.json(
      {
        nickname: user.nickname,
        email: user.email,
        totalScore: user.totalScore,
        gamesPlayed: user.gamesPlayed,
        bestScore: user.bestScore,
        rank,
      },
      { status: 200 },
    )
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch profile" }, { status: 500 })
  }
}
