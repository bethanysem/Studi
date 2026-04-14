# System Patterns: Study App

## Architecture Overview

```
src/
├── app/
│   ├── layout.tsx           # Root layout with navigation
│   ├── page.tsx             # Dashboard (main hub)
│   ├── globals.css          # Tailwind + global styles
│   ├── smart-notes/
│   │   └── page.tsx         # Smart notes → flashcards
│   ├── eli5/
│   │   └── page.tsx         # Explain Like I'm 5
│   └── focus/
│       └── page.tsx         # Focus mode with timer
├── components/
│   ├── ui/                  # Reusable UI components
│   ├── layout/              # Header, navigation
│   └── features/            # Feature-specific components
└── lib/
    └── utils.ts             # Helper functions
```

## Key Design Patterns

### 1. Page-Based Navigation

Each feature is a separate page under `/src/app/`:
- `/` - Dashboard with feature cards
- `/smart-notes` - Notes to flashcards converter
- `/eli5` - Simplified explanations
- `/focus` - Focus timer mode

### 2. Component Composition

```
components/
├── ui/
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Input.tsx
│   └── FileUpload.tsx
├── layout/
│   ├── Header.tsx
│   └── Navigation.tsx
└── features/
    ├── FlashcardViewer.tsx
    ├── Timer.tsx
    └── CoinDisplay.tsx
```

### 3. Client Components for Interactivity

Features requiring state use `"use client"`:
- Timer functionality
- Flashcard flip
- File upload handling
- Coin/level system

### 4. Server Components for Static Content

Dashboard and layout can be server components for performance.

## State Management

- `useState` for local component state (timer, cards)
- `useEffect` for timer logic
- URL state for navigation between pages

## Styling Conventions

- Tailwind CSS for all styling
- Dark theme: `bg-neutral-900`, `text-neutral-100`
- Accent: purple/violet for primary actions
- Cards: `bg-neutral-800` with rounded corners
- Buttons: Gradient backgrounds for CTAs