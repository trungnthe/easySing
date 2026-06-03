import { BPM_PRESETS } from "../lib/music/constants";
import { cn } from "../lib/utils";

interface BPMControlProps {
  bpm: number;
  onChange: (bpm: number) => void;
}

export function BPMControl({ bpm, onChange }: BPMControlProps) {
  return (
    <div className="flex flex-col gap-2 p-4 bg-[#141420] rounded-xl border border-[#2A2A35]">
      <div className="flex justify-between items-center mb-2">
        <label className="font-mono text-xs text-[#8A8A9A]">TEMPO (BPM)</label>
        <div className="font-mono text-xl text-[#F0EDE8] font-bold">
          {bpm}
        </div>
      </div>
      
      <input
        type="range"
        min="60"
        max="160"
        step="1"
        value={bpm}
        onChange={(e) => onChange(parseInt(e.target.value, 10))}
        className="w-full accent-[#DD614C] h-2 bg-[#0A0A0F] rounded-lg appearance-none cursor-pointer"
      />
      
      <div className="flex justify-between mt-2 gap-1">
        {BPM_PRESETS.map((preset) => (
          <button
            key={preset}
            onClick={() => onChange(preset)}
            className={cn(
              "flex-1 py-1 text-xs font-mono rounded border transition-colors",
              bpm === preset
                ? "bg-[#DD614C]/20 border-[#DD614C] text-[#DD614C]"
                : "bg-[#0A0A0F] border-transparent text-[#8A8A9A] hover:border-[#2A2A35]"
            )}
          >
            {preset}
          </button>
        ))}
      </div>
    </div>
  );
}
