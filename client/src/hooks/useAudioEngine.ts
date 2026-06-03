import { useState, useEffect } from "react";
import { audioEngine } from "../lib/audio/engine";
import type { InstrumentType, PatternType } from "../lib/music/types";

export function useAudioEngine() {
  const [isReady, setIsReady] = useState(false);
  const [instrument, setInstrument] = useState<InstrumentType>("acoustic-guitar");
  const [bpm, setBpm] = useState(100);

  const initAudio = async () => {
    await audioEngine.initialize();
    setIsReady(true);
    setInstrument(audioEngine.getInstrumentType());
    setBpm(audioEngine.getBPM());
  };

  const handleSetInstrument = (type: InstrumentType) => {
    audioEngine.setInstrument(type);
    setInstrument(type);
  };

  const handleSetBpm = (newBpm: number) => {
    audioEngine.setBPM(newBpm);
    setBpm(newBpm);
  };

  const playChord = (notes: string[], pattern: PatternType = "down-strum") => {
    audioEngine.playChord(notes, pattern);
  };

  const stopChord = () => {
    audioEngine.stopChord();
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      audioEngine.dispose();
    };
  }, []);

  return {
    isReady,
    initAudio,
    instrument,
    setInstrument: handleSetInstrument,
    bpm,
    setBpm: handleSetBpm,
    playChord,
    stopChord,
  };
}
