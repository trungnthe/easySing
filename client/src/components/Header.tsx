import { Music } from "lucide-react";

export function Header() {
  return (
    <header className="flex items-center justify-between p-4 md:p-6 border-b border-[#2A2A35]/50 bg-[#0A0A0F]/80 backdrop-blur-md sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-[#DD614C]/10 rounded-md border border-[#DD614C]/30">
          <Music size={24} className="text-[#DD614C]" />
        </div>
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#F0EDE8] leading-none">
            GHOST GUITAR
          </h1>
          <p className="font-mono text-xs text-[#8A8A9A] mt-1 hidden md:block">
            VIRTUAL ACCOMPANIMENT KEYBOARD
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        {/* Future expansion: Login/Profile buttons */}
      </div>
    </header>
  );
}
