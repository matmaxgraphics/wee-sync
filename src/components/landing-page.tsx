"use client";

import { Film, Users, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/homepage/header"
import { HeroSection } from "@/components/homepage/hero-section"
import { ValueProposition } from "@/components/homepage/value-proposition"
import { UseCases } from "@/components/homepage/use-cases"
import { CoreFeatures } from "@/components/homepage/core-features"
import { Communication } from "@/components/homepage/communication"
import { HostControls } from "@/components/homepage/host-controls"
import { WhyItWorks } from "@/components/homepage/why-it-works"
import { HowItWorks } from "@/components/homepage/how-it-works"
import { CallToAction } from "@/components/homepage/call-to-action"
import { Footer } from "@/components/homepage/footer"

interface LandingPageProps {
  onCreateCircle: () => void;
  onBrowseCircles: () => void;
  onViewProfile: () => void;
}

export default function LandingPage({
  onCreateCircle,
  onBrowseCircles,
  onViewProfile,
}: LandingPageProps) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection onCreateCircle={onCreateCircle} onBrowseCircles={onBrowseCircles} onViewProfile={onViewProfile} />
        <ValueProposition />
        <UseCases />
        <CoreFeatures />
        <Communication />
        <HostControls />
        <WhyItWorks />
        <HowItWorks />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}
