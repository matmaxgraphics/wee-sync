"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

interface StreamingServiceSelectionProps {
  onServiceSelected: (service: string) => void;
  onBack: () => void;
}

const streamingServices = [
  { id: "netflix", name: "Netflix", color: "#E50914" },
  { id: "prime", name: "Prime Video", color: "#00A8E1" },
  { id: "disney", name: "Disney+", color: "#113CCF" },
  { id: "hulu", name: "Hulu", color: "#1CE783" },
  { id: "hbo", name: "HBO Max", color: "#7B2CBF" },
  { id: "apple", name: "Apple TV+", color: "#000000" },
];

export default function StreamingServiceSelection({
  onServiceSelected,
  onBack,
}: StreamingServiceSelectionProps) {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-[#7B2CBF]/10 via-transparent to-[#7B2CBF]/5 pointer-events-none" />

      <Button
        onClick={onBack}
        variant="ghost"
        className="absolute top-8 left-8 text-white/70 hover:text-white"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Back
      </Button>

      <div className="relative z-10 max-w-4xl mx-auto w-full space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold">Select Streaming Service</h1>
          <p className="text-lg text-white/70">
            Choose the platform you'll be watching on
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {streamingServices.map((service) => (
            <button
              key={service.id}
              onClick={() => setSelectedService(service.id)}
              className={`glass-panel rounded-2xl p-8 transition-all duration-300 hover:scale-105 relative ${
                selectedService === service.id
                  ? "border-2 border-[#7B2CBF] neon-glow"
                  : "border border-white/10"
              }`}
            >
              {selectedService === service.id && (
                <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-[#7B2CBF] flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}
              <div className="space-y-4">
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center mx-auto"
                  style={{ backgroundColor: `${service.color}20` }}
                >
                  <div
                    className="w-8 h-8 rounded"
                    style={{ backgroundColor: service.color }}
                  />
                </div>
                <p className="text-lg font-semibold text-center">
                  {service.name}
                </p>
              </div>
            </button>
          ))}
        </div>

        {selectedService && (
          <div className="flex justify-center pt-4">
            <Button
              onClick={() => onServiceSelected(selectedService)}
              className="bg-[#7B2CBF] hover:bg-[#7B2CBF]/90 text-white px-8 py-6 text-lg rounded-xl neon-glow"
            >
              Continue
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
