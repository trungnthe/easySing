import { useMemo } from "react";
import { usePianoStore } from "../store/usePianoStore";
import { transposeChord } from "../lib/audio/transpose-engine";
import { cn } from "../lib/utils";

// Shortcuts to assign to the first 7 unique chords
const SHORTCUT_KEYS = [
  { key: 'a', displayKey: 'A' },
  { key: 's', displayKey: 'S' },
  { key: 'd', displayKey: 'D' },
  { key: 'f', displayKey: 'F' },
  { key: 'j', displayKey: 'J' },
  { key: 'k', displayKey: 'K' },
  { key: 'l', displayKey: 'L' },
];

const DEFAULT_CHORDS = ['C', 'G', 'Am', 'F', 'Dm', 'Em', 'E7'];

export function ChordPads() {
  const activeChord = usePianoStore(state => state.activeChord);
  const transpose = usePianoStore(state => state.transpose);
  const playChord = usePianoStore(state => state.playChord);
  const lyricsChords = usePianoStore(state => state.lyricsChords);

  // Extract unique chords in the order they appear in the song
  const uniqueChords = useMemo(() => {
    if (!lyricsChords || lyricsChords.length === 0) {
      return DEFAULT_CHORDS;
    }
    const seen = new Set<string>();
    const unique: string[] = [];
    for (const c of lyricsChords) {
      const clean = c.trim();
      if (clean && !seen.has(clean)) {
        seen.add(clean);
        unique.push(clean);
      }
    }
    return unique.length > 0 ? unique : DEFAULT_CHORDS;
  }, [lyricsChords]);

  return (
    <div className="flex flex-wrap justify-center gap-4 p-6 bg-black/40 border-t border-white/10 backdrop-blur-lg overflow-x-auto">
      {uniqueChords.map((chord, index) => {
        const shortcut = index < SHORTCUT_KEYS.length ? SHORTCUT_KEYS[index] : null;
        const transposedChord = transposeChord(chord, transpose);
        const isActive = activeChord === chord;

        return (
          <button
            key={chord + '-' + index}
            onPointerDown={(e) => {
              if (e.pointerType === "touch") e.preventDefault();
              playChord(chord);
            }}
            className={cn(
              "relative flex flex-col items-center justify-center w-20 h-24 md:w-24 md:h-32 rounded-2xl border-2 transition-all duration-75 select-none touch-manipulation cursor-pointer",
              "bg-white/5 border-white/10 text-gray-300",
              "hover:bg-white/10 hover:border-indigo-400/50",
              isActive && "bg-indigo-500/20 border-indigo-400 text-white scale-95 shadow-[0_0_20px_rgba(99,102,241,0.6)]"
            )}
          >
            {shortcut && (
              <span className={cn(
                "absolute top-2 left-3 font-mono text-xs opacity-50",
                isActive && "text-indigo-300 opacity-100"
              )}>
                {shortcut.displayKey}
              </span>
            )}
            <span className="font-bold text-2xl md:text-3xl">
              {transposedChord}
            </span>
          </button>
        );
      })}
    </div>
  );
}
