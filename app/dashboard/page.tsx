"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Navigation from "@/components/navigation"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface UserProfile {
  nickname: string
  email: string
  totalScore: number
  gamesPlayed: number
  bestScore: number
  rank: number
}

export default function DashboardPage() {
  const router = useRouter()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      router.push("/login")
      return
    }

    fetchProfile(token)
  }, [router])

  const fetchProfile = async (token: string) => {
    try {
      const response = await fetch("/api/v1/profile/me", {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (!response.ok) {
        router.push("/login")
        return
      }

      const data = await response.json()
      setProfile(data)
    } catch (error) {
      console.error("Failed to fetch profile:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center h-96">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="md:col-span-1">
            <div className="bg-card border border-border rounded-lg p-6 space-y-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-2xl font-bold text-primary-foreground">
                {profile?.nickname.charAt(0).toUpperCase()}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">{profile?.nickname}</h1>
                <p className="text-sm text-muted-foreground">{profile?.email}</p>
              </div>
              <div className="pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground mb-2">Global Rank</p>
                <p className="text-3xl font-bold text-primary">#{profile?.rank}</p>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="md:col-span-2 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-sm text-muted-foreground mb-2">Total Score</p>
                <p className="text-3xl font-bold text-foreground">{profile?.totalScore.toLocaleString()}</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-sm text-muted-foreground mb-2">Games Played</p>
                <p className="text-3xl font-bold text-foreground">{profile?.gamesPlayed}</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-sm text-muted-foreground mb-2">Best Score</p>
                <p className="text-3xl font-bold text-primary">{profile?.bestScore.toLocaleString()}</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-card border border-border rounded-lg p-6 space-y-4">
              <h2 className="text-lg font-semibold text-foreground">Quick Actions</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link href="/submit-score">
                  <Button className="w-full bg-primary hover:bg-primary/90">Submit Score</Button>
                </Link>
                <Link href="/report">
                  <Button variant="outline" className="w-full bg-transparent">
                    Report Issue
                  </Button>
                </Link>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center pb-3 border-b border-border">
                  <span className="text-foreground">Arcade Mode - Score: 2,450</span>
                  <span className="text-xs text-muted-foreground">2 hours ago</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-border">
                  <span className="text-foreground">Arcade Mode - Score: 1,890</span>
                  <span className="text-xs text-muted-foreground">1 day ago</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground">Arcade Mode - Score: 3,120</span>
                  <span className="text-xs text-muted-foreground">3 days ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
