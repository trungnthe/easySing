import { useEffect, useState, useCallback } from "react";
import { KEY_MAPPINGS } from "../lib/music/constants";

export function useKeyboard(
  onPlayChord: (degree: number) => void,
  onStopChord: () => void
) {
  const [activeDegree, setActiveDegree] = useState<number | null>(null);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.repeat) return; // Ignore key repeat while held
      // Ignore if typing in input/textarea
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      const key = e.key.toLowerCase();
      const mapping = KEY_MAPPINGS.find((m) => m.key === key);

      if (mapping && activeDegree !== mapping.degree) {
        setActiveDegree(mapping.degree);
        onPlayChord(mapping.degree);
      }
    },
    [activeDegree, onPlayChord]
  );

  const handleKeyUp = useCallback(
    (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const mapping = KEY_MAPPINGS.find((m) => m.key === key);

      if (mapping && mapping.degree === activeDegree) {
        setActiveDegree(null);
        onStopChord();
      }
    },
    [activeDegree, onStopChord]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);

  // Expose methods for touch/mouse interaction on buttons
  const triggerChordStart = (degree: number) => {
    if (activeDegree !== degree) {
      setActiveDegree(degree);
      onPlayChord(degree);
    }
  };

  const triggerChordStop = (degree: number) => {
    if (activeDegree === degree) {
      setActiveDegree(null);
      onStopChord();
    }
  };

  return { activeDegree, triggerChordStart, triggerChordStop };
}
