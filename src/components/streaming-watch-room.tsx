"use client";

import { useState, useEffect } from "react";
import {
  Play,
  Pause,
  SkipForward,
  MessageCircle,
  Users,
  Settings,
  ArrowLeft,
  Send,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface StreamingWatchRoomProps {
  serviceName: string;
  isHost: boolean;
  onBack?: () => void;
}

interface FloatingReaction {
  id: number;
  emoji: string;
  x: number;
}

const quickEmojis = ["❤️", "😂", "😮", "👏", "🔥", "😢"];

export default function StreamingWatchRoom({
  serviceName,
  isHost,
  onBack,
}: StreamingWatchRoomProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showChat, setShowChat] = useState(true);
  const [pulseScale, setPulseScale] = useState(1);
  const [newMessage, setNewMessage] = useState("");
  const [floatingReactions, setFloatingReactions] = useState<FloatingReaction[]>([]);
  const [messages, setMessages] = useState([
    { id: 1, user: "Alex Chen", text: "Everyone ready? Starting in 3...", time: "2 min ago" },
    { id: 2, user: "Sarah Miller", text: "Ready! 🎬", time: "1 min ago" },
    { id: 3, user: "Jordan Lee", text: "Let's gooo!", time: "Just now" },
  ]);

  const participants = [
    { id: 1, initials: "AC", color: "#7B2CBF", name: "Alex Chen" },
    { id: 2, initials: "SM", color: "#E50914", name: "Sarah Miller" },
    { id: 3, initials: "JL", color: "#00A8E1", name: "Jordan Lee" },
  ];

  // Pulsing animation effect
  useEffect(() => {
    const interval = setInterval(() => {
      setPulseScale((prev) => (prev === 1 ? 1.2 : 1));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const handleSendReaction = (emoji: string) => {
    const newReaction: FloatingReaction = {
      id: Date.now(),
      emoji,
      x: Math.random() * 80 + 10,
    };
    setFloatingReactions((prev) => [...prev, newReaction]);
    
    setTimeout(() => {
      setFloatingReactions((prev) => prev.filter((r) => r.id !== newReaction.id));
    }, 3000);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      setMessages([
        ...messages,
        { id: messages.length + 1, user: "You", text: newMessage, time: "Just now" },
      ]);
      setNewMessage("");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0A] relative">
      {/* Main Content Area */}
      <div className="flex-1 flex items-center justify-center relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]">
            {/* Outer rings */}
            <div
              className="absolute inset-0 rounded-full border-2 border-[#7B2CBF]/20 transition-transform duration-1500"
              style={{ transform: `scale(${pulseScale})` }}
            />
            <div
              className="absolute inset-[10%] rounded-full border-2 border-[#7B2CBF]/30 transition-transform duration-1500"
              style={{ transform: `scale(${pulseScale})` }}
            />
            <div
              className="absolute inset-[20%] rounded-full border-2 border-[#7B2CBF]/40 transition-transform duration-1500"
              style={{ transform: `scale(${pulseScale})` }}
            />
            <div
              className="absolute inset-[30%] rounded-full border-2 border-[#7B2CBF]/50 transition-transform duration-1500"
              style={{ transform: `scale(${pulseScale})` }}
            />
            
            {/* Center glow */}
            <div className="absolute inset-[40%] rounded-full bg-[#7B2CBF]/30 blur-3xl" />
            <div className="absolute inset-[45%] rounded-full bg-[#7B2CBF] neon-glow" />
          </div>

          {/* Scanning line effect */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[2px] h-[300px] bg-gradient-to-b from-transparent via-[#7B2CBF] to-transparent origin-bottom animate-spin"
            style={{ animationDuration: "4s" }}
          />
        </div>

        {/* Center Content */}
        <div className="relative z-10 text-center space-y-6">
          <div className="space-y-2">
            <h2 className="text-4xl font-bold">Syncing Playback</h2>
            <p className="text-lg text-white/70">
              Watch on {serviceName} and stay in sync
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-6 max-w-md mx-auto space-y-4">
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <p className="text-sm text-white/70">
                {isPlaying ? "Playing" : "Paused"} • Synced with host
              </p>
            </div>
            {!isHost && (
              <p className="text-xs text-white/50">
                Playback controls are managed by the host
              </p>
            )}
          </div>
        </div>

        {/* Top Bar */}
        <div className="absolute top-0 left-0 right-0 p-6 bg-gradient-to-b from-black/80 to-transparent z-20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {onBack && (
                <Button
                  onClick={onBack}
                  variant="ghost"
                  size="icon"
                  className="glass-panel rounded-full"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              )}
              <h2 className="text-xl font-semibold">Streaming Sync Mode</h2>
              {isHost && (
                <span className="px-3 py-1 rounded-full bg-[#7B2CBF]/20 text-[#7B2CBF] text-sm">
                  Host
                </span>
              )}
            </div>
            <div className="flex items-center gap-3">
              {/* Participants */}
              <div className="flex items-center gap-2 glass-panel rounded-full px-4 py-2">
                <Users className="w-4 h-4 text-white/70" />
                <div className="flex -space-x-2">
                  {participants.map((p) => (
                    <Avatar key={p.id} className="w-8 h-8 border-2 border-black">
                      <AvatarFallback
                        style={{ backgroundColor: `${p.color}40` }}
                        className="text-white text-xs"
                      >
                        {p.initials}
                      </AvatarFallback>
                    </Avatar>
                  ))}
                </div>
                <span className="text-sm text-white/70">{participants.length}</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="glass-panel rounded-full"
              >
                <Settings className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Control Bar */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent z-20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {isHost ? (
                <>
                  <Button
                    onClick={() => setIsPlaying(!isPlaying)}
                    size="icon"
                    className="w-12 h-12 rounded-full bg-[#7B2CBF] hover:bg-[#7B2CBF]/90 neon-glow"
                  >
                    {isPlaying ? (
                      <Pause className="w-6 h-6" />
                    ) : (
                      <Play className="w-6 h-6" />
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    className="glass-panel border-white/20 hover:border-[#7B2CBF]/50 rounded-full"
                  >
                    <SkipForward className="w-4 h-4 mr-2" />
                    Sync Seek
                  </Button>
                  <span className="text-sm text-white/50">
                    Broadcast sync signals to all viewers
                  </span>
                </>
              ) : (
                <span className="text-sm text-white/50">
                  Waiting for host sync signals...
                </span>
              )}
            </div>

            <Button
              onClick={() => setShowChat(!showChat)}
              variant="outline"
              className="glass-panel border-white/20 hover:border-[#7B2CBF]/50 rounded-full"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Chat
            </Button>
          </div>
        </div>
      </div>

      {/* Chat Sidebar */}
      {showChat && (
        <div className="absolute right-0 top-0 bottom-0 w-80 glass-panel border-l border-white/10 p-6 flex flex-col z-30">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-lg">Chat</h3>
            <Button
              onClick={() => setShowChat(false)}
              variant="ghost"
              size="sm"
              className="text-white/50"
            >
              Close
            </Button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto">
            <div className="space-y-1">
              <p className="text-xs text-white/60">Alex Chen</p>
              <div className="glass-panel rounded-xl p-3">
                <p className="text-sm">Everyone ready? Starting in 3...</p>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-white/60">Sarah Miller</p>
              <div className="glass-panel rounded-xl p-3">
                <p className="text-sm">Ready! 🎬</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
