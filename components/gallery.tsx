"use client"

import Image from "next/image"

export default function Gallery() {
  const screenshots = [
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-27%20225814-PL3ofXiHG2XHVn7H4HBMxAESTtM3zv.png",
      alt: "Màn hình tải - Xe mô tô trên đường 3 làn",
      title: "Màn Hình Tải",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-27%20225923-ZffoCjuAZoYKz95f0H0FG8mGegcNCj.png",
      alt: "Màn hình kết thúc - Hiển thị điểm số và phần thưởng",
      title: "Màn Hình Kết Thúc",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-27%20225901-1V6m4D8LI3Vw6pWnGJ9AxRfjZPM8tx.png",
      alt: "Giao diện chơi - Theo dõi điểm số thời gian thực",
      title: "Giao Diện Chơi",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-27%20225948-f39oSPlXSddqxRb13jF9Y6lQYkmXS2.png",
      alt: "Màn hình cửa hàng - Mua sắm trong game",
      title: "Cửa Hàng",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-27%20225841-6WLvjT9h0Zv5rXIbqLH17HW1VTb77I.png",
      alt: "Menu chính - Trung tâm game với các tùy chọn",
      title: "Menu Chính",
    },
  ]

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-3">Thư Viện Ảnh Game</h2>
          <p className="text-base text-foreground/60">Khám phá trải nghiệm đua xe mô tô 3D căng thẳng</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {screenshots.map((screenshot, index) => (
            <div
              key={index}
              className="group relative rounded-lg overflow-hidden shadow-sm border border-border hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative h-64 bg-muted">
                <Image
                  src={screenshot.src || "/placeholder.svg"}
                  alt={screenshot.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <p className="text-white font-semibold p-4">{screenshot.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
