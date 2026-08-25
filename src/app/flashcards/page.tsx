'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { loadFlashcards } from '@/utils/dataLoader';
import FlashcardTrainer from '@/components/FlashcardTrainer';

function FlashcardsContent() {
  const searchParams = useSearchParams();
  const career = searchParams.get('career');
  const year = searchParams.get('year');
  const subject = searchParams.get('subject');
  const examName = searchParams.get('exam');

  if (!career || !year || !subject || !examName) {
    return (
      <div className="mx-auto max-w-md p-8 text-center bg-white border rounded-2xl shadow my-12">
        <p className="text-sm font-bold text-slate-500">Parámetros de flashcards incompletos.</p>
      </div>
    );
  }

  try {
    const database = loadFlashcards(career, year, subject, examName);
    return <FlashcardTrainer database={database} />;
  } catch (error: any) {
    return (
      <div className="mx-auto max-w-md p-8 text-center bg-white border rounded-2xl shadow my-12">
        <p className="text-sm font-bold text-red-500">{error?.message || 'Error al cargar las flashcards.'}</p>
      </div>
    );
  }
}

export default function FlashcardsPage() {
  return (
    <div className="flex-grow bg-slate-50 min-h-screen py-6 flex items-center justify-center">
      <Suspense fallback={
        <div className="text-center text-sm font-bold text-slate-400 animate-pulse">
          Cargando tarjetas de memoria...
        </div>
      }>
        <FlashcardsContent />
      </Suspense>
    </div>
  );
}
