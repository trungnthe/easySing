import { PROGRESSION_PRESETS, ROMAN_NUMERALS } from "../lib/music/constants";

export function ProgressionHints() {
  return (
    <div className="w-full overflow-x-auto hide-scrollbar">
      <div className="flex gap-3 min-w-max px-4 md:px-0 py-2">
        <div className="flex items-center text-[#8A8A9A] font-mono text-xs mr-2">
          HINTS:
        </div>
        
        {PROGRESSION_PRESETS.map((preset) => (
          <div
            key={preset.name}
            className="flex items-center gap-2 bg-[#141420] border border-[#2A2A35] rounded-full px-4 py-1.5"
          >
            <span className="text-sm">{preset.emoji}</span>
            <span className="font-display font-bold text-sm text-[#F0EDE8]">
              {preset.name}
            </span>
            <span className="text-[#2A2A35]">|</span>
            <span className="font-mono text-xs text-[#DAA144]">
              {preset.degrees.map(d => ROMAN_NUMERALS[d - 1]).join(" - ")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
