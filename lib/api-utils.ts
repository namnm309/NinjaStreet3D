// Shared API utilities for token validation and user management

// Mock database for demonstration
export const mockDatabase = {
  users: new Map<
    string,
    {
      email: string
      password: string
      nickname: string
      totalScore: number
      gamesPlayed: number
      bestScore: number
    }
  >(),
  tokens: new Map<string, string>(),
  scores: [] as Array<{ email: string; score: number; mode: string; timestamp: Date }>,
  reports: [] as Array<{ title: string; body: string; clientVersion: string; timestamp: Date }>,
}

export function generateToken(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36)
}

export function validateToken(token: string): string | null {
  return mockDatabase.tokens.get(token) || null
}

export function getUserRank(email: string): number {
  const userScores = mockDatabase.scores.filter((s) => s.email === email)
  const userTotalScore = userScores.reduce((sum, s) => sum + s.score, 0)

  let rank = 1
  const allEmails = new Set(mockDatabase.scores.map((s) => s.email))
  for (const otherEmail of allEmails) {
    if (otherEmail === email) continue
    const otherScores = mockDatabase.scores.filter((s) => s.email === otherEmail)
    const otherTotalScore = otherScores.reduce((sum, s) => sum + s.score, 0)
    if (otherTotalScore > userTotalScore) rank++
  }

  return rank
}
