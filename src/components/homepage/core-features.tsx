const features = [
  {
    icon: "🎬",
    title: "Stream Local Videos Together",
    description:
      "Drag and drop any MP4, MKV, or WebM file. Your video never uploads anywhere—WeeSync streams it securely from your browser to others.",
  },
  {
    icon: "⚡",
    title: "Perfect Sync Engine",
    description:
      "Play, pause, or seek—and everyone stays within milliseconds of each other. It feels like sitting in the same room.",
  },
  {
    icon: "🔗",
    title: "Instant Private or Public Rooms",
    description:
      "Private Rooms — Only accessible via invite link or password. Public Circles — Listed in the community lobby for anyone to join.",
  },
  {
    icon: "🗓️",
    title: "Schedule Movie Nights",
    description: "Set a date and time. Get a waiting room link. Everyone gets notified 10 minutes before showtime.",
  },
  {
    icon: "🌍",
    title: "Discover & Join Public Watch Parties",
    description:
      "Browse the Community Lobby to find active public circles. View metadata like Movie Title, Genre, Current Viewers, and Host Name.",
  },
]

export function CoreFeatures() {
  return (
    <section id="features" className="border-y border-border bg-muted/30 px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-2xl font-semibold md:text-3xl">Core Features</h2>
          <p className="mt-2 text-muted-foreground">Everything you need to watch movies together, seamlessly.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
            >
              <span className="text-3xl">{feature.icon}</span>
              <h3 className="mt-4 font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
