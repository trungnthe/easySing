import { Chord, Note, Interval } from "@tonaljs/tonal";

/**
 * Transpose a chord symbol by a number of semitones using Tonal.
 * E.g. transposeChord("C", 2) => "D", transposeChord("Am", -3) => "F#m"
 */
export function transposeChord(chordSymbol: string, semitones: number): string {
  if (semitones === 0) return chordSymbol;

  const chord = Chord.get(chordSymbol);
  if (!chord.tonic) return chordSymbol; // unrecognised, return as-is

  const interval = Interval.fromSemitones(semitones);
  const newTonic = Note.transpose(chord.tonic, interval);

  // Rebuild chord symbol: new tonic + original quality suffix
  // chord.type gives us "minor", "major", etc. but we want the shorthand
  // The symbol without the tonic is the quality part
  const quality = chord.symbol.slice(chord.tonic.length);
  return `${newTonic}${quality}`;
}
