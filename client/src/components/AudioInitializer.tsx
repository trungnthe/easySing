import { useState } from "react";
import { Music, Play } from "lucide-react";
import { cn } from "../lib/utils";

interface AudioInitializerProps {
  onInit: () => Promise<void>;
}

export function AudioInitializer({ onInit }: AudioInitializerProps) {
  const [isInitializing, setIsInitializing] = useState(false);

  const handleStart = async () => {
    setIsInitializing(true);
    await onInit();
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0A0A0F] text-[#F0EDE8]">
      <div className="relative mb-12 animate-bounce">
        <Music size={80} className="text-[#DD614C] drop-shadow-[0_0_15px_rgba(221,97,76,0.8)]" />
        <div className="absolute inset-0 blur-2xl bg-[#DD614C]/30 rounded-full animate-pulse" />
      </div>
      
      <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-4 text-center px-4">
        GHOST GUITAR
      </h1>
      
      <p className="text-[#8A8A9A] mb-12 text-lg text-center max-w-md px-4 font-mono">
        Play beautiful accompaniment instantly. No music theory required.
      </p>
      
      <button
        onClick={handleStart}
        disabled={isInitializing}
        className={cn(
          "group relative flex items-center gap-3 px-8 py-4 rounded-lg font-display text-xl font-bold transition-all",
          "bg-[#141420] border-2 border-[#DD614C] text-[#DD614C]",
          "hover:bg-[#DD614C] hover:text-[#0A0A0F] hover:shadow-[0_0_30px_rgba(221,97,76,0.5)]",
          "active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        )}
      >
        <Play size={24} className={cn("transition-transform group-hover:scale-110", isInitializing && "animate-spin")} />
        {isInitializing ? "INITIALIZING..." : "TAP TO START"}
      </button>
    </div>
  );
}
