'use client';

import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Award, Frown, CheckCircle, RefreshCcw } from 'lucide-react';

interface ScoreSummaryProps {
  score: number;
  total: number;
  onReset: () => void;
  playSuccessSound: () => void;
}

export default function ScoreSummary({ score, total, onReset, playSuccessSound }: ScoreSummaryProps) {
  const percentage = Math.round((score / total) * 100);
  const passed = percentage >= 60;

  useEffect(() => {
    if (passed) {
      playSuccessSound();
      // Trigger confetti fanfare
      const duration = 2.5 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [passed, playSuccessSound]);

  return (
    <div className="mx-auto max-w-lg bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-md my-8">
      <div className="flex justify-center mb-6">
        {passed ? (
          <div className="p-4 rounded-full bg-green-50 text-green-600 animate-bounce">
            <Award className="w-16 h-16" />
          </div>
        ) : (
          <div className="p-4 rounded-full bg-red-50 text-red-500">
            <Frown className="w-16 h-16" />
          </div>
        )}
      </div>

      <h2 className="text-2xl font-black text-slate-800 mb-2">Resultado Final</h2>
      <p className="text-sm text-slate-400 font-medium mb-6">Cuidados del Adulto y del Anciano</p>

      {/* Numerical score bubble */}
      <div className="mb-6 inline-block bg-slate-50 border border-slate-100 rounded-2xl px-8 py-5">
        <span 
          data-testid="score-metric"
          className={`text-5xl font-black block tracking-tight ${passed ? 'text-green-600' : 'text-red-500'}`}
        >
          {percentage}%
        </span>
        <span className="text-xs text-slate-500 font-bold mt-1 block">
          Aprobaste {score} de {total} respuestas
        </span>
      </div>

      <div className="mb-8">
        {passed ? (
          <div className="p-4 rounded-xl bg-green-50/50 border border-green-100 text-left flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-green-800 text-sm">¡Felicitaciones, examen aprobado!</h4>
              <p className="text-xs text-green-700/80 mt-0.5">Demuestras una sólida asimilación de los criterios de Sepsis, TBC, SNG y RCP avanzada.</p>
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-red-50/50 border border-red-100 text-left flex items-start gap-3">
            <Frown className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-red-800 text-sm">Examen reprobado</h4>
              <p className="text-xs text-red-700/80 mt-0.5">El puntaje mínimo para aprobar es de 60%. Te sugerimos repasar el resumen utilizando las flashcards.</p>
            </div>
          </div>
        )}
      </div>

      <button
        onClick={onReset}
        className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-md transition-all active:scale-95"
      >
        <RefreshCcw className="w-4 h-4" />
        <span>Reintentar Examen</span>
      </button>
    </div>
  );
}
