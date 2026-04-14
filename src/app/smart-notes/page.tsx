"use client";

import { useState } from "react";
import Link from "next/link";

interface Flashcard {
  question: string;
  answer: string;
}

export default function SmartNotesPage() {
  const [input, setInput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [summary, setSummary] = useState("");
  const [questions, setQuestions] = useState<string[]>([]);
  const [currentCard, setCurrentCard] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const generateContent = () => {
    if (!input.trim()) return;
    setIsGenerating(true);

    setTimeout(() => {
      const lines = input.split("\n").filter((l) => l.trim());
      const generated: Flashcard[] = [];
      const generatedQuestions: string[] = [];

      lines.forEach((line, i) => {
        const parts = line.split(":");
        if (parts.length >= 2) {
          generated.push({ question: parts[0].trim(), answer: parts.slice(1).join(":").trim() });
        } else if (line.trim().length > 10) {
          generated.push({
            question: `What is "${line.slice(0, 30)}..."?`,
            answer: line.trim(),
          });
        }
      });

      if (generated.length === 0) {
        generated.push(
          { question: "What is the key concept?", answer: input.slice(0, 100) + "..." },
          { question: "Main takeaway?", answer: "Review the notes above for details." },
          { question: "How to apply this?", answer: "Practice with examples from the material." }
        );
      }

      setFlashcards(generated);
      setSummary(`This material covers ${generated.length} key concepts. Review the flashcards to strengthen your understanding.`);
      setQuestions([
        "What are the main points?",
        "How does this connect to what you already know?",
        "What is one thing you will remember?",
      ]);
      setIsGenerating(false);
    }, 1500);
  };

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => setCurrentCard((c) => (c + 1) % flashcards.length), 150);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setTimeout(() => setCurrentCard((c) => (c - 1 + flashcards.length) % flashcards.length), 150);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <Link href="/" className="text-violet-400 hover:text-violet-300 text-sm mb-6 inline-flex items-center gap-1">
        ← Back to Dashboard
      </Link>

      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-3">
          <span className="gradient-text">Smart Notes → Flashcards</span>
        </h1>
        <p className="text-white/50">Paste your notes or upload files. Get flashcards instantly.</p>
      </div>

      <div className="space-y-5">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste your notes here...

Example format:
Photosynthesis: process where plants convert sunlight to energy
Mitochondria: powerhouse of the cell
DNA: the genetic code that makes you YOU"
          className="w-full h-56 p-5 rounded-2xl glass border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-violet-500/50 resize-none"
        />

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 cursor-pointer transition-all">
            <span className="text-lg">📎</span>
            <span className="text-white/70 text-sm">Upload file</span>
            <input type="file" accept=".pdf,.pptx,.txt,.md" className="hidden" />
          </label>
          <button
            onClick={generateContent}
            disabled={isGenerating || !input.trim()}
            className="flex-1 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold rounded-xl hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-violet-500/30"
          >
            {isGenerating ? (
              <span className="flex items-center justify-center gap-2">
                <span className="animate-spin">↻</span> Generating...
              </span>
            ) : (
              "Generate Flashcards ✨"
            )}
          </button>
        </div>
      </div>

      {flashcards.length > 0 && (
        <div className="mt-12 space-y-8">
          <div>
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span>📚</span> Flashcards <span className="text-white/40">({flashcards.length})</span>
            </h2>
            <div
              onClick={() => setIsFlipped(!isFlipped)}
              className="min-h-[220px] p-8 rounded-2xl glass border border-white/10 cursor-pointer transition-all hover:border-violet-500/30 hover:scale-[1.01]"
            >
              <p className="text-sm text-violet-400 mb-4 font-medium">{isFlipped ? "Answer 👇" : "Question 👇"}</p>
              <p className="text-2xl text-white leading-relaxed">{isFlipped ? flashcards[currentCard].answer : flashcards[currentCard].question}</p>
              <p className="text-center text-white/30 text-sm mt-6">Tap to flip</p>
            </div>
            <div className="flex items-center justify-between mt-4">
              <button onClick={prevCard} className="px-5 py-2 rounded-xl bg-white/10 text-white/70 hover:bg-white/20 transition-colors">
                ← Previous
              </button>
              <div className="flex items-center gap-2">
                {flashcards.map((_, i) => (
                  <div
                    key={i}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      i === currentCard ? "bg-violet-500" : "bg-white/20"
                    }`}
                  />
                ))}
              </div>
              <button onClick={nextCard} className="px-5 py-2 rounded-xl bg-white/10 text-white/70 hover:bg-white/20 transition-colors">
                Next →
              </button>
            </div>
          </div>

          <div className="p-6 rounded-2xl glass border border-white/10">
            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
              <span>📝</span> Summary
            </h3>
            <p className="text-white/70 leading-relaxed">{summary}</p>
          </div>

          <div className="p-6 rounded-2xl glass border border-white/10">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span>❓</span> Key Questions to Ask
            </h3>
            <ul className="space-y-3">
              {questions.map((q, i) => (
                <li key={i} className="text-white/70 flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-violet-500/20 flex items-center justify-center text-violet-400 text-sm flex-shrink-0">{i + 1}</span>
                  {q}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}