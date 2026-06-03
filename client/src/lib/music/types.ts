// ============================================================
// Music Theory Types
// ============================================================

export type NoteName =
  | "C" | "C#" | "D" | "D#" | "E" | "F"
  | "F#" | "G" | "G#" | "A" | "A#" | "B";

export type ChordQuality = "major" | "minor" | "diminished";

export interface ChordInfo {
  degree: number;         // 1-7
  roman: string;          // "I", "ii", "iii", etc.
  name: string;           // "C", "Dm", "Em", etc.
  quality: ChordQuality;
  root: NoteName;
  notes: string[];        // ["C4", "E4", "G4"]
}

export interface VocalRange {
  id: string;
  label: string;
  rootKey: NoteName;
  octaveOffset: number;   // relative to base octave (3)
}

export type InstrumentType = "acoustic-guitar" | "piano" | "lofi-piano" | "ukulele";

export type PatternType = "down-strum" | "up-down" | "arpeggio";

export interface KeyMapping {
  key: string;            // keyboard key
  degree: number;         // 1-7
  roman: string;          // display label
}

export interface ProgressionPreset {
  name: string;
  emoji: string;
  degrees: number[];
}
