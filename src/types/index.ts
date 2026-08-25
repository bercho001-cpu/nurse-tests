export interface ExamOption {
  id: string;
  name: string;
}

export interface SubjectOption {
  id: string;
  name: string;
  exams: ExamOption[];
}

export interface YearOption {
  id: string;
  name: string;
  subjects: SubjectOption[];
}

export interface CareerOption {
  id: string;
  name: string;
  years: YearOption[];
}

export interface ExamQuestion {
  id: string;
  category: string;
  question: string;
  options: string[];
  correctAnswer: string; // "A", "B", "C", "D"
  explanation: string;
}

export interface ExamDatabase {
  examId: string;
  title: string;
  description: string;
  questions: ExamQuestion[];
}

export interface Flashcard {
  id: string;
  category: string;
  front: string;
  back: string;
}

export interface FlashcardDatabase {
  examId: string;
  cards: Flashcard[];
}
