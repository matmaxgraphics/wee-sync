import { Button } from "@/components/ui/button"

export function CallToAction() {
  return (
    <section className="px-4 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold md:text-4xl">Ready to Watch Together?</h2>
        <p className="mt-4 text-muted-foreground">Create your first Circle in seconds—free, fast, and private.</p>
        <div className="mt-8">
          <Button size="lg" className="h-12 px-8 text-base">
            Create My Circle
          </Button>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">No account required.</p>
      </div>
    </section>
  )
}
