'use client';

import React, { useState } from 'react';
import { ExamDatabase } from '@/types';
import { useAudio } from '@/hooks/useAudio';
import ScoreSummary from './ScoreSummary';
import { ArrowRight, HelpCircle, AlertCircle, Check, X } from 'lucide-react';

interface ExamSimulatorProps {
  database: ExamDatabase;
}

function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function ExamSimulator({ database }: ExamSimulatorProps) {
  const { playCorrect, playIncorrect, playSuccess } = useAudio();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const [activeQuestions] = useState(() => {
    return shuffleArray(database.questions).slice(0, 15);
  });

  const currentQuestion = activeQuestions[currentIndex];
  const totalQuestions = activeQuestions.length;

  const handleSelectAnswer = (optionChar: string) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(optionChar);

    if (optionChar === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1);
      playCorrect();
    } else {
      playIncorrect();
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
    } else {
      setShowResults(true);
    }
  };

  const handleReset = () => {
    window.location.reload();
  };

  if (showResults) {
    return (
      <ScoreSummary
        score={score}
        total={totalQuestions}
        onReset={handleReset}
        playSuccessSound={playSuccess}
      />
    );
  }

  const answered = selectedAnswer !== null;
  const progressPercent = Math.round((currentIndex / totalQuestions) * 100);

  return (
    <div className="w-full max-w-xl mx-auto px-3 py-4 sm:px-6 sm:py-8">
      <div className="mb-4 sm:mb-6 space-y-1.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider">
          <span className="truncate max-w-[260px] sm:max-w-none">{database.title} (Aleatorio)</span>
          <span>Pregunta {currentIndex + 1} de {totalQuestions}</span>
        </div>
        <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
          <div className="h-full bg-clinical-500 duration-500 transition-all rounded-full" style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 md:p-8 shadow-sm space-y-4 sm:space-y-6">
        <div className="flex items-start gap-2.5 sm:gap-3">
          <HelpCircle className="w-5 h-5 text-clinical-600 shrink-0 mt-0.5" />
          <h2 data-testid="question-text" className="text-sm sm:text-base font-extrabold text-slate-800 leading-snug">
            {currentQuestion.question}
          </h2>
        </div>

        <div className="space-y-2">
          {currentQuestion.options.map((option) => {
            const optionChar = option.trim().substring(0, 1).toUpperCase();
            const isSelected = selectedAnswer === optionChar;
            const isCorrectOption = currentQuestion.correctAnswer === optionChar;
            
            let btnClass = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700';
            let iconElement = null;

            if (answered) {
              if (isCorrectOption) {
                btnClass = 'border-green-500 bg-green-50/50 text-green-900 font-semibold ring-2 ring-green-500/10';
                iconElement = <Check className="w-4 h-4 text-green-600 shrink-0" />;
              } else if (isSelected) {
                btnClass = 'border-red-500 bg-red-50/50 text-red-900 ring-2 ring-red-500/10';
                iconElement = <X className="w-4 h-4 text-red-500 shrink-0" />;
              } else {
                btnClass = 'border-slate-100 bg-slate-50/30 text-slate-400 opacity-60';
              }
            }

            return (
              <button
                key={optionChar} onClick={() => handleSelectAnswer(optionChar)} disabled={answered} data-testid="option-button"
                className={`w-full p-3.5 rounded-lg border text-left text-xs sm:text-sm transition-all flex items-center justify-between gap-2 hover:scale-[1.005] active:scale-[0.99] ${btnClass}`}
              >
                <span className="leading-snug">{option}</span>
                {iconElement}
              </button>
            );
          })}
        </div>

        {answered && (
          <div data-testid="explanation-box" className="p-3.5 rounded-lg bg-clinical-50/40 border border-clinical-100 text-left flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-clinical-600 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <h4 className="font-extrabold text-clinical-800 text-[10px] sm:text-xs">Racional Clínico:</h4>
              <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">{currentQuestion.explanation}</p>
            </div>
          </div>
        )}

        {answered && (
          <button
            onClick={handleNext} data-testid="next-button"
            className="w-full flex items-center justify-center gap-1.5 px-4 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm rounded-lg transition-all active:scale-95 shadow"
          >
            <span>{currentIndex + 1 === totalQuestions ? 'Finalizar Examen' : 'Siguiente Pregunta'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}


