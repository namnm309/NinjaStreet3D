import { type NextRequest, NextResponse } from "next/server"
import { mockDatabase } from "@/lib/api-utils"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const mode = searchParams.get("mode") || "arcade"
    const range = (searchParams.get("range") || "weekly") as "daily" | "weekly" | "all"

    // Calculate time range
    const now = new Date()
    let startDate = new Date()

    if (range === "daily") {
      startDate.setDate(now.getDate() - 1)
    } else if (range === "weekly") {
      startDate.setDate(now.getDate() - 7)
    } else {
      startDate = new Date(0) // All time
    }

    // Filter scores by mode and time range
    const filteredScores = mockDatabase.scores.filter((s) => s.mode === mode && s.timestamp >= startDate)

    // Group by email and sum scores
    const playerScores = new Map<string, number>()
    for (const score of filteredScores) {
      playerScores.set(score.email, (playerScores.get(score.email) || 0) + score.score)
    }

    // Sort and rank
    const entries = Array.from(playerScores.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map((entry, index) => {
        const user = mockDatabase.users.get(entry[0])
        return {
          rank: index + 1,
          nickname: user?.nickname || "Unknown",
          score: entry[1],
          mode,
        }
      })

    return NextResponse.json({ entries }, { status: 200 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch leaderboard" }, { status: 500 })
  }
}
