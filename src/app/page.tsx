"use client";

import Link from "next/link";
import { useGame } from "@/components/GameProvider";
import { MicroTasks } from "@/components/features/MicroTasks";

const features = [
  {
    href: "/smart-notes",
    title: "Smart Notes → Flashcards",
    description: "Paste notes or upload slides → get instant flashcards, summaries & key questions",
    icon: "📝",
    gradient: "from-violet-500 to-fuchsia-500",
    glow: "violet",
  },
  {
    href: "/eli5",
    title: "Explain Like I am 5",
    description: "Complex topics explained simply. Perfect for understanding hard stuff fast",
    icon: "🧠",
    gradient: "from-amber-500 to-orange-500",
    glow: "amber",
  },
  {
    href: "/focus",
    title: "Focus Mode",
    description: "Timer + no distractions = earn coins while you study. Level up!",
    icon: "⚡",
    gradient: "from-emerald-500 to-cyan-500",
    glow: "emerald",
  },
];

export default function Home() {
  const { coins, level, streak, dailyMinutes, dailyGoal } = useGame();
  const coinsToNext = level * 100 - coins;
  const dailyProgress = Math.min((dailyMinutes / dailyGoal) * 100, 100);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4">
          <span className="gradient-text">Level up your study game</span>
        </h1>
        <p className="text-xl text-white/60">Make studying actually fun. Earn rewards. Crush exams.</p>
      </div>

      <MicroTasks />

      <div className="grid gap-5 mt-6">
        {features.map((feature, i) => (
          <Link
            key={feature.href}
            href={feature.href}
            className="group relative overflow-hidden p-6 rounded-3xl card-gradient border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-[1.02]"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
            <div className="relative flex items-center gap-5">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform duration-300 glow-${feature.glow}`}>
                {feature.icon}
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-white group-hover:text-violet-300 transition-colors">
                  {feature.title}
                </h2>
                <p className="text-white/50 mt-1">{feature.description}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white/50 group-hover:bg-violet-500 group-hover:text-white group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                →
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4">
        <div className="p-6 rounded-3xl glass">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🔥</span>
              <span className="text-white/60 text-sm">Streak</span>
            </div>
            <span className="text-2xl font-bold gradient-text">{streak} days</span>
          </div>
          {streak > 0 && (
            <p className="text-white/40 text-xs">Keep it going!</p>
          )}
        </div>

        <div className="p-6 rounded-3xl glass">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">📊</span>
              <span className="text-white/60 text-sm">Today</span>
            </div>
            <span className="text-lg font-bold text-emerald-400">{dailyMinutes}/{dailyGoal} min</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full transition-all duration-500"
              style={{ width: `${dailyProgress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-6 p-6 rounded-3xl glass">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-2xl shadow-lg">
              ⬢
            </div>
            <div>
              <p className="text-white/60 text-sm">Total Coins</p>
              <p className="text-3xl font-bold text-amber-400">{coins}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-white/60 text-sm">Level</p>
            <p className="text-3xl font-bold gradient-text">{level}</p>
          </div>
        </div>
        <div className="h-3 bg-white/10 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-violet-500 via-pink-500 to-amber-500 rounded-full transition-all duration-500"
            style={{ width: `${((coins % 100) / 100) * 100}%` }}
          />
        </div>
        <p className="text-center text-white/40 text-sm mt-3">{coinsToNext} coins to Level {level + 1}</p>
      </div>

      <Link 
        href="/focus" 
        className="block mt-6 text-center py-4 bg-gradient-to-r from-violet-600 to-pink-600 rounded-2xl font-bold text-white hover:opacity-90 transition-opacity shadow-lg shadow-violet-500/30"
      >
        Start a Focus Session →
      </Link>
    </div>
  );
}