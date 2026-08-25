'use client';

import React from 'react';
import Link from 'next/link';
import { Stethoscope, GraduationCap } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="p-2 rounded-lg bg-clinical-50 text-clinical-600 group-hover:bg-clinical-100 transition-colors">
                <Stethoscope className="w-6 h-6" />
              </div>
              <div>
                <span className="font-bold text-slate-800 text-lg tracking-tight block leading-none">
                  Nurse Tests
                </span>
                <span className="text-[10px] text-clinical-600 font-semibold tracking-wide uppercase">
                  Lic. en Enfermería
                </span>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full font-medium">
              <GraduationCap className="w-4 h-4 text-clinical-600" />
              <span>Universidad Nacional - Ciclo 2026</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
