const reasons = [
  {
    icon: "⚙️",
    title: "Powered by Peer-to-Peer (WebRTC)",
    description: "Enjoy high quality and ultra-low latency without heavy servers slowing you down.",
  },
  {
    icon: "🧩",
    title: "Compatible Everywhere",
    description:
      "Works reliably on Chrome, Firefox, Safari, and Edge. Desktop recommended. Mobile supported in viewer mode.",
  },
  {
    icon: "🔒",
    title: "Secure by Design",
    description: "No video uploads. Encrypted peer-to-peer connections. Privacy-focused viewing.",
  },
]

export function WhyItWorks() {
  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-2xl font-semibold md:text-3xl">Why WeeSync Works So Well</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reasons.map((reason) => (
            <div key={reason.title} className="rounded-xl border border-border bg-card p-6 text-center">
              <span className="text-4xl">{reason.icon}</span>
              <h3 className="mt-4 font-semibold">{reason.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
