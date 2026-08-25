import React from 'react';
import type { Metadata } from 'next';
import './globals.css';
import { AudioProvider } from '@/hooks/useAudio';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import VolumeControl from '@/components/VolumeControl';

export const metadata: Metadata = {
  title: 'Portal de Exámenes de Enfermería 🩺',
  description: 'Simulador de exámenes y flashcards interactivas de Cuidados del Adulto y del Anciano para estudiantes de Licenciatura en Enfermería.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="h-full">
      <body className="flex flex-col min-h-screen bg-slate-50 text-slate-900 selection:bg-clinical-100 selection:text-clinical-950 font-sans antialiased">
        <AudioProvider>
          <Header />
          <main className="flex-grow flex flex-col">
            {children}
          </main>
          <Footer />
          <VolumeControl />
        </AudioProvider>
      </body>
    </html>
  );
}
