# AI Agent Guidelines & Project Architecture: Nurse Tests

This project is a scalable, robust, and clean educational web application for nursing students to practice exam simulators and study with interactive flashcards. It is built using **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Playwright E2E Testing** following strict **Test-Driven Development (TDD)**.

---

## 🎯 1. Architectural Standards (SOLID, DRY, Clean Code)

### SOLID Principles
1. **Single Responsibility (SRP):** 
   - Decouple **Audio Synthesis** (`utils/audioSynth.ts`) from UI render logic.
   - Decouple **Data Access** (`utils/dataLoader.ts`) from pages and interactive components.
   - Separate exam logic from presentation layers.
2. **Open/Closed (OCP):**
   - Adding new Careers, Years, Subjects, or Exams requires **zero** frontend code modifications. Simply add entries in `src/data/careers.json` and create matching JSON files in `src/data/exams/` and `src/data/flashcards/`.
3. **Liskov Substitution (LSP):** Mock adapters are fully interchangeable with real engines in tests.
4. **Interface Segregation (ISP):** Types are split cleanly in `src/types/index.ts` (e.g., separating `ExamQuestion`, `Flashcard`, `CareerOption`).
5. **Dependency Inversion (DIP):** UI pages fetch data via standard utility functions, allowing easy future migrations to PostgreSQL, Supabase, or Firebase without touching component layouts.

### DRY (Don't Repeat Yourself) & Clean Code
- Maintain user volume preference in a root React Context (`AudioContext`) persisting across routes.
- Self-explanatory naming (e.g., `playCorrectSound()`, `loadExam()`, `toggleMute()`).
- Strict TypeScript (`strict: true`). Avoid `any`.

---

## 📂 2. Database Schema (JSON Structure)

To allow seamless future database migrations, our files are strictly normalized.

### Master Careers Index (`src/data/careers.json`)
```json
[
  {
    "id": "licenciatura-en-enfermeria",
    "name": "Licenciatura en Enfermería",
    "years": [
      {
        "id": "2-ano",
        "name": "Segundo Año",
        "subjects": [
          {
            "id": "cuidados-del-adulto-y-del-anciano",
            "name": "Cuidados del Adulto y del Anciano",
            "exams": [
              {
                "id": "segundo-parcial",
                "name": "Segundo Parcial"
              }
            ]
          }
        ]
      }
    ]
  }
]
```

### Exams Schema (`src/data/exams/[career_id]_[year_id]_[subject_id]_[exam_id].json`)
```json
{
  "examId": "segundo-parcial",
  "title": "Segundo Parcial - Cuidados del Adulto y del Anciano",
  "description": "Examen de opción múltiple basado en Sepsis, Tuberculosis, RCP y SNG.",
  "questions": [
    {
      "id": "q1",
      "category": "Sepsis",
      "question": "¿Cuál es la diferencia fundamental entre septicemia y sepsis?",
      "options": [
        "A) La septicemia es de origen viral y la sepsis es bacteriana.",
        "B) La septicemia es la presencia y multiplicación de patógenos en sangre; la sepsis es la disfunción orgánica aguda provocada por la respuesta sistémica.",
        "C) La sepsis es el tratamiento; la septicemia es el shock terminal.",
        "D) Son sinónimos en la práctica clínica moderna."
      ],
      "correctAnswer": "B",
      "explanation": "La septicemia es la multiplicación de microorganismos en la sangre, mientras que la sepsis es la respuesta sistémica desregulada del huésped ante una infección que causa disfunción orgánica."
    }
  ]
}
```

### Flashcards Schema (`src/data/flashcards/[career_id]_[year_id]_[subject_id]_[exam_id].json`)
```json
{
  "examId": "segundo-parcial",
  "cards": [
    {
      "id": "fc1",
      "category": "Sepsis",
      "front": "¿Qué es la sepsis?",
      "back": "Disfunción orgánica aguda causada por una respuesta desregulada del huésped frente a una infección grave."
    }
  ]
}
```

---

## 🧪 3. Playwright E2E Testing Strategy

Tests are placed in `tests/` and run against the live local server:
1. **Interactive Navigation:** Verifies the user can select career -> year -> subject -> exam -> study mode.
2. **Flashcards study deck:** Verifies rendering, flipping cards on click, category filtering, and progress increment.
3. **Exam Simulator:** Simulates selecting answers, checks color-coded evaluation (green/red), explains options, tracks scores, and triggers confetti on success.
4. **Persistent Volume State:** Toggles mute, verifies `localStorage` persistence, and ensures sound triggers mock sound contexts.
