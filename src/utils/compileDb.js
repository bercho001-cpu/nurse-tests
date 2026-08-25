const fs = require('fs');
const path = require('path');

// Ensure output directories exist
const examsDir = path.join(__dirname, '../data/exams');
const flashcardsDir = path.join(__dirname, '../data/flashcards');

if (!fs.existsSync(examsDir)) {
  fs.mkdirSync(examsDir, { recursive: true });
}
if (!fs.existsSync(flashcardsDir)) {
  fs.mkdirSync(flashcardsDir, { recursive: true });
}

// 1. Compile Exam Questions
const sepsis1 = require('./questions_sepsis_1');
const sepsis2 = require('./questions_sepsis_2');
const tbc1 = require('./questions_tbc_1');
const tbc2 = require('./questions_tbc_2');
const rcp1 = require('./questions_rcp_1');
const rcp2 = require('./questions_rcp_2');
const sng = require('./questions_sng');

// Merge and standardize Q28 key (the id_mapped or similar, just in case)
const questions = [
  ...sepsis1,
  ...sepsis2,
  ...tbc1,
  ...tbc2,
  ...rcp1,
  ...rcp2,
  ...sng
].map((q, index) => {
  // Ensure we have exactly sequential q1, q2... q35
  return {
    id: `q${index + 1}`,
    category: q.category,
    question: q.question,
    options: q.options,
    correctAnswer: q.correctAnswer,
    explanation: q.explanation
  };
});

const examOutput = {
  examId: "segundo-parcial",
  title: "Segundo Parcial - Cuidados del Adulto y del Anciano",
  description: "Simulador de examen de opción múltiple con 35 preguntas basadas en las guías oficiales y casos clínicos sobre Sepsis, Tuberculosis, RCP Avanzado (AHA) y Sonda Nasogástrica.",
  questions: questions
};

const examPath = path.join(examsDir, 'licenciatura-en-enfermeria_2-ano_cuidados-del-adulto-y-del-anciano_segundo-parcial.json');
fs.writeFileSync(examPath, JSON.stringify(examOutput, null, 2), 'utf-8');
console.log(`Successfully compiled ${questions.length} questions to ${examPath}`);

// 2. Compile Flashcards
const fcPart1 = require('./flashcards_part1');
const fcPart2 = require('./flashcards_part2');

const cards = [
  ...fcPart1,
  ...fcPart2
].map((card, index) => {
  return {
    id: `fc${index + 1}`,
    category: card.category,
    front: card.front,
    back: card.back
  };
});

const flashcardOutput = {
  examId: "segundo-parcial",
  cards: cards
};

const flashcardPath = path.join(flashcardsDir, 'licenciatura-en-enfermeria_2-ano_cuidados-del-adulto-y-del-anciano_segundo-parcial.json');
fs.writeFileSync(flashcardPath, JSON.stringify(flashcardOutput, null, 2), 'utf-8');
console.log(`Successfully compiled ${cards.length} flashcards to ${flashcardPath}`);
