"use client"

export default function Features() {
  const features = [
    {
      title: "3-Lane Racing",
      description: "Navigate through three lanes of intense traffic.",
      icon: "🏍",
    },
    {
      title: "Collect Rewards",
      description: "Gather coins and gems for upgrades.",
      icon: "💰",
    },
    {
      title: "Global Rankings",
      description: "Compete with players worldwide.",
      icon: "🏆",
    },
    {
      title: "Power-Ups",
      description: "Unlock special abilities to boost performance.",
      icon: "⚡",
    },
  ]

  return (
    <section className="py-16 sm:py-24 bg-muted/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-3">Game Features</h2>
          <p className="text-base text-foreground/60">Experience the ultimate 3D motorcycle racing</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, index) => (
            <div key={index} className="p-5 rounded-lg bg-white border border-border hover:shadow-sm transition-shadow">
              <div className="text-3xl mb-3">{feature.icon}</div>
              <h3 className="text-base font-semibold text-foreground mb-1">{feature.title}</h3>
              <p className="text-sm text-foreground/60">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
