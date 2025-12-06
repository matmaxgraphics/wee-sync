"use client";

import { useState } from "react";
import { Upload, CheckCircle, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LocalFileUploadProps {
  onFileUploaded: (fileName: string) => void;
  onBack: () => void;
}

export default function LocalFileUpload({
  onFileUploaded,
  onBack,
}: LocalFileUploadProps) {
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileSelect = (file: File) => {
    // Simulate file validation and upload
    if (file.type.startsWith("video/")) {
      setUploadedFile(file.name);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileSelect(file);
  };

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

      <div className="relative z-10 max-w-3xl mx-auto w-full space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold">Upload Your Movie</h1>
          <p className="text-lg text-white/70">
            Select a video file from your device
          </p>
        </div>

        {!uploadedFile ? (
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`glass-panel rounded-3xl p-12 border-2 border-dashed transition-all duration-300 ${
              isDragging
                ? "border-[#7B2CBF] bg-[#7B2CBF]/10 neon-glow"
                : "border-white/20"
            }`}
          >
            <div className="flex flex-col items-center space-y-6">
              <div className="w-24 h-24 rounded-full bg-[#7B2CBF]/20 flex items-center justify-center">
                <Upload className="w-12 h-12 text-[#7B2CBF]" />
              </div>
              <div className="text-center space-y-2">
                <p className="text-xl font-semibold">
                  Drag and drop your video file here
                </p>
                <p className="text-white/60">or</p>
              </div>
              <label htmlFor="file-input">
                <Button
                  type="button"
                  className="bg-[#7B2CBF] hover:bg-[#7B2CBF]/90 text-white px-8 py-6 text-lg rounded-xl neon-glow cursor-pointer"
                  onClick={() => document.getElementById("file-input")?.click()}
                >
                  Browse Files
                </Button>
              </label>
              <input
                id="file-input"
                type="file"
                accept="video/*"
                onChange={handleFileInput}
                className="hidden"
              />
              <p className="text-sm text-white/50">
                Supported formats: MP4, MKV, AVI, MOV (Max 10GB)
              </p>
            </div>
          </div>
        ) : (
          <div className="glass-panel rounded-3xl p-8 space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-green-500/20 flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-white/60">File uploaded successfully</p>
                <p className="text-lg font-semibold truncate">{uploadedFile}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-white/60">Upload progress</span>
                <span className="text-[#7B2CBF]">100%</span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-[#7B2CBF] rounded-full w-full" />
              </div>
            </div>

            <div className="flex gap-4">
              <Button
                onClick={() => setUploadedFile(null)}
                variant="outline"
                className="flex-1 glass-panel border-white/20 hover:border-[#7B2CBF]/50 rounded-xl"
              >
                Upload Different File
              </Button>
              <Button
                onClick={() => onFileUploaded(uploadedFile)}
                className="flex-1 bg-[#7B2CBF] hover:bg-[#7B2CBF]/90 text-white rounded-xl neon-glow"
              >
                Continue
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
