import { useState } from "react";
import { ChevronUp, ChevronDown, FileText } from "lucide-react";
import { cn } from "../lib/utils";

export function LyricsPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [lyrics, setLyrics] = useState("");

  // Auto-scroll could be implemented here using a ref and setInterval synced to BPM

  return (
    <div 
      className={cn(
        "fixed bottom-0 left-0 right-0 md:relative md:w-full md:mt-6 transition-all duration-300 z-40",
        "bg-[#141420]/95 backdrop-blur-xl md:bg-[#141420] border-t md:border border-[#2A2A35] md:rounded-xl overflow-hidden shadow-[0_-10px_30px_rgba(0,0,0,0.5)] md:shadow-none",
        isOpen ? "h-[50vh] md:h-auto" : "h-[60px] md:h-auto"
      )}
    >
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 md:hidden border-b border-[#2A2A35]"
      >
        <div className="flex items-center gap-2 text-[#F0EDE8] font-display font-bold text-lg">
          <FileText size={20} className="text-[#DD614C]" />
          LYRICS
        </div>
        {isOpen ? <ChevronDown size={24} className="text-[#8A8A9A]" /> : <ChevronUp size={24} className="text-[#8A8A9A]" />}
      </button>

      <div className={cn(
        "p-4 h-[calc(100%-60px)] md:h-auto flex flex-col",
        !isOpen && "hidden md:flex"
      )}>
        <div className="hidden md:flex items-center gap-2 text-[#F0EDE8] font-display font-bold text-lg mb-4">
          <FileText size={20} className="text-[#DD614C]" />
          LYRICS
        </div>
        
        <textarea
          value={lyrics}
          onChange={(e) => setLyrics(e.target.value)}
          placeholder="Paste lyrics here... Use this space to follow along while playing."
          className="w-full flex-1 md:h-48 bg-[#0A0A0F] border border-[#2A2A35] rounded-lg p-4 font-mono text-[#F0EDE8] text-sm resize-none focus:outline-none focus:border-[#DD614C]/50 custom-scrollbar"
        />
      </div>
    </div>
  );
}
