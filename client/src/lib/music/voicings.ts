import type { ChordQuality, NoteName } from "./types";
import { getNoteIndex, getNoteByIndex } from "./theory";

// ============================================================
// Chord voicing generator
// Produces realistic multi-note voicings for different instruments
// ============================================================

// Intervals for each chord quality
const QUALITY_INTERVALS: Record<ChordQuality, number[]> = {
  major:      [0, 4, 7],
  minor:      [0, 3, 7],
  diminished: [0, 3, 6],
};

// ============================================================
// Generate a guitar-style open voicing (5-6 notes across ~2 octaves)
// ============================================================
export function getGuitarVoicing(root: NoteName, quality: ChordQuality, baseOctave: number = 3): string[] {
  const rootIdx = getNoteIndex(root);
  const intervals = QUALITY_INTERVALS[quality];
  const notes: string[] = [];

  // Bass note
  notes.push(`${root}${baseOctave}`);

  // Build chord across 2 octaves to simulate 6 guitar strings
  for (let oct = baseOctave; oct <= baseOctave + 1; oct++) {
    for (const interval of intervals) {
      const noteIdx = (rootIdx + interval) % 12;
      const noteName = getNoteByIndex(noteIdx);
      const actualOct = oct + Math.floor((rootIdx + interval) / 12);
      const noteStr = `${noteName}${actualOct}`;

      if (!notes.includes(noteStr)) {
        notes.push(noteStr);
      }
    }
  }

  // Limit to 6 notes (guitar has 6 strings) and sort by pitch
  return notes.slice(0, 6).sort(sortByPitch);
}

// ============================================================
// Generate a piano voicing (wider spread, 5 notes)
// ============================================================
export function getPianoVoicing(root: NoteName, quality: ChordQuality, baseOctave: number = 3): string[] {
  const rootIdx = getNoteIndex(root);
  const intervals = QUALITY_INTERVALS[quality];
  const notes: string[] = [];

  // Left hand: root + fifth in lower octave
  notes.push(`${root}${baseOctave}`);
  const fifthIdx = (rootIdx + intervals[2]) % 12;
  notes.push(`${getNoteByIndex(fifthIdx)}${baseOctave}`);

  // Right hand: full triad in higher octave
  for (const interval of intervals) {
    const noteIdx = (rootIdx + interval) % 12;
    const noteName = getNoteByIndex(noteIdx);
    const oct = baseOctave + 1 + Math.floor((rootIdx + interval) / 12);
    notes.push(`${noteName}${oct}`);
  }

  return notes.sort(sortByPitch);
}

// ============================================================
// Generate a ukulele voicing (4 notes, higher register)
// ============================================================
export function getUkuleleVoicing(root: NoteName, quality: ChordQuality, baseOctave: number = 4): string[] {
  const rootIdx = getNoteIndex(root);
  const intervals = QUALITY_INTERVALS[quality];
  const notes: string[] = [];

  // Ukulele: 4 strings, compact voicing in higher register
  for (const interval of intervals) {
    const noteIdx = (rootIdx + interval) % 12;
    const noteName = getNoteByIndex(noteIdx);
    notes.push(`${noteName}${baseOctave}`);
  }

  // Add root an octave up for fullness
  notes.push(`${root}${baseOctave + 1}`);

  return notes.slice(0, 4).sort(sortByPitch);
}

// ============================================================
// Universal voicing getter (used by theory.ts)
// ============================================================
export function getChordVoicing(
  root: NoteName,
  quality: ChordQuality,
  baseOctave: number = 3
): string[] {
  return getGuitarVoicing(root, quality, baseOctave);
}

// ============================================================
// Helper: sort notes by pitch (e.g. "C3" < "E3" < "G4")
// ============================================================
function sortByPitch(a: string, b: string): number {
  const parseNote = (n: string) => {
    const match = n.match(/^([A-G]#?)(\d+)$/);
    if (!match) return 0;
    const noteOrder = getNoteIndex(match[1] as NoteName);
    const octave = parseInt(match[2], 10);
    return octave * 12 + noteOrder;
  };
  return parseNote(a) - parseNote(b);
}
