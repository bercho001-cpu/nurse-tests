/**
 * Web Audio API synthesizer for asset-free, low-latency, offline-friendly sound cues.
 * SSR-safe, checking for the existence of window and AudioContext.
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  return audioCtx;
}

/**
 * Play a pleasant, clinical high-pitched chime (C5 -> E5 -> G5 rapid major arpeggio)
 */
export function playCorrectChime(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  
  // Resume context if suspended (browser security policies)
  if (ctx.state === 'suspended') {
    ctx.resume();
  }

  const now = ctx.currentTime;
  const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
  
  notes.forEach((freq, index) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + index * 0.08);
    
    // Smooth fade out
    gain.gain.setValueAtTime(0.15, now + index * 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.08 + 0.3);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(now + index * 0.08);
    osc.stop(now + index * 0.08 + 0.3);
  });
}

/**
 * Play a soft, non-intrusive low-frequency buzzer sound (150Hz decaying)
 */
export function playIncorrectBuzz(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === 'suspended') {
    ctx.resume();
  }

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(150, now);
  // Add a slight frequency drop
  osc.frequency.linearRampToValueAtTime(110, now + 0.25);

  gain.gain.setValueAtTime(0.2, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.25);
}

/**
 * Play a triumphant clinical success fanfare (C4 -> G4 -> C5 rapid and bold)
 */
export function playSuccessFanfare(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === 'suspended') {
    ctx.resume();
  }

  const now = ctx.currentTime;
  const notes = [261.63, 392.00, 523.25, 659.25, 1046.50]; // C4, G4, C5, E5, C6
  const durations = [0.1, 0.1, 0.1, 0.15, 0.5];
  const relativeStarts = [0, 0.08, 0.16, 0.24, 0.35];

  notes.forEach((freq, index) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + relativeStarts[index]);

    gain.gain.setValueAtTime(0.12, now + relativeStarts[index]);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + relativeStarts[index] + durations[index]);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now + relativeStarts[index]);
    osc.stop(now + relativeStarts[index] + durations[index]);
  });
}
