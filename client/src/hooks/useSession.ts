import { useState, useEffect } from "react";
import * as api from "../lib/api";
import type { InstrumentType, NoteName } from "../lib/music/types";

export interface SessionState {
  id: string | null;
  instrument: InstrumentType;
  bpm: number;
  vocalRange: string;
  rootKey: NoteName;
  isLoading: boolean;
}

export function useSession() {
  const [session, setSession] = useState<SessionState>({
    id: null,
    instrument: "acoustic-guitar",
    bpm: 100,
    vocalRange: "male-low",
    rootKey: "C",
    isLoading: true,
  });

  useEffect(() => {
    const initializeSession = async () => {
      try {
        const storedId = localStorage.getItem("ghost_guitar_session_id");
        if (storedId) {
          const data = await api.getSession(storedId);
          if (data && data.preferences) {
             setSession({
               id: storedId,
               instrument: data.preferences.instrument as InstrumentType,
               bpm: data.preferences.bpm,
               vocalRange: data.preferences.vocalRange,
               rootKey: data.preferences.rootKey as NoteName,
               isLoading: false,
             });
             return;
          }
        }
        
        // Create new
        const newSession = await api.createSession();
        localStorage.setItem("ghost_guitar_session_id", newSession.id);
        setSession({
          id: newSession.id,
          instrument: "acoustic-guitar",
          bpm: 100,
          vocalRange: "male-low",
          rootKey: "C",
          isLoading: false,
        });
      } catch (e) {
        console.error("Session init failed:", e);
        setSession(s => ({ ...s, isLoading: false }));
      }
    };

    initializeSession();
  }, []);

  const updatePreference = async (key: keyof SessionState, value: any) => {
    setSession(prev => ({ ...prev, [key]: value }));
    if (session.id) {
      try {
        await api.updatePreferences(session.id, { [key]: value });
      } catch (e) {
        console.error("Failed to update preference:", e);
      }
    }
  };

  return { session, updatePreference };
}
