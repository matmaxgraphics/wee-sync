import { Button } from "@/components/ui/button"
import { Film, Users, Sparkles } from "lucide-react";

interface LandingPageProps {
  onCreateCircle: () => void;
  onBrowseCircles: () => void;
  onViewProfile: () => void;
}

export function HeroSection({
  onCreateCircle,
  onBrowseCircles,
  onViewProfile,
}: LandingPageProps) {
  return (
    <section className="px-4 py-20 md:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-balance text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
          Watch Movies Together From Anywhere.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
          Stream your local video files with friends, partners, or a whole community. Perfect sync. Zero lag. Pure
          cinema vibes.
        </p>
        <div className="mt-10">
           {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
          <Button
            onClick={onCreateCircle}
            size="lg"
            className="bg-[#7B2CBF] hover:bg-[#7B2CBF]/90 text-white px-8 py-6 text-lg rounded-xl neon-glow transition-all duration-300 hover:scale-105"
          >
            <Film className="w-5 h-5 mr-2" />
            Create Watch Circle
          </Button>
          <Button
            onClick={onBrowseCircles}
            size="lg"
            variant="outline"
            className="glass-panel border-white/20 hover:border-[#7B2CBF]/50 px-8 py-6 text-lg rounded-xl transition-all duration-300 hover:scale-105"
          >
            <Users className="w-5 h-5 mr-2" />
            Browse Public Circles
          </Button>
        </div>

        {/* Profile link */}
        <button
          onClick={onViewProfile}
          className="text-white/50 hover:text-[#7B2CBF] transition-colors text-sm mt-8"
        >
          View Profile
        </button>
        </div>
      </div>
    </section>
  )
}
