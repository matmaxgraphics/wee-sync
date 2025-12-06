"use client";

import { ArrowLeft, Film, Clock, Users, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface UserProfileProps {
  onBack: () => void;
}

const watchHistory = [
  {
    id: 1,
    title: "Dune: Part Two",
    date: "2 days ago",
    duration: "2h 46m",
    participants: 12,
    poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=200&q=80",
  },
  {
    id: 2,
    title: "Interstellar",
    date: "1 week ago",
    duration: "2h 49m",
    participants: 8,
    poster: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=200&q=80",
  },
  {
    id: 3,
    title: "Spider-Man: Across the Spider-Verse",
    date: "2 weeks ago",
    duration: "2h 20m",
    participants: 15,
    poster: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=200&q=80",
  },
];

export default function UserProfile({ onBack }: UserProfileProps) {
  return (
    <div className="min-h-screen px-4 py-12 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-[#7B2CBF]/10 via-transparent to-[#7B2CBF]/5 pointer-events-none" />

      <Button
        onClick={onBack}
        variant="ghost"
        className="absolute top-8 left-8 text-white/70 hover:text-white z-10"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Back
      </Button>

      <div className="relative z-10 max-w-5xl mx-auto space-y-8">
        {/* Profile Header */}
        <div className="glass-panel rounded-3xl p-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <Avatar className="w-32 h-32">
              <AvatarFallback className="bg-[#7B2CBF]/20 text-4xl">
                AC
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 text-center md:text-left space-y-3">
              <div>
                <h1 className="text-4xl font-bold">Alex Chen</h1>
                <p className="text-white/60">@alexchen</p>
              </div>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <div className="glass-panel rounded-xl px-4 py-2">
                  <div className="flex items-center gap-2">
                    <Film className="w-4 h-4 text-[#7B2CBF]" />
                    <span className="text-sm">
                      <strong>24</strong> circles hosted
                    </span>
                  </div>
                </div>
                <div className="glass-panel rounded-xl px-4 py-2">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#7B2CBF]" />
                    <span className="text-sm">
                      <strong>156</strong> watch sessions
                    </span>
                  </div>
                </div>
                <div className="glass-panel rounded-xl px-4 py-2">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#7B2CBF]" />
                    <span className="text-sm">
                      <strong>342h</strong> watched
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <Button
              variant="outline"
              className="glass-panel border-white/20 hover:border-[#7B2CBF]/50 rounded-xl"
            >
              <Settings className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          </div>
        </div>

        {/* Watch History */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold">Watch History</h2>
            <Button
              variant="ghost"
              className="text-white/70 hover:text-white"
            >
              View All
            </Button>
          </div>

          <div className="space-y-4">
            {watchHistory.map((item) => (
              <div
                key={item.id}
                className="glass-panel rounded-2xl p-6 neon-glow-hover transition-all duration-300 hover:scale-[1.02]"
              >
                <div className="flex gap-6">
                  <img
                    src={item.poster}
                    alt={item.title}
                    className="w-32 h-48 object-cover rounded-xl"
                  />
                  <div className="flex-1 space-y-4">
                    <div>
                      <h3 className="text-2xl font-semibold mb-2">
                        {item.title}
                      </h3>
                      <p className="text-white/60">{item.date}</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Badge
                        variant="outline"
                        className="border-white/20 rounded-full"
                      >
                        <Clock className="w-3 h-3 mr-1" />
                        {item.duration}
                      </Badge>
                      <Badge
                        variant="outline"
                        className="border-white/20 rounded-full"
                      >
                        <Users className="w-3 h-3 mr-1" />
                        {item.participants} participants
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Favorite Genres */}
        <div className="glass-panel rounded-2xl p-8 space-y-4">
          <h2 className="text-2xl font-bold">Favorite Genres</h2>
          <div className="flex flex-wrap gap-3">
            {["Sci-Fi", "Action", "Thriller", "Drama"].map((genre) => (
              <Badge
                key={genre}
                className="bg-[#7B2CBF]/20 text-white border-[#7B2CBF]/50 px-4 py-2 text-sm"
              >
                {genre}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
