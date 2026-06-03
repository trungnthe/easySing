import { VOCAL_RANGES } from "../lib/music/constants";
import { cn } from "../lib/utils";
import type { NoteName } from "../lib/music/types";

interface ToneSelectorProps {
  activeRange: string;
  rootKey: NoteName;
  onChange: (rangeId: string, rootKey: NoteName) => void;
}

export function ToneSelector({ activeRange, rootKey, onChange }: ToneSelectorProps) {
  return (
    <div className="flex flex-col gap-2 p-4 bg-[#141420] rounded-xl border border-[#2A2A35]">
      <div className="flex justify-between items-center mb-2">
        <label className="font-mono text-xs text-[#8A8A9A]">VOCAL TONE</label>
        <div className="font-mono text-xs px-2 py-1 bg-[#0A0A0F] rounded text-[#F0EDE8] border border-[#2A2A35]">
          KEY: <span className="text-[#DAA144] font-bold">{rootKey}</span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-2">
        {VOCAL_RANGES.map((range) => {
          const isActive = activeRange === range.id;
          return (
            <button
              key={range.id}
              onClick={() => onChange(range.id, range.rootKey)}
              className={cn(
                "px-3 py-2 text-sm font-display font-bold rounded-lg border transition-all",
                isActive
                  ? "bg-[#2A2A35] border-[#DAA144] text-[#DAA144]"
                  : "bg-[#0A0A0F] border-transparent text-[#8A8A9A] hover:border-[#2A2A35] hover:text-[#F0EDE8]"
              )}
            >
              {range.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
