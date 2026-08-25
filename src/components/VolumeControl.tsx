'use client';

import React from 'react';
import { useAudio } from '@/hooks/useAudio';
import { Volume2, VolumeX } from 'lucide-react';

export default function VolumeControl() {
  const { muted, toggleMute } = useAudio();

  return (
    <button
      onClick={toggleMute}
      data-testid="volume-toggle-button"
      data-muted={muted ? "true" : "false"}
      className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-clinical-600 hover:bg-clinical-700 text-white shadow-lg transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-clinical-400 focus:ring-offset-2 flex items-center justify-center"
      title={muted ? "Activar sonido" : "Silenciar sonido"}
      aria-label={muted ? "Activar sonido" : "Silenciar sonido"}
    >
      {muted ? (
        <VolumeX className="w-6 h-6 animate-pulse" />
      ) : (
        <Volume2 className="w-6 h-6" />
      )}
    </button>
  );
}
