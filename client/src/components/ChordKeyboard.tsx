import { ChordButton } from "./ChordButton";
import { KEY_MAPPINGS } from "../lib/music/constants";
import type { ChordInfo } from "../lib/music/types";

interface ChordKeyboardProps {
  chords: ChordInfo[];
  activeDegree: number | null;
  onChordStart: (degree: number) => void;
  onChordStop: (degree: number) => void;
}

export function ChordKeyboard({
  chords,
  activeDegree,
  onChordStart,
  onChordStop,
}: ChordKeyboardProps) {
  // Sort chords by degree 1 to 7
  const sortedChords = [...chords].sort((a, b) => a.degree - b.degree);

  return (
    <div className="w-full overflow-x-auto pb-4 hide-scrollbar">
      <div className="flex justify-start md:justify-center gap-2 md:gap-4 min-w-max px-4 md:px-0">
        {sortedChords.map((chord) => {
          const mapping = KEY_MAPPINGS.find((m) => m.degree === chord.degree);
          if (!mapping) return null;

          return (
            <div key={chord.degree} className="w-[80px] md:w-[110px]">
              <ChordButton
                shortcut={mapping.key}
                roman={chord.roman}
                chordName={chord.name}
                isActive={activeDegree === chord.degree}
                onPressStart={() => onChordStart(chord.degree)}
                onPressEnd={() => onChordStop(chord.degree)}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
