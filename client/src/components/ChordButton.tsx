import { cn } from "../lib/utils";

interface ChordButtonProps {
  shortcut: string;
  roman: string;
  chordName: string;
  isActive: boolean;
  onPressStart: () => void;
  onPressEnd: () => void;
}

export function ChordButton({
  shortcut,
  roman,
  chordName,
  isActive,
  onPressStart,
  onPressEnd,
}: ChordButtonProps) {
  return (
    <button
      onPointerDown={(e) => {
        // Prevent default touch behavior to avoid delay
        if (e.pointerType === "touch") e.preventDefault();
        onPressStart();
      }}
      onPointerUp={onPressEnd}
      onPointerLeave={onPressEnd}
      onPointerCancel={onPressEnd}
      onContextMenu={(e) => e.preventDefault()}
      className={cn(
        "relative flex flex-col items-center justify-between w-full min-w-[70px] h-[120px] md:h-[160px] p-3 rounded-lg border-2 transition-all duration-75 select-none touch-manipulation",
        // Default state (Neo-Brutalist dark card)
        "bg-[#141420] border-[#2A2A35] text-[#F0EDE8]",
        // Hover state
        "md:hover:bg-[#1A1A28] md:hover:border-[#DAA144]/50",
        // Active state (Neon Glow)
        isActive && "bg-[#DD614C]/10 border-[#DD614C] scale-95 shadow-[0_0_20px_rgba(221,97,76,0.6),inset_0_0_15px_rgba(221,97,76,0.2)] md:hover:bg-[#DD614C]/20",
        // Specific glow for diminished chord
        isActive && roman.includes("°") && "bg-[#DAA144]/10 border-[#DAA144] shadow-[0_0_20px_rgba(218,161,68,0.6)]"
      )}
    >
      <div className={cn(
        "font-mono text-xs px-2 py-1 rounded bg-[#0A0A0F] border border-[#2A2A35] transition-colors",
        isActive && "border-[#DD614C]/50 text-[#DD614C]",
        isActive && roman.includes("°") && "border-[#DAA144]/50 text-[#DAA144]"
      )}>
        {shortcut.toUpperCase()}
      </div>
      
      <div className={cn(
        "font-display text-3xl md:text-5xl font-bold tracking-tighter transition-transform",
        isActive && "scale-110"
      )}>
        {roman}
      </div>
      
      <div className={cn(
        "font-mono text-sm md:text-base transition-colors",
        isActive ? "text-[#F0EDE8]" : "text-[#8A8A9A]"
      )}>
        {chordName}
      </div>
    </button>
  );
}
