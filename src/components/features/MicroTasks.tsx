"use client";

import { useState } from "react";
import { useGame } from "@/components/GameProvider";

interface MicroTask {
  id: string;
  title: string;
  description: string;
  xp: number;
  coins: number;
  icon: string;
  gradient: string;
}

const microTasks: MicroTask[] = [
  {
    id: "flashcards",
    title: "Review 5 Flashcards",
    description: "Quick practice session",
    xp: 10,
    coins: 5,
    icon: "🃏",
    gradient: "from-violet-500 to-fuchsia-500",
  },
  {
    id: "quiz",
    title: "Answer 1 Quiz",
    description: "Test your knowledge",
    xp: 15,
    coins: 8,
    icon: "❓",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    id: "video",
    title: "Watch 1 Short Video",
    description: "Learn something new",
    xp: 20,
    coins: 10,
    icon: "🎬",
    gradient: "from-emerald-500 to-cyan-500",
  },
];

export function MicroTasks() {
  const { addCoins, dailyMinutes } = useGame();
  const [completed, setCompleted] = useState<string[]>([]);
  const [showReward, setShowReward] = useState<{ xp: number; coins: number } | null>(null);

  const handleComplete = (task: MicroTask) => {
    if (completed.includes(task.id)) return;
    
    setCompleted((prev) => [...prev, task.id]);
    addCoins(task.coins);
    setShowReward({ xp: task.xp, coins: task.coins });
    
    setTimeout(() => setShowReward(null), 2000);
  };

  const completedCount = completed.length;
  const totalTasks = microTasks.length;
  const progress = (completedCount / totalTasks) * 100;

  return (
    <div className="p-6 rounded-3xl glass">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-xl">⚡</span>
          <h3 className="text-lg font-bold text-white">Quick Tasks</h3>
        </div>
        <span className="text-sm text-white/40">{completedCount}/{totalTasks} done</span>
      </div>

      <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-4">
        <div 
          className="h-full bg-gradient-to-r from-violet-500 via-pink-500 to-amber-500 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="grid gap-3">
        {microTasks.map((task) => {
          const isDone = completed.includes(task.id);
          return (
            <button
              key={task.id}
              onClick={() => handleComplete(task)}
              disabled={isDone}
              className={`flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 ${
                isDone
                  ? "bg-emerald-500/10 border-emerald-500/30 opacity-60"
                  : "bg-white/5 border-white/10 hover:border-white/20 hover:scale-[1.02]"
              }`}
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${task.gradient} flex items-center justify-center text-xl ${isDone ? 'opacity-50' : ''}`}>
                {isDone ? "✓" : task.icon}
              </div>
              <div className="flex-1 text-left">
                <p className={`font-semibold ${isDone ? "text-white/50" : "text-white"}`}>
                  {task.title}
                </p>
                <p className="text-white/40 text-xs">{task.description}</p>
              </div>
              <div className="text-right">
                <p className={`text-sm font-bold ${isDone ? "text-white/30" : "text-amber-400"}`}>+{task.coins} ⬢</p>
                <p className={`text-xs ${isDone ? "text-white/20" : "text-violet-400"}`}>+{task.xp} XP</p>
              </div>
            </button>
          );
        })}
      </div>

      {showReward && (
        <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-50">
          <div className="animate-bounce bg-gradient-to-r from-violet-600 to-pink-600 px-8 py-4 rounded-2xl shadow-lg shadow-violet-500/50">
            <p className="text-white font-bold text-lg">
              +{showReward.xp} XP • +{showReward.coins} ⬢
            </p>
          </div>
        </div>
      )}
    </div>
  );
}