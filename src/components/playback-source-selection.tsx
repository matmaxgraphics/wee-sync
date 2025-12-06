"use client";

import { Upload, Tv, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PlaybackSourceSelectionProps {
  onSelectLocal: () => void;
  onSelectStreaming: () => void;
  onBack: () => void;
}

export default function PlaybackSourceSelection({
  onSelectLocal,
  onSelectStreaming,
  onBack,
}: PlaybackSourceSelectionProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 relative">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#7B2CBF]/10 via-transparent to-[#7B2CBF]/5 pointer-events-none" />

      {/* Back button */}
      <Button
        onClick={onBack}
        variant="ghost"
        className="absolute top-8 left-8 text-white/70 hover:text-white "
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Back
      </Button>

      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8 mt-[100px] md:mt-0">
        <div className="space-y-4">
          <h1 className="text-5xl font-bold">Choose Playback Mode</h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Select how you want to watch together
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {/* Local P2P Option */}
          <button
            onClick={onSelectLocal}
            className="glass-panel rounded-3xl p-8 space-y-6 neon-glow-hover transition-all duration-300 hover:scale-105 text-left group"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#7B2CBF]/20 flex items-center justify-center group-hover:bg-[#7B2CBF]/30 transition-colors">
              <Upload className="w-8 h-8 text-[#7B2CBF]" />
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-semibold">Local P2P Streaming</h3>
              <p className="text-white/60 leading-relaxed">
                Upload your own movie file and stream it directly to your watch circle.
                Perfect for personal collections and offline content.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-white/70">
                Full Control
              </span>
              <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-white/70">
                Any Format
              </span>
              <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-white/70">
                HD Quality
              </span>
            </div>
          </button>

          {/* Streaming Sync Option */}
          <button
            onClick={onSelectStreaming}
            className="glass-panel rounded-3xl p-8 space-y-6 neon-glow-hover transition-all duration-300 hover:scale-105 text-left group"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#7B2CBF]/20 flex items-center justify-center group-hover:bg-[#7B2CBF]/30 transition-colors">
              <Tv className="w-8 h-8 text-[#7B2CBF]" />
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-semibold">Streaming Service Sync</h3>
              <p className="text-white/60 leading-relaxed">
                Synchronize playback controls across Netflix, Prime Video, and other
                streaming platforms. Everyone watches on their own account.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-white/70">
                Netflix
              </span>
              <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-white/70">
                Prime Video
              </span>
              <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-white/70">
                Disney+
              </span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
