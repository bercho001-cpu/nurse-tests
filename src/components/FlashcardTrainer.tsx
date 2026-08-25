'use client';

import React, { useState, useMemo } from 'react';
import { FlashcardDatabase } from '@/types';
import FlashcardItem from './FlashcardItem';
import { ChevronLeft, ChevronRight, BookOpen, Undo2 } from 'lucide-react';
import Link from 'next/link';

interface FlashcardTrainerProps {
  database: FlashcardDatabase;
}

const CATEGORIES = ['Todos', 'Sepsis', 'Tuberculosis', 'Soporte Vital', 'Nutrición Enteral'];

export default function FlashcardTrainer({ database }: FlashcardTrainerProps) {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [currentIndex, setCurrentIndex] = useState(0);

  // Filter flashcards by category
  const filteredCards = useMemo(() => {
    if (selectedCategory === 'Todos') {
      return database.cards;
    }
    return database.cards.filter(c => c.category.toLowerCase() === selectedCategory.toLowerCase());
  }, [database.cards, selectedCategory]);

  // Reset index when filter changes
  React.useEffect(() => {
    setCurrentIndex(0);
  }, [selectedCategory]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
  };

  const activeCard = filteredCards[currentIndex];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      {/* Upper Navigation Back Button */}
      <div className="mb-6 flex items-center justify-between">
        <Link 
          href="/" 
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-clinical-600 transition-colors bg-white px-3 py-1.5 rounded-lg border border-slate-200"
        >
          <Undo2 className="w-3.5 h-3.5" />
          <span>Volver al Portal</span>
        </Link>
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
          <BookOpen className="w-3.5 h-3.5" /> Repaso de Memoria
        </span>
      </div>

      {/* Categories Toolbar */}
      <div className="mb-8 flex flex-wrap gap-2 justify-center">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
              selectedCategory === cat
                ? 'bg-clinical-600 border-clinical-600 text-white shadow-sm'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Active Card Frame */}
      {filteredCards.length > 0 && activeCard ? (
        <div className="space-y-6">
          <FlashcardItem card={activeCard} />

          {/* Slider Controllers */}
          <div className="flex items-center justify-between max-w-md mx-auto pt-4">
            <button
              onClick={handlePrev}
              className="flex items-center gap-1 px-4 py-2 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 active:scale-95 transition-all shadow-sm"
            >
              <ChevronLeft className="w-4 h-4" /> Anterior
            </button>

            <span 
              data-testid="flashcard-progress"
              className="text-xs font-extrabold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full"
            >
              Tarjeta {currentIndex + 1} de {filteredCards.length}
            </span>

            <button
              onClick={handleNext}
              className="flex items-center gap-1 px-4 py-2 text-xs font-bold text-white bg-clinical-600 rounded-xl hover:bg-clinical-700 active:scale-95 transition-all shadow-sm"
            >
              Siguiente <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center py-16 bg-white border border-slate-200 rounded-2xl max-w-lg mx-auto">
          <p className="text-sm font-bold text-slate-500">No hay tarjetas disponibles en esta categoría.</p>
        </div>
      )}
    </div>
  );
}
