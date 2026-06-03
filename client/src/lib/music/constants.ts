import type { KeyMapping, NoteName, ProgressionPreset, VocalRange } from "./types";

// ============================================================
// Chromatic notes in order
// ============================================================
export const CHROMATIC_NOTES: NoteName[] = [
  "C", "C#", "D", "D#", "E", "F",
  "F#", "G", "G#", "A", "A#", "B",
];

// ============================================================
// Major scale intervals (semitones from root)
// ============================================================
export const MAJOR_SCALE_INTERVALS = [0, 2, 4, 5, 7, 9, 11];

// ============================================================
// Chord quality for each scale degree (major scale)
// I=major, ii=minor, iii=minor, IV=major, V=major, vi=minor, vii°=dim
// ============================================================
export const SCALE_DEGREE_QUALITIES: Array<"major" | "minor" | "diminished"> = [
  "major", "minor", "minor", "major", "major", "minor", "diminished",
];

// ============================================================
// Roman numeral labels
// ============================================================
export const ROMAN_NUMERALS = ["I", "ii", "iii", "IV", "V", "vi", "vii°"];

// ============================================================
// Keyboard → scale degree mapping
// ============================================================
export const KEY_MAPPINGS: KeyMapping[] = [
  { key: "a", degree: 1, roman: "I" },
  { key: "s", degree: 2, roman: "ii" },
  { key: "d", degree: 3, roman: "iii" },
  { key: "f", degree: 4, roman: "IV" },
  { key: "g", degree: 5, roman: "V" },
  { key: "h", degree: 6, roman: "vi" },
  { key: "j", degree: 7, roman: "vii°" },
];

// ============================================================
// Vocal range presets
// ============================================================
export const VOCAL_RANGES: VocalRange[] = [
  { id: "male-low",    label: "Male Low",    rootKey: "C",  octaveOffset: 0 },
  { id: "male-high",   label: "Male High",   rootKey: "E",  octaveOffset: 0 },
  { id: "female-low",  label: "Female Low",  rootKey: "G",  octaveOffset: 0 },
  { id: "female-high", label: "Female High", rootKey: "B",  octaveOffset: 0 },
];

// ============================================================
// Popular chord progression presets
// ============================================================
export const PROGRESSION_PRESETS: ProgressionPreset[] = [
  { name: "Pop",       emoji: "🎵", degrees: [1, 5, 6, 4] },
  { name: "Rock",      emoji: "🎸", degrees: [1, 4, 5, 5] },
  { name: "Sad",       emoji: "🥺", degrees: [6, 4, 1, 5] },
  { name: "Jazz",      emoji: "🎷", degrees: [2, 5, 1, 1] },
  { name: "Classic",   emoji: "🎶", degrees: [1, 6, 4, 5] },
  { name: "Ballad",    emoji: "💜", degrees: [1, 5, 6, 3, 4, 1, 4, 5] },
];

// ============================================================
// BPM presets
// ============================================================
export const BPM_PRESETS = [60, 80, 100, 120] as const;
export const DEFAULT_BPM = 100;

// ============================================================
// Instrument labels
// ============================================================
export const INSTRUMENT_OPTIONS: Array<{ id: string; label: string; emoji: string }> = [
  { id: "acoustic-guitar", label: "Guitar",  emoji: "🎸" },
  { id: "piano",           label: "Piano",   emoji: "🎹" },
  { id: "lofi-piano",      label: "Lo-Fi",   emoji: "🌙" },
  { id: "ukulele",         label: "Ukulele", emoji: "🪕" },
];
