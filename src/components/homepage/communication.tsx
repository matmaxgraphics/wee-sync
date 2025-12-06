export function Communication() {
  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-2xl font-semibold md:text-3xl">Built-In Communication</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-8">
            <span className="text-4xl">💬</span>
            <h3 className="mt-4 text-xl font-semibold">Live Chat</h3>
            <p className="mt-3 text-muted-foreground">
              Share thoughts in real time using text, emojis, or spoiler tags (text blurring for sensitive moments).
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-8">
            <span className="text-4xl">😍</span>
            <h3 className="mt-4 text-xl font-semibold">Floating Reactions</h3>
            <p className="mt-3 text-muted-foreground">
              Hearts, laughs, claps—express emotions instantly without typing, just like Instagram Live.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
