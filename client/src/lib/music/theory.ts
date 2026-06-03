import type { ChordInfo, ChordQuality, NoteName } from "./types";
import {
  CHROMATIC_NOTES,
  MAJOR_SCALE_INTERVALS,
  SCALE_DEGREE_QUALITIES,
  ROMAN_NUMERALS,
} from "./constants";
import { getChordVoicing } from "./voicings";

// ============================================================
// Get the index of a note in the chromatic scale
// ============================================================
export function getNoteIndex(note: NoteName): number {
  return CHROMATIC_NOTES.indexOf(note);
}

// ============================================================
// Get a note by its chromatic index (wraps around)
// ============================================================
export function getNoteByIndex(index: number): NoteName {
  return CHROMATIC_NOTES[((index % 12) + 12) % 12];
}

// ============================================================
// Get the chord suffix based on quality
// ============================================================
function getChordSuffix(quality: ChordQuality): string {
  switch (quality) {
    case "major": return "";
    case "minor": return "m";
    case "diminished": return "°";
  }
}

// ============================================================
// Build the 7 diatonic chords for a given root key
// ============================================================
export function getScaleChords(rootKey: NoteName, octave: number = 3): ChordInfo[] {
  const rootIndex = getNoteIndex(rootKey);

  return MAJOR_SCALE_INTERVALS.map((interval, i) => {
    const chordRootIndex = (rootIndex + interval) % 12;
    const chordRoot = getNoteByIndex(chordRootIndex);
    const quality = SCALE_DEGREE_QUALITIES[i];
    const suffix = getChordSuffix(quality);
    const name = `${chordRoot}${suffix}`;

    return {
      degree: i + 1,
      roman: ROMAN_NUMERALS[i],
      name,
      quality,
      root: chordRoot,
      notes: getChordVoicing(chordRoot, quality, octave),
    };
  });
}

// ============================================================
// Transpose a note by semitones
// ============================================================
export function transposeNote(note: string, semitones: number): string {
  const match = note.match(/^([A-G]#?)(\d+)$/);
  if (!match) return note;

  const [, noteName, octaveStr] = match;
  const noteIndex = getNoteIndex(noteName as NoteName);
  const octave = parseInt(octaveStr, 10);

  const newIndex = noteIndex + semitones;
  const newOctave = octave + Math.floor(newIndex / 12);
  const newNote = getNoteByIndex(newIndex);

  return `${newNote}${newOctave}`;
}

// ============================================================
// Get notes of a basic triad from root + quality
// ============================================================
export function getTriadIntervals(quality: ChordQuality): number[] {
  switch (quality) {
    case "major":      return [0, 4, 7];
    case "minor":      return [0, 3, 7];
    case "diminished": return [0, 3, 6];
  }
}
