'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { loadExam } from '@/utils/dataLoader';
import ExamSimulator from '@/components/ExamSimulator';

function ExamContent() {
  const searchParams = useSearchParams();
  const career = searchParams.get('career');
  const year = searchParams.get('year');
  const subject = searchParams.get('subject');
  const examName = searchParams.get('exam');

  if (!career || !year || !subject || !examName) {
    return (
      <div className="mx-auto max-w-md p-8 text-center bg-white border rounded-2xl shadow my-12">
        <p className="text-sm font-bold text-slate-500">Parámetros de examen incompletos o inválidos.</p>
      </div>
    );
  }

  try {
    const database = loadExam(career, year, subject, examName);
    return <ExamSimulator database={database} />;
  } catch (error: any) {
    return (
      <div className="mx-auto max-w-md p-8 text-center bg-white border rounded-2xl shadow my-12">
        <p className="text-sm font-bold text-red-500">{error?.message || 'Error al cargar el examen.'}</p>
      </div>
    );
  }
}

export default function ExamPage() {
  return (
    <div className="flex-grow bg-slate-50 min-h-screen py-6 flex items-center justify-center">
      <Suspense fallback={
        <div className="text-center text-sm font-bold text-slate-400 animate-pulse">
          Cargando simulador clínico...
        </div>
      }>
        <ExamContent />
      </Suspense>
    </div>
  );
}
