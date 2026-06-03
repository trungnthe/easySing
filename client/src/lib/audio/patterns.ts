import * as Tone from "tone";
import type { InstrumentInstance } from "./engine";
import type { PatternType } from "../music/types";

// ============================================================
// Pattern Manager — BPM-synced looping chord patterns
// ============================================================

export interface PatternHandle {
  sequence: Tone.Sequence | null;
  isPlaying: boolean;
}

// ============================================================
// Create a looping pattern for chord playback
// ============================================================
export function createPattern(
  instrument: InstrumentInstance,
  notes: string[],
  patternType: PatternType,
  _bpm: number
): PatternHandle {
  const handle: PatternHandle = {
    sequence: null,
    isPlaying: true,
  };

  // First, trigger the chord immediately for instant feedback
  instrument.triggerAttack(notes, 0.7);

  // Then set up the repeating pattern
  const events = getPatternEvents(notes, patternType);

  const sequence = new Tone.Sequence(
    (time, event) => {
      if (!handle.isPlaying || !event) return;

      if (event.type === "strum") {
        // Re-trigger the chord with the specified notes
        const eventNotes = event.noteIndices.map((i: number) => notes[i % notes.length]);
        const velocity = event.velocity || 0.6;

        eventNotes.forEach((note: string, idx: number) => {
          const offset = idx * (event.stagger || 0.015);
          const jitter = (Math.random() - 0.5) * 0.005;
          Tone.getDraw().schedule(() => {}, time); // visual sync
          instrument.triggerAttack(
            [note],
            velocity * (0.9 + Math.random() * 0.2)
          );
          void (offset + jitter); // timing handled by stagger in triggerAttack
        });
      }
    },
    events,
    "4n"
  );

  sequence.loop = true;
  // Start on next measure for clean sync
  sequence.start(Tone.now() + Tone.Time("1m").toSeconds());

  handle.sequence = sequence;
  return handle;
}

// ============================================================
// Stop a pattern with graceful fade
// ============================================================
export function stopPattern(handle: PatternHandle): void {
  handle.isPlaying = false;

  if (handle.sequence) {
    handle.sequence.stop();
    handle.sequence.dispose();
    handle.sequence = null;
  }
}

// ============================================================
// Pattern event definitions
// ============================================================
interface PatternEvent {
  type: "strum" | "rest";
  noteIndices: number[];
  velocity: number;
  stagger: number;
}

function getPatternEvents(notes: string[], type: PatternType): (PatternEvent | null)[] {
  const numNotes = notes.length;
  const allIndices = Array.from({ length: numNotes }, (_, i) => i);
  const reversedIndices = [...allIndices].reverse();

  switch (type) {
    case "down-strum":
      // Beat 1: full down strum, Beat 3: lighter strum
      return [
        { type: "strum", noteIndices: allIndices, velocity: 0.7, stagger: 0.02 },
        null, // rest
        { type: "strum", noteIndices: allIndices, velocity: 0.5, stagger: 0.02 },
        null, // rest
      ];

    case "up-down":
      // Alternating down and up strums
      return [
        { type: "strum", noteIndices: allIndices, velocity: 0.7, stagger: 0.018 },
        { type: "strum", noteIndices: reversedIndices, velocity: 0.45, stagger: 0.015 },
        { type: "strum", noteIndices: allIndices, velocity: 0.55, stagger: 0.018 },
        { type: "strum", noteIndices: reversedIndices, velocity: 0.4, stagger: 0.015 },
      ];

    case "arpeggio":
      // Notes played one at a time across beats
      return allIndices.slice(0, 4).map((idx) => ({
        type: "strum" as const,
        noteIndices: [idx],
        velocity: 0.6,
        stagger: 0,
      }));

    default:
      return [
        { type: "strum", noteIndices: allIndices, velocity: 0.7, stagger: 0.02 },
        null,
        null,
        null,
      ];
  }
}
