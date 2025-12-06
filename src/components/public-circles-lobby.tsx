"use client";

import { useState } from "react";
import { Search, ArrowLeft, Users, Play, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface PublicCirclesLobbyProps {
  onBack: () => void;
  onJoinCircle: (circleId: string) => void;
}

const mockCircles = [
  {
    id: "1",
    name: "Dune: Part Two Watch Party",
    host: "Alex Chen",
    viewers: 12,
    maxViewers: 20,
    poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=80",
    category: "Sci-Fi",
    status: "live",
  },
  {
    id: "2",
    name: "Interstellar Marathon",
    host: "Sarah Miller",
    viewers: 8,
    maxViewers: 15,
    poster: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&q=80",
    category: "Sci-Fi",
    status: "live",
  },
  {
    id: "3",
    name: "Spider-Man: Across the Spider-Verse",
    host: "Jordan Lee",
    viewers: 15,
    maxViewers: 25,
    poster: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=400&q=80",
    category: "Action",
    status: "live",
  },
  {
    id: "4",
    name: "The Dark Knight Trilogy",
    host: "Chris Wilson",
    viewers: 0,
    maxViewers: 30,
    poster: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&q=80",
    category: "Action",
    status: "scheduled",
    startTime: "8:00 PM",
  },
  {
    id: "5",
    name: "Inception Deep Dive",
    host: "Emma Davis",
    viewers: 6,
    maxViewers: 12,
    poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&q=80",
    category: "Thriller",
    status: "live",
  },
  {
    id: "6",
    name: "Blade Runner 2049",
    host: "Michael Brown",
    viewers: 4,
    maxViewers: 10,
    poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&q=80",
    category: "Sci-Fi",
    status: "live",
  },
];

const categories = ["All", "Sci-Fi", "Action", "Thriller", "Drama", "Comedy"];

export default function PublicCirclesLobby({
  onBack,
  onJoinCircle,
}: PublicCirclesLobbyProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredCircles = mockCircles.filter((circle) => {
    const matchesSearch = circle.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || circle.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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

      <div className="relative z-10 max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4 pt-12">
          <h1 className="text-5xl font-bold">Public Watch Circles</h1>
          <p className="text-lg text-white/70">
            Join live watch parties from around the world
          </p>
        </div>

        {/* Search and Filters */}
        <div className="space-y-4">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search circles..."
              className="glass-panel border-white/20 focus:border-[#7B2CBF] rounded-xl pl-12 py-6 text-lg"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                variant={selectedCategory === category ? "default" : "outline"}
                className={
                  selectedCategory === category
                    ? "bg-[#7B2CBF] hover:bg-[#7B2CBF]/90 rounded-full"
                    : "glass-panel border-white/20 hover:border-[#7B2CBF]/50 rounded-full"
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Circles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCircles.map((circle) => (
            <button
              key={circle.id}
              onClick={() => onJoinCircle(circle.id)}
              className="glass-panel rounded-2xl overflow-hidden neon-glow-hover transition-all duration-300 hover:scale-105 text-left group"
            >
              {/* Poster Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={circle.poster}
                  alt={circle.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                
                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  {circle.status === "live" ? (
                    <Badge className="bg-red-500/90 text-white border-0">
                      <div className="w-2 h-2 rounded-full bg-white animate-pulse mr-2" />
                      LIVE
                    </Badge>
                  ) : (
                    <Badge className="bg-[#7B2CBF]/90 text-white border-0">
                      <Clock className="w-3 h-3 mr-1" />
                      {circle.startTime}
                    </Badge>
                  )}
                </div>

                {/* Viewer Count */}
                <div className="absolute bottom-4 left-4 flex items-center gap-2 glass-panel rounded-full px-3 py-1">
                  <Users className="w-4 h-4 text-white/70" />
                  <span className="text-sm">
                    {circle.viewers}/{circle.maxViewers}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-6 space-y-3">
                <div className="space-y-1">
                  <h3 className="text-xl font-semibold line-clamp-1">
                    {circle.name}
                  </h3>
                  <p className="text-sm text-white/60">Hosted by {circle.host}</p>
                </div>

                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="border-white/20">
                    {circle.category}
                  </Badge>
                  <div className="flex items-center gap-2 text-[#7B2CBF]">
                    <Play className="w-4 h-4" />
                    <span className="text-sm font-medium">Join</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {filteredCircles.length === 0 && (
          <div className="text-center py-12">
            <p className="text-white/50 text-lg">No circles found</p>
          </div>
        )}
      </div>
    </div>
  );
}
