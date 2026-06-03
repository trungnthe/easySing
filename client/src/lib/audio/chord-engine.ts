import { Chord, Note } from "@tonaljs/tonal";

/**
 * Get the notes of a chord at a given octave using Tonal.
 * Supports any chord symbol Tonal understands: C, Am, Dm7, Gmaj7, F#dim, Bbsus4, etc.
 */
export function getChordNotes(chordSymbol: string, baseOctave = 3): string[] {
  const chord = Chord.get(chordSymbol);
  if (!chord.tonic || chord.notes.length === 0) {
    // Fallback: try as a major triad on the root
    return [`${chordSymbol}${baseOctave}`];
  }

  return chord.notes.map((noteName) => {
    const midi = Note.midi(`${noteName}${baseOctave}`);
    // If the note wraps below the tonic, bump it up an octave
    const tonicMidi = Note.midi(`${chord.tonic}${baseOctave}`) ?? 0;
    if (midi !== null && midi < tonicMidi) {
      return `${noteName}${baseOctave + 1}`;
    }
    return `${noteName}${baseOctave}`;
  });
}

/**
 * Get the bass note (root) of a chord at a given octave using Tonal.
 */
export function getBassNote(chordSymbol: string, baseOctave = 2): string {
  const chord = Chord.get(chordSymbol);
  if (!chord.tonic) {
    return `C${baseOctave}`;
  }
  return `${chord.tonic}${baseOctave}`;
}
