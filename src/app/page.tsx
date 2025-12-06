"use client";

import { useState } from "react";
import LandingPage from "@/components/landing-page";
import PlaybackSourceSelection from "@/components/playback-source-selection";
import LocalFileUpload from "@/components/local-file-upload";
import StreamingServiceSelection from "@/components/streaming-service-selection";
import CircleCreationForm, { CircleData } from "@/components/circle-creation-form";
import WaitingRoom from "@/components/waiting-room";
import LocalWatchRoom from "@/components/local-watch-room";
import StreamingWatchRoom from "@/components/streaming-watch-room";
import PublicCirclesLobby from "@/components/public-circles-lobby";
import UserProfile from "@/components/user-profile";

type Screen =
  | "landing"
  | "playback-selection"
  | "local-upload"
  | "streaming-selection"
  | "circle-creation"
  | "waiting-room"
  | "local-watch"
  | "streaming-watch"
  | "public-lobby"
  | "profile";

export default function Page() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("landing");
  const [screenHistory, setScreenHistory] = useState<Screen[]>(["landing"]);
  const [playbackMode, setPlaybackMode] = useState<"local" | "streaming" | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [serviceName, setServiceName] = useState<string>("");
  const [circleData, setCircleData] = useState<CircleData | null>(null);

  const navigateToScreen = (screen: Screen) => {
    setScreenHistory((prev) => [...prev, screen]);
    setCurrentScreen(screen);
  };

  const navigateBack = () => {
    if (screenHistory.length > 1) {
      const newHistory = [...screenHistory];
      newHistory.pop();
      const previousScreen = newHistory[newHistory.length - 1];
      setScreenHistory(newHistory);
      setCurrentScreen(previousScreen);
    }
  };

  const handleCreateCircle = () => {
    navigateToScreen("playback-selection");
  };

  const handleBrowseCircles = () => {
    navigateToScreen("public-lobby");
  };

  const handleViewProfile = () => {
    navigateToScreen("profile");
  };

  const handleSelectLocal = () => {
    setPlaybackMode("local");
    navigateToScreen("local-upload");
  };

  const handleSelectStreaming = () => {
    setPlaybackMode("streaming");
    navigateToScreen("streaming-selection");
  };

  const handleFileUploaded = (name: string) => {
    setFileName(name);
    navigateToScreen("circle-creation");
  };

  const handleServiceSelected = (service: string) => {
    const serviceNames: { [key: string]: string } = {
      netflix: "Netflix",
      prime: "Prime Video",
      disney: "Disney+",
      hulu: "Hulu",
      hbo: "HBO Max",
      apple: "Apple TV+",
    };
    setServiceName(serviceNames[service] || service);
    navigateToScreen("circle-creation");
  };

  const handleCircleCreated = (data: CircleData) => {
    setCircleData(data);
    navigateToScreen("waiting-room");
  };

  const handleStartSession = () => {
    if (playbackMode === "local") {
      navigateToScreen("local-watch");
    } else {
      navigateToScreen("streaming-watch");
    }
  };

  const handleJoinCircle = (circleId: string) => {
    // Simulate joining a circle - go to waiting room
    setPlaybackMode("local"); // Mock data
    setCircleData({
      name: "Dune: Part Two Watch Party",
      description: "",
      isPublic: true,
      maxParticipants: 20,
      schedule: false,
      mode: "local",
    });
    navigateToScreen("waiting-room");
  };

  const handleBackToLanding = () => {
    setCurrentScreen("landing");
    setScreenHistory(["landing"]);
    setPlaybackMode(null);
    setFileName("");
    setServiceName("");
    setCircleData(null);
  };

  return (
    <div className="min-h-screen">
      {currentScreen === "landing" && (
        <LandingPage
          onCreateCircle={handleCreateCircle}
          onBrowseCircles={handleBrowseCircles}
          onViewProfile={handleViewProfile}
        />
      )}

      {currentScreen === "playback-selection" && (
        <PlaybackSourceSelection
          onSelectLocal={handleSelectLocal}
          onSelectStreaming={handleSelectStreaming}
          onBack={navigateBack}
        />
      )}

      {currentScreen === "local-upload" && (
        <LocalFileUpload
          onFileUploaded={handleFileUploaded}
          onBack={navigateBack}
        />
      )}

      {currentScreen === "streaming-selection" && (
        <StreamingServiceSelection
          onServiceSelected={handleServiceSelected}
          onBack={navigateBack}
        />
      )}

      {currentScreen === "circle-creation" && playbackMode && (
        <CircleCreationForm
          mode={playbackMode}
          fileName={fileName}
          serviceName={serviceName}
          onBack={navigateBack}
          onCreate={handleCircleCreated}
        />
      )}

      {currentScreen === "waiting-room" && circleData && (
        <WaitingRoom
          circleName={circleData.name}
          isHost={true}
          onStartSession={handleStartSession}
        />
      )}

      {currentScreen === "local-watch" && (
        <LocalWatchRoom fileName={fileName || "Movie.mp4"} isHost={true} onBack={navigateBack} />
      )}

      {currentScreen === "streaming-watch" && (
        <StreamingWatchRoom serviceName={serviceName || "Netflix"} isHost={true} onBack={navigateBack} />
      )}

      {currentScreen === "public-lobby" && (
        <PublicCirclesLobby
          onBack={navigateBack}
          onJoinCircle={handleJoinCircle}
        />
      )}

      {currentScreen === "profile" && (
        <UserProfile onBack={navigateBack} />
      )}
    </div>
  );
}
