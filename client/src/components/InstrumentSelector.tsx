import { INSTRUMENT_OPTIONS } from "../lib/music/constants";
import type { InstrumentType } from "../lib/music/types";
import { cn } from "../lib/utils";

interface InstrumentSelectorProps {
  activeInstrument: InstrumentType;
  onChange: (type: InstrumentType) => void;
}

export function InstrumentSelector({ activeInstrument, onChange }: InstrumentSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2 p-2 bg-[#141420] rounded-xl border border-[#2A2A35]">
      {INSTRUMENT_OPTIONS.map((inst) => {
        const isActive = activeInstrument === inst.id;
        
        return (
          <button
            key={inst.id}
            onClick={() => onChange(inst.id as InstrumentType)}
            className={cn(
              "flex-1 min-w-[100px] flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-display text-lg font-bold transition-all",
              isActive 
                ? "bg-[#DAA144] text-[#0A0A0F] shadow-[0_0_15px_rgba(218,161,68,0.4)] scale-[1.02]" 
                : "bg-transparent text-[#8A8A9A] hover:bg-[#2A2A35] hover:text-[#F0EDE8]"
            )}
          >
            <span className="text-xl">{inst.emoji}</span>
            <span>{inst.label}</span>
          </button>
        );
      })}
    </div>
  );
}
