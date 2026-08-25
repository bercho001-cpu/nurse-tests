'use client';

import React from 'react';
import { HeartPulse } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <HeartPulse className="w-5 h-5 text-clinical-400" />
            <span className="font-semibold text-white tracking-wide">
              Cuidados del Adulto y del Anciano
            </span>
          </div>
          
          <div className="text-center md:text-right text-xs space-y-1">
            <p>© {new Date().getFullYear()} Nurse Tests. Todos los derechos reservados.</p>
            <p className="text-slate-500">
              Desarrollado bajo estándares académicos y clínicos basados en evidencia (AHA, Sepsis-3, OMS).
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
