"use client";

import { useState, useEffect } from "react";
import { Users, MessageCircle, Play, Copy, Check, Clock, Smile, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";

interface WaitingRoomProps {
  circleName: string;
  isHost: boolean;
  onStartSession: () => void;
  scheduledTime?: Date;
}

const mockParticipants = [
  { id: 1, name: "Alex Chen", initials: "AC", color: "#7B2CBF", isHost: true },
  { id: 2, name: "Sarah Miller", initials: "SM", color: "#E50914", isHost: false },
  { id: 3, name: "Jordan Lee", initials: "JL", color: "#00A8E1", isHost: false },
  { id: 4, name: "Mike Johnson", initials: "MJ", color: "#1CE783", isHost: false },
];

const quickEmojis = ["👋", "🍿", "🎬", "❤️", "😂", "🔥"];

export default function WaitingRoom({
  circleName,
  isHost,
  onStartSession,
  scheduledTime,
}: WaitingRoomProps) {
  const [copied, setCopied] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, user: "Alex Chen", text: "Hey everyone! Ready for movie night?", time: "2 min ago" },
    { id: 2, user: "Sarah Miller", text: "Can't wait! 🍿", time: "1 min ago" },
    { id: 3, user: "Jordan Lee", text: "This is going to be epic!", time: "Just now" },
  ]);
  const [newMessage, setNewMessage] = useState("");
  const [countdown, setCountdown] = useState({ hours: 0, minutes: 10, seconds: 0 });

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const inviteLink = "https://weesync.app/join/abc123";

  const handleCopyLink = () => {
    navigator.clipboard.writeText(inviteLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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

  const handleQuickEmoji = (emoji: string) => {
    setMessages([
      ...messages,
      { id: messages.length + 1, user: "You", text: emoji, time: "Just now" },
    ]);
  };

  const formatTime = (num: number) => num.toString().padStart(2, "0");

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-[#7B2CBF]/10 via-transparent to-[#7B2CBF]/5 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        {/* Header with Countdown */}
        <div className="text-center space-y-6 mb-8">
          <div className="inline-flex items-center gap-2 glass-panel rounded-full px-4 py-2 text-sm">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-white/70">Waiting Room Active</span>
          </div>
          <h1 className="text-5xl font-bold">{circleName}</h1>
          <p className="text-lg text-white/70">
            {isHost ? "Waiting for participants to join..." : "Waiting for host to start..."}
          </p>
          
          {/* Countdown Timer */}
          <div className="glass-panel rounded-2xl p-6 max-w-md mx-auto">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Clock className="w-5 h-5 text-[#7B2CBF]" />
              <span className="text-sm text-white/70">Session starts in</span>
            </div>
            <div className="flex items-center justify-center gap-4">
              <div className="text-center">
                <div className="text-4xl font-bold text-[#7B2CBF]">{formatTime(countdown.hours)}</div>
                <div className="text-xs text-white/50 mt-1">HOURS</div>
              </div>
              <div className="text-3xl font-bold text-white/30">:</div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#7B2CBF]">{formatTime(countdown.minutes)}</div>
                <div className="text-xs text-white/50 mt-1">MINUTES</div>
              </div>
              <div className="text-3xl font-bold text-white/30">:</div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#7B2CBF]">{formatTime(countdown.seconds)}</div>
                <div className="text-xs text-white/50 mt-1">SECONDS</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Participants Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Invite Link */}
            <div className="glass-panel rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-[#7B2CBF]" />
                <h3 className="font-semibold text-lg">Invite Friends</h3>
              </div>
              <div className="flex gap-2">
                <Input
                  value={inviteLink}
                  readOnly
                  className="glass-panel border-white/20 rounded-xl flex-1"
                />
                <Button
                  onClick={handleCopyLink}
                  className="bg-[#7B2CBF] hover:bg-[#7B2CBF]/90 rounded-xl"
                >
                  {copied ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <Copy className="w-5 h-5" />
                  )}
                </Button>
              </div>
              {copied && (
                <p className="text-sm text-green-400">Link copied to clipboard!</p>
              )}
            </div>

            {/* Participants List */}
            <div className="glass-panel rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#7B2CBF]" />
                  <h3 className="font-semibold text-lg">
                    Participants ({mockParticipants.length})
                  </h3>
                </div>
                <span className="text-sm text-white/50">Max: 20</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {mockParticipants.map((participant) => (
                  <div
                    key={participant.id}
                    className="flex items-center gap-3 glass-panel rounded-xl p-3 transition-all duration-300 hover:border-[#7B2CBF]/30"
                  >
                    <div className="relative">
                      <Avatar>
                        <AvatarFallback
                          style={{ backgroundColor: `${participant.color}40` }}
                          className="text-white"
                        >
                          {participant.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-green-500 border-2 border-[#0A0A0A]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{participant.name}</p>
                      {participant.isHost && (
                        <p className="text-xs text-[#7B2CBF]">Host</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Start Button (Host Only) */}
            {isHost && (
              <Button
                onClick={onStartSession}
                className="w-full bg-[#7B2CBF] hover:bg-[#7B2CBF]/90 text-white py-6 text-lg rounded-xl neon-glow group"
              >
                <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                Start Watch Session
              </Button>
            )}
          </div>

          {/* Chat Panel */}
          <div className="glass-panel rounded-2xl p-6 flex flex-col h-[600px]">
            <div className="flex items-center gap-2 mb-4">
              <MessageCircle className="w-5 h-5 text-[#7B2CBF]" />
              <h3 className="font-semibold text-lg">Chat</h3>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto mb-4 scrollbar-thin">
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

            {/* Quick Emoji Reactions */}
            <div className="flex gap-2 mb-3">
              {quickEmojis.map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => handleQuickEmoji(emoji)}
                  className="w-8 h-8 rounded-lg glass-panel hover:bg-[#7B2CBF]/20 transition-colors flex items-center justify-center text-lg"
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
                className="bg-[#7B2CBF] hover:bg-[#7B2CBF]/90 rounded-xl"
              >
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
