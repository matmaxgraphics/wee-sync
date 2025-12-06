const controls = [
  "Kick or ban disruptive users",
  "Take full control of playback",
  "Pass the remote to anyone when you feel like sharing control",
]

export function HostControls() {
  return (
    <section className="border-y border-border bg-muted/30 px-4 py-20">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-center text-2xl font-semibold md:text-3xl">Host Controls & Safety</h2>
        <div className="mt-10 rounded-xl border border-border bg-card p-8">
          <ul className="space-y-4">
            {controls.map((control) => (
              <li key={control} className="flex items-start gap-3">
                <svg
                  className="mt-0.5 h-5 w-5 shrink-0 text-foreground"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>{control}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 rounded-lg bg-muted p-4 text-sm text-muted-foreground">
            <strong>Content disclaimer:</strong> Hosts are responsible for what they stream.
          </p>
        </div>
      </div>
    </section>
  )
}
