import { type NextRequest, NextResponse } from "next/server"
import { mockDatabase } from "@/lib/api-utils"

export async function POST(request: NextRequest) {
  try {
    const { title, body, clientVersion } = await request.json()

    if (!title || !body) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Store report
    mockDatabase.reports.push({
      title,
      body,
      clientVersion: clientVersion || "unknown",
      timestamp: new Date(),
    })

    return NextResponse.json({ success: true, message: "Report submitted successfully" }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to submit report" }, { status: 500 })
  }
}
