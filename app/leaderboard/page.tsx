"use client"

import { useEffect, useState } from "react"
import Navigation from "@/components/navigation"
import { Button } from "@/components/ui/button"

interface LeaderboardEntry {
  rank: number
  nickname: string
  score: number
  mode: string
}

type TimeRange = "daily" | "weekly" | "all"

export default function LeaderboardPage() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([])
  const [timeRange, setTimeRange] = useState<TimeRange>("weekly")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLeaderboard(timeRange)
  }, [timeRange])

  const fetchLeaderboard = async (range: TimeRange) => {
    setLoading(true)
    try {
      const response = await fetch(`/api/v1/leaderboard/top?mode=arcade&range=${range}`)
      const data = await response.json()
      setEntries(data.entries || [])
    } catch (error) {
      console.error("Failed to fetch leaderboard:", error)
    } finally {
      setLoading(false)
    }
  }

  const getMedalEmoji = (rank: number) => {
    if (rank === 1) return "🥇"
    if (rank === 2) return "🥈"
    if (rank === 3) return "🥉"
    return ""
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Global Leaderboard</h1>
          <p className="text-muted-foreground">Compete with players worldwide in Arcade Mode</p>
        </div>

        {/* Time Range Selector */}
        <div className="flex gap-2 mb-8">
          {(["daily", "weekly", "all"] as const).map((range) => (
            <Button
              key={range}
              variant={timeRange === range ? "default" : "outline"}
              onClick={() => setTimeRange(range)}
              className="capitalize"
            >
              {range === "all" ? "All Time" : range.charAt(0).toUpperCase() + range.slice(1)}
            </Button>
          ))}
        </div>

        {/* Leaderboard Table */}
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          {loading ? (
            <div className="p-8 text-center text-muted-foreground">Loading leaderboard...</div>
          ) : entries.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">No scores yet. Be the first to submit!</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted border-b border-border">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Rank</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Player</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Mode</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Score</th>
                  </tr>
                </thead>
                <tbody>
                  {entries.map((entry, index) => (
                    <tr key={index} className="border-b border-border hover:bg-muted/50 transition">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{getMedalEmoji(entry.rank)}</span>
                          <span className="font-bold text-foreground">#{entry.rank}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-medium text-foreground">{entry.nickname}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-muted-foreground">{entry.mode}</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="font-bold text-primary text-lg">{entry.score.toLocaleString()}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
