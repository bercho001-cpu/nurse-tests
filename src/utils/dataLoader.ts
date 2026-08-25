import { CareerOption, ExamDatabase, FlashcardDatabase } from '@/types';

// Import local JSON databases statically for build-time safety and high performance on Vercel
import careersData from '@/data/careers.json';
import exam_enfermeria_2_adultos_2parcial from '@/data/exams/licenciatura-en-enfermeria_2-ano_cuidados-del-adulto-y-del-anciano_segundo-parcial.json';
import flashcards_enfermeria_2_adultos_2parcial from '@/data/flashcards/licenciatura-en-enfermeria_2-ano_cuidados-del-adulto-y-del-anciano_segundo-parcial.json';

// Cast careersData to our strict TypeScript structure
export const careers: CareerOption[] = careersData as CareerOption[];

// Dynamic registry to resolve routes to compiled JSON files
const examsRegistry: Record<string, any> = {
  'licenciatura-en-enfermeria_2-ano_cuidados-del-adulto-y-del-anciano_segundo-parcial': exam_enfermeria_2_adultos_2parcial
};

const flashcardsRegistry: Record<string, any> = {
  'licenciatura-en-enfermeria_2-ano_cuidados-del-adulto-y-del-anciano_segundo-parcial': flashcards_enfermeria_2_adultos_2parcial
};

/**
 * Dynamic resolver helper to clean up keys
 */
function buildKey(career: string, year: string, subject: string, exam: string): string {
  return `${career}_${year}_${subject}_${exam}`;
}

/**
 * Loads exam questions dynamically with strict error boundaries
 */
export function loadExam(career: string, year: string, subject: string, exam: string): ExamDatabase {
  const key = buildKey(career, year, subject, exam);
  const data = examsRegistry[key];
  
  if (!data) {
    throw new Error(`Examen no encontrado para la combinación de parámetros: ${key}`);
  }
  
  return data as ExamDatabase;
}

/**
 * Loads flashcards dynamically with strict error boundaries
 */
export function loadFlashcards(career: string, year: string, subject: string, exam: string): FlashcardDatabase {
  const key = buildKey(career, year, subject, exam);
  const data = flashcardsRegistry[key];
  
  if (!data) {
    throw new Error(`Flashcards no encontradas para la combinación de parámetros: ${key}`);
  }
  
  return data as FlashcardDatabase;
}
