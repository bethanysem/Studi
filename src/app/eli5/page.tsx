"use client";

import { useState } from "react";
import Link from "next/link";

export default function ELI5Page() {
  const [topic, setTopic] = useState("");
  const [isExplaining, setIsExplaining] = useState(false);
  const [explanation, setExplanation] = useState("");
  const [history, setHistory] = useState<{ topic: string; explanation: string }[]>([]);

  const explain = () => {
    if (!topic.trim()) return;
    setIsExplaining(true);

    setTimeout(() => {
      const mockExplanations: Record<string, string> = {
        quantum: `Imagine you have a coin that's both heads AND tails at the same time until you look at it. That's quantum superposition! It's like a coin spinning so fast it looks like both sides at once.`,
        photosynthesis: `Plants are like little factories that use sunlight as energy to turn air and water into food. They take in sunlight, mix it with water from the soil and air from the sky, and make sugar - their food! The byproduct is the oxygen we breathe.`,
        blackhole: `Imagine a drain in your bathtub that's so deep nothing can escape from it - not even light! A black hole is a place in space where gravity is so super strong that everything nearby gets pulled in and can't get out.`,
        dna: `DNA is like a recipe book that tells your body how to build you. It has instructions written in a special code using 4 letters (A, T, C, G). These letters spell out everything about you - your eye color, hair type, and even how you might taste certain foods!`,
        ai: `Imagine a machine that takes in your homework questions and spits out the answers, but it learned by reading millions of homework answers before! It finds patterns in the answers and uses them to predict new answers.`,
      };

      const lowerTopic = topic.toLowerCase();
      let found = false;
      for (const key of Object.keys(mockExplanations)) {
        if (lowerTopic.includes(key)) {
          setExplanation(mockExplanations[key]);
          found = true;
          break;
        }
      }

      if (!found) {
        setExplanation(`Imagine you're explaining "${topic}" to a curious 5-year-old.

Think of it like this: ${topic.charAt(0).toUpperCase() + topic.slice(1)} is kind of like [simple comparison]. It helps us [benefit] by [how it works].

The cool part? Even grown-ups use this every day to help with things!

🔑 Key point: At its simplest, ${topic} is about [one-sentence summary].`);
      }

      setIsExplaining(false);
    }, 1500);
  };

  const saveToHistory = () => {
    if (explanation) {
      setHistory((h) => [{ topic, explanation }, ...h.slice(0, 4)]);
      setTopic("");
      setExplanation("");
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <Link href="/" className="text-violet-400 hover:text-violet-300 text-sm mb-6 inline-flex items-center gap-1">
        ← Back to Dashboard
      </Link>

      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-3">
          <span className="gradient-text">Explain Like I am 5</span>
        </h1>
        <p className="text-white/50">Complex topics explained simply. No jargon, just clarity.</p>
      </div>

      <div className="flex gap-4 mb-8">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter any topic: quantum physics, photosynthesis, AI..."
          className="flex-1 p-5 rounded-2xl glass border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-amber-500/50"
          onKeyDown={(e) => e.key === "Enter" && explain()}
        />
        <button
          onClick={explain}
          disabled={isExplaining || !topic.trim()}
          className="px-8 py-5 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-2xl hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-amber-500/30"
        >
          {isExplaining ? (
            <span className="flex items-center gap-2">
              <span className="animate-spin">↻</span> Explaining...
            </span>
          ) : (
            "Explain ✨"
          )}
        </button>
      </div>

      {explanation && (
        <div className="p-8 rounded-3xl glass border border-white/10 mb-8">
          <div className="flex items-center gap-3 mb-5">
            <span className="text-3xl">🎓</span>
            <h2 className="text-2xl font-bold text-white">{topic}</h2>
          </div>
          <p className="text-white/80 whitespace-pre-line leading-relaxed text-lg">{explanation}</p>
          <button 
            onClick={saveToHistory}
            className="mt-6 px-4 py-2 rounded-lg bg-white/10 text-white/60 text-sm hover:bg-white/20 transition-colors"
          >
            Save to history
          </button>
        </div>
      )}

      {history.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-white/40 mb-4 uppercase tracking-wide">Recent explanations</h3>
          <div className="grid gap-3">
            {history.map((item, i) => (
              <button
                key={i}
                onClick={() => {
                  setTopic(item.topic);
                  setExplanation(item.explanation);
                }}
                className="p-4 text-left rounded-2xl glass border border-white/5 hover:border-amber-500/30 transition-colors"
              >
                <span className="text-white font-semibold">{item.topic}</span>
                <p className="text-white/40 text-sm mt-1 line-clamp-1">{item.explanation.slice(0, 80)}...</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}