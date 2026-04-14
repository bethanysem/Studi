# Technical Context: Study App

## Technology Stack

| Technology   | Version | Purpose                         |
| ------------ | ------- | ------------------------------- |
| Next.js      | 16.x    | React framework with App Router |
| React        | 19.x    | UI library                      |
| TypeScript   | 5.9.x   | Type-safe JavaScript            |
| Tailwind CSS | 4.x     | Utility-first CSS               |
| Bun          | Latest  | Package manager & runtime       |

## Development Environment

### Prerequisites

- Bun installed (`curl -fsSL https://bun.sh/install | bash`)
- Node.js 20+

### Commands

```bash
bun install        # Install dependencies
bun dev            # Start dev server (http://localhost:3000)
bun build          # Production build
bun start          # Start production server
bun lint           # Run ESLint
bun typecheck      # Run TypeScript type checking
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx         # Root layout
│   ├── page.tsx          # Dashboard
│   ├── globals.css       # Global styles
│   ├── smart-notes/
│   │   └── page.tsx      # Smart notes feature
│   ├── eli5/
│   │   └── page.tsx      # ELI5 feature
│   └── focus/
│       └── page.tsx      # Focus mode
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── Input.tsx
│   └── layout/
│       └── Header.tsx
└── lib/
    └── utils.ts
```

## Key Components

### Dashboard (Home Page)
- Three feature cards: Smart Notes, ELI5, Focus Mode
- Quick navigation to each feature
- Shows current coins/level

### Smart Notes Feature
- Textarea for pasting notes
- File upload for PDF/slides (UI only for now)
- Generate button → displays flashcards, summary, questions

### ELI5 Feature
- Input field for topic
- Submit → simplified explanation appears

### Focus Mode
- Start/pause/stop timer
- Session duration tracking
- Coins earned per session
- Level progression display

## Dependencies

No additional dependencies needed - using Next.js built-in features:
- Native file uploads (HTML input)
- LocalStorage for coins/level persistence
- CSS animations for timer