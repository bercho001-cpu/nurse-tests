const fs = require('fs');
const path = require('path');

const examsDir = path.join(__dirname, '../data/exams');
const flashcardsDir = path.join(__dirname, '../data/flashcards');

if (!fs.existsSync(examsDir)) {
  fs.mkdirSync(examsDir, { recursive: true });
}
if (!fs.existsSync(flashcardsDir)) {
  fs.mkdirSync(flashcardsDir, { recursive: true });
}

// 1. Compile 100 Exam Questions from 20 modular files
const questionsModules = [];
for (let i = 1; i <= 96; i += 5) {
  const file = `questions_${i}_${i + 4}.js`;
  try {
    const mod = require(`./${file}`);
    questionsModules.push(...mod);
  } catch (e) {
    console.error(`Error loading module ${file}:`, e.message);
  }
}

const questions = questionsModules.map((q, index) => {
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
  description: "Simulador de examen de opción múltiple con 100 preguntas basadas en las guías oficiales y casos clínicos sobre Sepsis, Tuberculosis, RCP Avanzado (AHA) y Sonda Nasogástrica.",
  questions: questions
};

const examPath = path.join(examsDir, 'licenciatura-en-enfermeria_2-ano_cuidados-del-adulto-y-del-anciano_segundo-parcial.json');
fs.writeFileSync(examPath, JSON.stringify(examOutput, null, 2), 'utf-8');
console.log(`Successfully compiled ${questions.length} questions to ${examPath}`);

// 2. Compile 50 Flashcards from 3 modular files
const fcModules = [];
const files = ['flashcards_1_15.js', 'flashcards_16_30.js', 'flashcards_31_50.js'];
files.forEach(f => {
  try {
    const mod = require(`./${f}`);
    fcModules.push(...mod);
  } catch (e) {
    console.error(`Error loading flashcards ${f}:`, e.message);
  }
});

const cards = fcModules.map((card, index) => {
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

