# Nurse Tests App 🩺📖

An advanced, responsive, and clinical-academic web application developed with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**. It provides nursing students with an exam simulator and 3D interactive flashcards, using **Test-Driven Development (TDD)** via **Playwright**.

Currently includes the full curriculum for **Licenciatura en Enfermería ➡️ Segundo Año ➡️ Cuidados del Adulto y del Anciano ➡️ Segundo Parcial**.

---

## ✨ Features

- **Clinical/Academic Design:** A modern, accessible color scheme using Clinical Teal and Deep Blue, inspired by healthcare and university environments.
- **Parametric Navigation:** Dynamic, fully scalable career, year, subject, and exam selector with zero-dropdown modern grid elements.
- **Active Exam Simulator:**
  - Includes **35 case-based, multiple-choice questions** based on the official study guide.
  - Interactive evaluation with real-time feedback: highlights correct answers in medical green and incorrect options in crimson red.
  - Provides detailed clinical and pharmacological explanations for every question.
  - Features an active progress tracker and scoring engine with confetti animations.
- **3D Flashcards Deck:**
  - Includes **22 detailed study cards** with touch-and-click 3D flipping action.
  - Dynamic topic filters (Sepsis, Tuberculosis, RCP, SNG/Enteral) to focus study.
- **Web Audio API Synthesizer:**
  - Asset-free, high-fidelity sound synthesis (chimes for correct, low pulse for incorrect, fanfares for success).
  - Floating mute controller persisting the preference across pages inside `localStorage`.
- **E2E Playwright Testing Suite:** Thorough browser tests verifying layout, state machines, selection flows, 3D card flipping, and scoring logic.

---

## 🚀 Getting Started

### 📦 Installation
```bash
# Clone or navigate to the directory and install dependencies
npm install
```

### 💻 Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to see the application.

### 🎭 Playwright E2E Tests
```bash
# Install Playwright browsers (if running for the first time)
npx playwright install --with-deps

# Run tests headlessly
npm run test

# Run tests in UI mode (interactive)
npm run test:ui
```

---

## 🗂️ Folder Structure

- `src/app`: Application pages and routing.
- `src/components`: UI elements (Dashboard, Exam, Cards, Audio).
- `src/data`: JSON files containing database indexes, exams, and flashcards.
- `src/hooks`: Custom hooks (`useAudio` with Web Audio API).
- `src/utils`: Utilities (Audio Synthesizer, JSON loaders).
- `src/types`: TypeScript interfaces.
- `tests`: Playwright integration and E2E tests.

---

## 🛠️ Technology Stack

- **Framework:** Next.js 15+ (App Router)
- **Styling:** Tailwind CSS & Lucide Icons
- **Animations:** Framer Motion (3D transitions and dynamic flips)
- **Testing:** Playwright Test
- **Visual FX:** Canvas Confetti
- **Audio:** Native Web Audio API (Synthesized waves)
