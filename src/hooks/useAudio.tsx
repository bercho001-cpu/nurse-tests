'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { playCorrectChime, playIncorrectBuzz, playSuccessFanfare } from '@/utils/audioSynth';

interface AudioContextType {
  muted: boolean;
  toggleMute: () => void;
  playCorrect: () => void;
  playIncorrect: () => void;
  playSuccess: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [muted, setMuted] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Load user preference on mount (SSR safe)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedMute = localStorage.getItem('audio_muted');
      if (savedMute === 'true') {
        setMuted(true);
      }
      setLoaded(true);
    }
  }, []);

  const toggleMute = () => {
    setMuted((prev) => {
      const nextMute = !prev;
      if (typeof window !== 'undefined') {
        localStorage.setItem('audio_muted', String(nextMute));
      }
      return nextMute;
    });
  };

  const playCorrect = () => {
    if (!muted && loaded) {
      playCorrectChime();
    }
  };

  const playIncorrect = () => {
    if (!muted && loaded) {
      playIncorrectBuzz();
    }
  };

  const playSuccess = () => {
    if (!muted && loaded) {
      playSuccessFanfare();
    }
  };

  return (
    <AudioContext.Provider value={{ muted, toggleMute, playCorrect, playIncorrect, playSuccess }}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
}
