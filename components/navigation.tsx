"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function Navigation() {
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("token")
    setIsLoggedIn(!!token)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("nickname")
    setIsLoggedIn(false)
    router.push("/")
  }

  return (
    /* Updated navigation with clean, bright design and subtle shadows */
    <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-black text-xl tracking-tight text-foreground">
              Ninja<span className="text-primary">Street</span>3d
            </span>
          </Link>

          <div className="flex items-center gap-6">
            <Link href="/leaderboard" className="text-sm font-medium text-foreground/70 hover:text-primary transition">
              Bảng Xếp Hạng
            </Link>
            {isLoggedIn ? (
              <>
                <Link
                  href="/dashboard"
                  className="text-sm font-medium text-foreground/70 hover:text-primary transition"
                >
                  Bảng Điều Khiển
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="text-foreground/70 hover:text-foreground"
                >
                  Đăng Xuất
                </Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost" size="sm" className="text-foreground/70 hover:text-foreground">
                    Đăng Nhập
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium">
                    Đăng Ký
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
