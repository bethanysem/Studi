"use client";

import Link from "next/link";
import { useGame } from "@/components/GameProvider";

const features = [
  {
    href: "/smart-notes",
    title: "Smart Notes",
    description: "Paste notes or upload slides → get flashcards, summaries & questions",
    icon: "⬡",
    color: "from-violet-600 to-indigo-600",
  },
  {
    href: "/eli5",
    title: "Explain Like I'm 5",
    description: "Get simple explanations for any complex topic",
    icon: "◎",
    color: "from-amber-500 to-orange-500",
  },
  {
    href: "/focus",
    title: "Focus Mode",
    description: "Timer with rewards - earn coins while you study",
    icon: "◉",
    color: "from-emerald-500 to-teal-500",
  },
];

export default function Home() {
  const { coins, level } = useGame();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-white mb-2">Welcome back!</h1>
        <p className="text-neutral-400">Choose a tool to get started</p>
      </div>

      <div className="grid gap-6">
        {features.map((feature) => (
          <Link
            key={feature.href}
            href={feature.href}
            className="group block p-6 bg-neutral-800 rounded-2xl border border-neutral-700 hover:border-violet-500/50 transition-all hover:scale-[1.01]"
          >
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-2xl text-white shadow-lg`}>
                {feature.icon}
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-white group-hover:text-violet-400 transition-colors">
                  {feature.title}
                </h2>
                <p className="text-neutral-400 mt-1">{feature.description}</p>
              </div>
              <span className="text-neutral-500 group-hover:text-violet-400 transition-colors">→</span>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-12 p-4 bg-neutral-800 rounded-xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">⬢</span>
          <div>
            <p className="text-sm text-neutral-400">Your Progress</p>
            <p className="text-xl font-bold text-white">{coins} coins • Level {level}</p>
          </div>
        </div>
        <Link href="/focus" className="px-4 py-2 bg-violet-600 text-white rounded-lg text-sm font-medium hover:bg-violet-500 transition-colors">
          Start Studying
        </Link>
      </div>
    </div>
  );
}