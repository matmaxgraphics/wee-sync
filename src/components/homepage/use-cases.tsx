import Image from "next/image"

const useCases = [
  {
    emoji: "❤️",
    title: "Long-Distance Couples",
    description:
      "Feel closer instantly. Watch your downloaded movies together with perfect sync, private chat, and optional video reactions.",
    image: "/couple-watching-movie-together-on-video-call.jpg",
  },
  {
    emoji: "🍿",
    title: "Movie Lovers & Cinephiles",
    description:
      "Host public screenings, discover new communities, and enjoy live reactions from film enthusiasts around the world.",
    image: "/friends-eating-popcorn-watching-movie-in-theater.jpg",
  },
  {
    emoji: "👯",
    title: "Friends & Groups",
    description: "Plan movie nights, create scheduled events, and enjoy a shared experience—no matter the distance.",
    image: "/group-of-friends-having-fun-watching-movie-night.jpg",
  },
]

export function UseCases() {
  return (
    <section id="use-cases" className="px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-2xl font-semibold md:text-3xl">Who Is WeeSync For?</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {useCases.map((useCase) => (
            <div
              key={useCase.title}
              className="group overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-[3/2] overflow-hidden bg-muted">
                <Image
                  src={useCase.image || "/placeholder.svg"}
                  alt={useCase.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  <span>{useCase.emoji}</span>
                  {useCase.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{useCase.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
