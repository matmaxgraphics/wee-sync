const steps = [
  {
    number: "1",
    title: "Click Create Circle",
    description: "Start a new watching session in seconds.",
  },
  {
    number: "2",
    title: "Drag in your movie file",
    description: "Drop any MP4, MKV, or WebM file.",
  },
  {
    number: "3",
    title: "Share the link and press Play",
    description: "That's it. You're now watching together.",
  },
]

export function HowItWorks() {
  return (
    <section className="border-y border-border bg-muted/30 px-4 py-20">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-center text-2xl font-semibold md:text-3xl">How It Works</h2>
        <p className="mt-2 text-center text-muted-foreground">Simple as 1–2–3</p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-foreground text-xl font-bold text-background">
                {step.number}
              </div>
              <h3 className="mt-4 font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
