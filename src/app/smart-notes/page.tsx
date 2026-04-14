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
        "What's one thing you'll remember?",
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

      <h1 className="text-2xl font-bold text-white mb-2">Smart Notes → Flashcards</h1>
      <p className="text-neutral-400 mb-6">Paste your notes or upload a file to generate study materials</p>

      <div className="space-y-4">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste your notes here...

Example:
Photosynthesis: process where plants convert sunlight to energy
Mitochondria: powerhouse of the cell"
          className="w-full h-48 p-4 bg-neutral-800 border border-neutral-700 rounded-xl text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:border-violet-500 resize-none"
        />

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 px-4 py-2 bg-neutral-800 border border-neutral-700 rounded-lg cursor-pointer hover:border-neutral-600 transition-colors">
            <span className="text-neutral-400 text-sm">📎 Upload file</span>
            <input type="file" accept=".pdf,.pptx,.txt" className="hidden" />
          </label>
          <button
            onClick={generateContent}
            disabled={isGenerating || !input.trim()}
            className="flex-1 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-medium rounded-xl hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
          >
            {isGenerating ? "Generating..." : "Generate Flashcards"}
          </button>
        </div>
      </div>

      {flashcards.length > 0 && (
        <div className="mt-12 space-y-8">
          <div>
            <h2 className="text-lg font-semibold text-white mb-4">📚 Flashcards ({flashcards.length})</h2>
            <div
              onClick={() => setIsFlipped(!isFlipped)}
              className="min-h-[200px] p-8 bg-neutral-800 rounded-2xl border border-neutral-700 cursor-pointer transition-all hover:border-violet-500/50"
            >
              <div className={`transform transition-transform duration-300 ${isFlipped ? "rotate-y-180" : ""}`}>
                <p className="text-sm text-violet-400 mb-4">{isFlipped ? "Answer" : "Question"}</p>
                <p className="text-xl text-white">{isFlipped ? flashcards[currentCard].answer : flashcards[currentCard].question}</p>
              </div>
            </div>
            <div className="flex items-center justify-between mt-4">
              <button onClick={prevCard} className="px-4 py-2 text-neutral-400 hover:text-white transition-colors">
                ← Previous
              </button>
              <span className="text-neutral-500 text-sm">{currentCard + 1} / {flashcards.length}</span>
              <button onClick={nextCard} className="px-4 py-2 text-neutral-400 hover:text-white transition-colors">
                Next →
              </button>
            </div>
          </div>

          <div className="p-6 bg-neutral-800 rounded-2xl border border-neutral-700">
            <h3 className="text-lg font-semibold text-white mb-3">📝 Summary</h3>
            <p className="text-neutral-300">{summary}</p>
          </div>

          <div className="p-6 bg-neutral-800 rounded-2xl border border-neutral-700">
            <h3 className="text-lg font-semibold text-white mb-3">❓ Key Questions</h3>
            <ul className="space-y-2">
              {questions.map((q, i) => (
                <li key={i} className="text-neutral-300 flex items-start gap-2">
                  <span className="text-violet-400">•</span>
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