"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative bg-white py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div>
              <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-2">NinjaStreet3D</h1>
              <p className="text-lg text-primary font-semibold">Trò Chơi Đua Xe Mô Tô 3D</p>
            </div>
            <p className="text-base text-foreground/70 leading-relaxed">
              Đua qua 3 làn đường với hành động căng thẳng. Né tránh giao thông, thu thập xu và cạnh tranh trên
              bảng xếp hạng toàn cầu. Bạn có thể đi được bao xa?
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link href="/register">
                <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 font-semibold">
                  Chơi Ngay
                </Button>
              </Link>
              <Link href="/leaderboard">
                <Button size="lg" variant="outline" className="w-full sm:w-auto font-semibold bg-transparent">
                  Xem Bảng Xếp Hạng
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative h-80 rounded-lg overflow-hidden shadow-sm border border-border">
            <Image
              src="/images/design-mode/Screenshot 2025-10-27 225841.png"
              alt="Lối chơi NinjaStreet3D"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
