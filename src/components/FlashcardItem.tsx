'use client';

import React, { useState } from 'react';
import { Flashcard } from '@/types';

interface FlashcardItemProps {
  card: Flashcard;
}

export default function FlashcardItem({ card }: FlashcardItemProps) {
  const [flipped, setFlipped] = useState(false);

  // Reset flip when card changes
  React.useEffect(() => {
    setFlipped(false);
  }, [card]);

  return (
    <div 
      onClick={() => setFlipped(!flipped)}
      data-testid="flashcard-container"
      className="w-full max-w-lg h-80 perspective-1000 cursor-pointer group mx-auto"
    >
      <div className={`relative w-full h-full duration-700 preserve-3d transition-transform ${flipped ? 'rotate-y-180' : ''}`}>
        {/* Front of the Card */}
        <div 
          data-testid="flashcard-front"
          className="absolute w-full h-full backface-hidden bg-white border border-slate-200 rounded-2xl shadow-md p-8 flex flex-col justify-between hover:shadow-lg transition-shadow duration-300"
        >
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black tracking-widest text-clinical-600 uppercase bg-clinical-50 px-2.5 py-1 rounded-full">
              {card.category}
            </span>
            <span className="text-xs text-slate-400 font-medium">Frente (Pregunta)</span>
          </div>
          
          <div className="flex-grow flex items-center justify-center text-center">
            <p className="text-lg md:text-xl font-bold text-slate-800 leading-relaxed px-2">
              {card.front}
            </p>
          </div>
          
          <div className="text-center text-[10px] text-slate-400 font-semibold animate-pulse uppercase tracking-wider">
            Hacer clic para revelar respuesta
          </div>
        </div>

        {/* Back of the Card */}
        <div 
          data-testid="flashcard-back"
          className={`absolute w-full h-full backface-hidden bg-gradient-to-br from-clinical-600 to-clinical-800 text-white rounded-2xl shadow-md p-8 flex flex-col justify-between rotate-y-180 ${flipped ? 'visible' : 'invisible'}`}
        >
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black tracking-widest text-white/90 bg-white/20 px-2.5 py-1 rounded-full uppercase">
              {card.category}
            </span>
            <span className="text-xs text-white/70 font-medium">Reverso (Respuesta)</span>
          </div>

          <div className="flex-grow flex items-center justify-center text-center overflow-y-auto max-h-[12rem] my-2">
            <p className="text-sm md:text-base font-medium leading-relaxed px-2 text-white">
              {card.back}
            </p>
          </div>

          <div className="text-center text-[10px] text-white/60 font-semibold uppercase tracking-wider">
            Hacer clic para volver al frente
          </div>
        </div>
      </div>
    </div>
  );
}
