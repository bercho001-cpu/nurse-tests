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
    return shuffleArray(database.questions).slice(0, 30);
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
    <div className="mx-auto max-w-2xl px-4 py-8 w-full">
      <div className="mb-6 space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
          <span>{database.title} (Aleatorio)</span>
          <span>Pregunta {currentIndex + 1} de {totalQuestions}</span>
        </div>
        <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
          <div className="h-full bg-clinical-500 duration-500 transition-all rounded-full" style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
        <div className="flex items-start gap-3">
          <HelpCircle className="w-6 h-6 text-clinical-600 shrink-0 mt-0.5" />
          <h2 data-testid="question-text" className="text-base md:text-lg font-bold text-slate-800 leading-relaxed">
            {currentQuestion.question}
          </h2>
        </div>

        <div className="space-y-2.5">
          {currentQuestion.options.map((option) => {
            const optionChar = option.trim().substring(0, 1).toUpperCase();
            const isSelected = selectedAnswer === optionChar;
            const isCorrectOption = currentQuestion.correctAnswer === optionChar;
            
            let btnClass = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700';
            let iconElement = null;

            if (answered) {
              if (isCorrectOption) {
                btnClass = 'border-green-500 bg-green-50/50 text-green-900 font-semibold ring-2 ring-green-500/10';
                iconElement = <Check className="w-5 h-5 text-green-600 shrink-0" />;
              } else if (isSelected) {
                btnClass = 'border-red-500 bg-red-50/50 text-red-900 ring-2 ring-red-500/10';
                iconElement = <X className="w-5 h-5 text-red-500 shrink-0" />;
              } else {
                btnClass = 'border-slate-100 bg-slate-50/30 text-slate-400 opacity-60';
              }
            }

            return (
              <button
                key={optionChar} onClick={() => handleSelectAnswer(optionChar)} disabled={answered} data-testid="option-button"
                className={`w-full p-4 rounded-xl border text-left text-xs md:text-sm transition-all flex items-center justify-between gap-3 ${btnClass}`}
              >
                <span>{option}</span>
                {iconElement}
              </button>
            );
          })}
        </div>

        {answered && (
          <div data-testid="explanation-box" className="p-4 rounded-xl bg-clinical-50/40 border border-clinical-100 text-left flex items-start gap-3 animate-pulse">
            <AlertCircle className="w-5 h-5 text-clinical-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-clinical-800 text-xs">Racional Clínico:</h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{currentQuestion.explanation}</p>
            </div>
          </div>
        )}

        {answered && (
          <button
            onClick={handleNext} data-testid="next-button"
            className="w-full flex items-center justify-center gap-2 px-5 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-xl transition-all active:scale-95 shadow-md"
          >
            <span>{currentIndex + 1 === totalQuestions ? 'Finalizar Examen' : 'Siguiente Pregunta'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

