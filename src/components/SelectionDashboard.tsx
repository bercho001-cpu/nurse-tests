'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { careers } from '@/utils/dataLoader';

export default function SelectionDashboard() {
  const router = useRouter();
  const [sC, setSC] = useState<string | null>(null);
  const [sY, setSY] = useState<string | null>(null);
  const [sS, setSS] = useState<string | null>(null);
  const [sE, setSE] = useState<string | null>(null);

  const start = (mode: 'exam' | 'flashcards') => {
    if (sC && sY && sS && sE) {
      router.push(`/${mode}?career=${sC}&year=${sY}&subject=${sS}&exam=${sE}`);
    }
  };

  const career = careers.find(c => c.id === sC);
  const year = career?.years.find(y => y.id === sY);
  const subject = year?.subjects.find(s => s.id === sS);

  return (
    <div className="mx-auto max-w-xl px-4 py-12 flex flex-col justify-center min-h-[calc(100vh-16rem)]">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Portal de Exámenes de Enfermería</h1>
        <p className="mt-2 text-xs text-slate-500">Selecciona tu carrera y asignatura para estudiar.</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-xs font-bold text-slate-400 uppercase block mb-1">Carrera</label>
          <button onClick={() => { setSC('licenciatura-en-enfermeria'); setSY(null); setSS(null); setSE(null); }}
            className={`p-3 rounded-lg border text-left w-full text-sm font-bold ${sC ? 'border-clinical-600 bg-clinical-50' : 'border-slate-200 bg-white'}`}>
            Licenciatura en Enfermería
          </button>
        </div>

        {sC && career && (
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase block mb-1">Año</label>
            <button onClick={() => { setSY('2-ano'); setSS(null); setSE(null); }}
              className={`p-3 rounded-lg border text-left w-full text-sm font-bold ${sY ? 'border-clinical-600 bg-clinical-50' : 'border-slate-200 bg-white'}`}>
              Segundo Año
            </button>
          </div>
        )}

        {sY && year && (
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase block mb-1">Materia</label>
            <button onClick={() => { setSS('cuidados-del-adulto-y-del-anciano'); setSE(null); }}
              className={`p-3 rounded-lg border text-left w-full text-sm font-bold ${sS ? 'border-clinical-600 bg-clinical-50' : 'border-slate-200 bg-white'}`}>
              Cuidados del Adulto y del Anciano
            </button>
          </div>
        )}

        {sS && subject && (
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase block mb-1">Examen</label>
            <button onClick={() => setSE('segundo-parcial')}
              className={`p-3 rounded-lg border text-left w-full text-sm font-bold ${sE ? 'border-clinical-600 bg-clinical-50' : 'border-slate-200 bg-white'}`}>
              Segundo Parcial
            </button>
          </div>
        )}

        {sE && (
          <div className="pt-4">
            <div className="p-4 rounded-xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-bold">¿Cómo deseas prepararte hoy?</h4>
                <p className="text-[10px] text-slate-400">Elige un método de estudio.</p>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <button onClick={() => start('exam')} className="flex-grow text-center px-4 py-2 rounded-lg bg-clinical-600 hover:bg-clinical-700 text-white font-bold text-xs">
                  Iniciar Simulador de Examen
                </button>
                <button onClick={() => start('flashcards')} className="flex-grow text-center px-4 py-2 rounded-lg bg-white text-slate-900 font-bold text-xs hover:bg-slate-100">
                  Entrenar con Flashcards
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
