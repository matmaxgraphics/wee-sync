"use client";

import { useState, useEffect } from "react";
import {
  Play,
  Pause,
  Volume2,
  Maximize,
  MessageCircle,
  Users,
  Settings,
  UserPlus,
  ArrowLeft,
  Send,
  LogOut,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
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

interface LocalWatchRoomProps {
  fileName: string;
  isHost: boolean;
  onBack?: () => void;
}

interface FloatingReaction {
  id: number;
  emoji: string;
  x: number;
}

const quickEmojis = ["❤️", "😂", "😮", "👏", "🔥", "😢"];

export default function LocalWatchRoom({ fileName, isHost, onBack }: LocalWatchRoomProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState([70]);
  const [progress, setProgress] = useState([25]);
  const [showChat, setShowChat] = useState(true);
  const [newMessage, setNewMessage] = useState("");
  const [floatingReactions, setFloatingReactions] = useState<FloatingReaction[]>([]);
  const [messages, setMessages] = useState([
    { id: 1, user: "Alex Chen", text: "This movie is amazing! 🎬", time: "2 min ago" },
    { id: 2, user: "Sarah Miller", text: "Love this scene!", time: "1 min ago" },
    { id: 3, user: "Jordan Lee", text: "The cinematography is incredible", time: "Just now" },
  ]);

  const participants = [
    { id: 1, initials: "AC", color: "#7B2CBF", name: "Alex Chen" },
    { id: 2, initials: "SM", color: "#E50914", name: "Sarah Miller" },
    { id: 3, initials: "JL", color: "#00A8E1", name: "Jordan Lee" },
  ];

  const handleSendReaction = (emoji: string) => {
    const newReaction: FloatingReaction = {
      id: Date.now(),
      emoji,
      x: Math.random() * 80 + 10,
    };
    setFloatingReactions((prev) => [...prev, newReaction]);
    
    // Remove reaction after animation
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
    <div className="min-h-screen flex flex-col bg-[#0A0A0A] relative overflow-hidden">
      {/* Floating Reactions */}
      {floatingReactions.map((reaction) => (
        <div
          key={reaction.id}
          className="absolute bottom-32 text-4xl animate-float-up pointer-events-none z-50"
          style={{ left: `${reaction.x}%` }}
        >
          {reaction.emoji}
        </div>
      ))}

      {/* Video Player Area */}
      <div className="flex-1 flex items-center justify-center relative">
        {/* Video Player */}
        <video
          className="w-full h-full object-contain"
          controls={false}
          autoPlay={isPlaying}
          loop
          src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
        >
          Your browser does not support the video tag.
        </video>

        {/* Top Bar */}
        <div className="absolute top-0 left-0 right-0 p-6 bg-gradient-to-b from-black/80 to-transparent">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {onBack && (
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="glass-panel rounded-full"
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent className="glass-panel border-white/10 bg-[#0A0A0A]/95">
                    <AlertDialogHeader>
                      <AlertDialogTitle>Leave Watch Session?</AlertDialogTitle>
                      <AlertDialogDescription className="text-white/60">
                        Are you sure you want to leave this watch session? You can rejoin later if the session is still active.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel className="glass-panel border-white/20">Cancel</AlertDialogCancel>
                      <AlertDialogAction 
                        onClick={onBack}
                        className="bg-red-500 hover:bg-red-600"
                      >
                        Leave Session
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              )}
              <div>
                <h2 className="text-xl font-semibold">{fileName}</h2>
                <p className="text-sm text-white/50">Now Playing</p>
              </div>
              {isHost && (
                <span className="px-3 py-1 rounded-full bg-[#7B2CBF]/20 text-[#7B2CBF] text-sm font-medium">
                  Host
                </span>
              )}
            </div>
            <div className="flex items-center gap-3">
              {/* Participants Avatars */}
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

        {/* Emoji Reactions Bar */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col gap-2">
          {quickEmojis.map((emoji) => (
            <button
              key={emoji}
              onClick={() => handleSendReaction(emoji)}
              className="w-12 h-12 rounded-full glass-panel hover:bg-[#7B2CBF]/20 hover:scale-110 transition-all duration-200 flex items-center justify-center text-2xl"
            >
              {emoji}
            </button>
          ))}
        </div>

        {/* Control Bar */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
          <div className="space-y-4">
            {/* Progress Bar */}
            <div className="space-y-2">
              <Slider
                value={progress}
                onValueChange={setProgress}
                max={100}
                step={1}
                className="cursor-pointer"
              />
              <div className="flex justify-between text-sm text-white/70">
                <span>0:42:15</span>
                <span>2:18:30</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {/* Play/Pause */}
                <Button
                  onClick={() => setIsPlaying(!isPlaying)}
                  size="icon"
                  className="w-14 h-14 rounded-full bg-[#7B2CBF] hover:bg-[#7B2CBF]/90 neon-glow"
                  disabled={!isHost}
                >
                  {isPlaying ? (
                    <Pause className="w-7 h-7" />
                  ) : (
                    <Play className="w-7 h-7 ml-1" />
                  )}
                </Button>

                {/* Volume */}
                <div className="flex items-center gap-2 glass-panel rounded-full px-4 py-2">
                  <Volume2 className="w-5 h-5" />
                  <Slider
                    value={volume}
                    onValueChange={setVolume}
                    max={100}
                    step={1}
                    className="w-24"
                  />
                </div>

                {!isHost && (
                  <span className="text-sm text-white/50 glass-panel rounded-full px-4 py-2">
                    Host controls playback
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                {isHost && (
                  <Button
                    variant="outline"
                    className="glass-panel border-white/20 hover:border-[#7B2CBF]/50 rounded-full"
                  >
                    <UserPlus className="w-4 h-4 mr-2" />
                    Pass Remote
                  </Button>
                )}
                <Button
                  onClick={() => setShowChat(!showChat)}
                  variant="outline"
                  className={`glass-panel border-white/20 hover:border-[#7B2CBF]/50 rounded-full ${showChat ? 'border-[#7B2CBF]/50 bg-[#7B2CBF]/10' : ''}`}
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Chat
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="glass-panel rounded-full"
                >
                  <Maximize className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Sidebar */}
      {showChat && (
        <div className="absolute right-0 top-0 bottom-0 w-80 glass-panel border-l border-white/10 p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-lg">Live Chat</h3>
            <Button
              onClick={() => setShowChat(false)}
              variant="ghost"
              size="icon"
              className="text-white/50 hover:text-white"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          
          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto mb-4">
            {messages.map((message) => (
              <div key={message.id} className="space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-white/60">{message.user}</p>
                  <p className="text-xs text-white/40">{message.time}</p>
                </div>
                <div className="glass-panel rounded-xl p-3">
                  <p className="text-sm">{message.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Reactions */}
          <div className="flex gap-1 mb-3">
            {quickEmojis.slice(0, 4).map((emoji) => (
              <button
                key={emoji}
                onClick={() => handleSendReaction(emoji)}
                className="flex-1 h-8 rounded-lg glass-panel hover:bg-[#7B2CBF]/20 transition-colors text-lg"
              >
                {emoji}
              </button>
            ))}
          </div>

          {/* Message Input */}
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message..."
              className="glass-panel border-white/20 rounded-xl flex-1"
            />
            <Button
              type="submit"
              size="icon"
              className="bg-[#7B2CBF] hover:bg-[#7B2CBF]/90 rounded-xl"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      )}

      <style jsx>{`
        @keyframes float-up {
          0% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translateY(-200px) scale(1.5);
          }
        }
        .animate-float-up {
          animation: float-up 3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
