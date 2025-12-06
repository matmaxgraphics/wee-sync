"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Lock, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

interface CircleCreationFormProps {
  mode: "local" | "streaming";
  fileName?: string;
  serviceName?: string;
  onBack: () => void;
  onCreate: (circleData: CircleData) => void;
}

export interface CircleData {
  name: string;
  description: string;
  isPublic: boolean;
  maxParticipants: number;
  schedule: boolean;
  mode: "local" | "streaming";
}

export default function CircleCreationForm({
  mode,
  fileName,
  serviceName,
  onBack,
  onCreate,
}: CircleCreationFormProps) {
  const [isPublic, setIsPublic] = useState(true);
  const [schedule, setSchedule] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    maxParticipants: 10,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreate({
      ...formData,
      isPublic,
      schedule,
      mode,
    });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-[#7B2CBF]/10 via-transparent to-[#7B2CBF]/5 pointer-events-none" />

      <Button
        onClick={onBack}
        variant="ghost"
        className="absolute top-8 left-8 text-white/70 hover:text-white"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Back
      </Button>

      <div className="relative z-10 max-w-2xl mx-auto w-full space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold">Create Watch Circle</h1>
          <p className="text-lg text-white/70">
            Set up your synchronized viewing experience
          </p>
        </div>

        {/* Mode indicator */}
        <div className="glass-panel rounded-2xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#7B2CBF]/20 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-[#7B2CBF]" />
          </div>
          <div>
            <p className="text-sm text-white/60">Playback Mode</p>
            <p className="font-semibold">
              {mode === "local" ? `Local P2P - ${fileName}` : `Streaming Sync - ${serviceName}`}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="glass-panel rounded-2xl p-8 space-y-6">
            {/* Circle Type */}
            <div className="space-y-4">
              <Label className="text-base">Circle Type</Label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setIsPublic(true)}
                  className={`glass-panel rounded-xl p-4 transition-all duration-300 ${
                    isPublic
                      ? "border-2 border-[#7B2CBF] neon-glow"
                      : "border border-white/10"
                  }`}
                >
                  <Globe className="w-6 h-6 text-[#7B2CBF] mb-2" />
                  <p className="font-semibold">Public</p>
                  <p className="text-xs text-white/60 mt-1">
                    Anyone can join
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setIsPublic(false)}
                  className={`glass-panel rounded-xl p-4 transition-all duration-300 ${
                    !isPublic
                      ? "border-2 border-[#7B2CBF] neon-glow"
                      : "border border-white/10"
                  }`}
                >
                  <Lock className="w-6 h-6 text-[#7B2CBF] mb-2" />
                  <p className="font-semibold">Private</p>
                  <p className="text-xs text-white/60 mt-1">
                    Invite only
                  </p>
                </button>
              </div>
            </div>

            {/* Circle Name */}
            <div className="space-y-2">
              <Label htmlFor="name">Circle Name</Label>
              <Input
                id="name"
                placeholder="Friday Night Movie Club"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="glass-panel border-white/20 focus:border-[#7B2CBF] rounded-xl"
                required
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea
                id="description"
                placeholder="Tell people what this watch circle is about..."
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="glass-panel border-white/20 focus:border-[#7B2CBF] rounded-xl min-h-[100px]"
              />
            </div>

            {/* Max Participants */}
            <div className="space-y-2">
              <Label htmlFor="maxParticipants">Maximum Participants</Label>
              <Input
                id="maxParticipants"
                type="number"
                min="2"
                max="50"
                value={formData.maxParticipants}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    maxParticipants: parseInt(e.target.value),
                  })
                }
                className="glass-panel border-white/20 focus:border-[#7B2CBF] rounded-xl"
              />
            </div>

            {/* Schedule Option */}
            <div className="flex items-center justify-between glass-panel rounded-xl p-4">
              <div className="space-y-1">
                <Label htmlFor="schedule" className="text-base">
                  Schedule for later
                </Label>
                <p className="text-sm text-white/60">
                  Set a specific date and time to start
                </p>
              </div>
              <Switch
                id="schedule"
                checked={schedule}
                onCheckedChange={setSchedule}
              />
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-[#7B2CBF] hover:bg-[#7B2CBF]/90 text-white py-6 text-lg rounded-xl neon-glow"
          >
            {schedule ? "Continue to Scheduling" : "Create Circle"}
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </form>
      </div>
    </div>
  );
}
