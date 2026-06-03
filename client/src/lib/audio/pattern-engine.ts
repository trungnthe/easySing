import * as Tone from "tone";
import { pianoEngine } from "./piano-engine";
import { getChordNotes, getBassNote } from "./chord-engine";

class PatternEngine {
  private sequence: Tone.Sequence | null = null;

  private activeTimeouts: number[] = [];

  setBpm(bpm: number) {
    Tone.getTransport().bpm.value = bpm;
  }

  playPattern(chord: string, pattern: string, bpm: number) {
    this.stop();
    
    if (Tone.getTransport().state !== "started") {
      Tone.getTransport().start();
    }
    
    this.setBpm(bpm);
    const bass = getBassNote(chord, 2);
    const triad = getChordNotes(chord, 3);
    const highTriad = getChordNotes(chord, 4);
    
    // Play an immediate chord hit for zero latency feel
    pianoEngine.playNotes([bass, ...triad], 90, 1.5);

    let events: any[] = [];
    
    if (pattern === "ballad") {
      // Beat 1: Bass, Beat 2: Chord, Beat 3: Bass, Beat 4: Chord
      events = [
        { time: "0:0:0", notes: [bass], vel: 95 },
        { time: "0:1:0", notes: triad, vel: 75, stagger: 0.02 },
        { time: "0:2:0", notes: [getBassNote(chord, 3)], vel: 85 }, // octave higher bass
        { time: "0:3:0", notes: triad, vel: 70, stagger: 0.03 }
      ];
    } 
    else if (pattern === "arpeggio") {
      // 8th notes arpeggiating the chord
      const arpNotes = [bass, triad[0], triad[1], triad[2], highTriad[0], triad[2], triad[1], triad[0]];
      events = arpNotes.map((note, i) => ({
        time: `0:0:${i * 2}`, // 8th notes in 4/4
        notes: [note],
        vel: 80 - (i % 2 === 0 ? 0 : 10) // slight accent on downbeats
      }));
    }
    else if (pattern === "simple") {
      // Block chords on every beat
      events = [0, 1, 2, 3].map(beat => ({
        time: `0:${beat}:0`,
        notes: [bass, ...triad],
        vel: beat === 0 ? 95 : 75,
        stagger: 0.015
      }));
    }

    this.sequence = new Tone.Sequence(
      (time, event: any) => {
        if (!event) return;
        event.notes.forEach((note: string, idx: number) => {
          const delay = event.stagger ? idx * event.stagger : 0;
          pianoEngine.playNotes([note], event.vel, 1.0, time + delay);
        });
      },
      events,
      "1m" // loop every measure
    );
    
    // Start on the next measure
    this.sequence.start(Tone.now() + Tone.Time("1m").toSeconds());
  }

  stop() {
    if (this.sequence) {
      this.sequence.stop();
      this.sequence.dispose();
      this.sequence = null;
    }
    this.activeTimeouts.forEach(clearTimeout);
    this.activeTimeouts = [];
  }
}

export const patternEngine = new PatternEngine();
