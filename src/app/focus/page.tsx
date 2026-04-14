"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useGame } from "@/components/GameProvider";

const presets = [
  { label: "25 min", value: 25 },
  { label: "45 min", value: 45 },
  { label: "60 min", value: 60 },
  { label: "90 min", value: 90 },
];

const getInitialSessions = (): number => {
  if (typeof window === "undefined") return 0;
  const saved = localStorage.getItem("studyhub-sessions-today");
  const date = localStorage.getItem("studyhub-sessions-date");
  const today = new Date().toDateString();
  if (saved && date === today) {
    return parseInt(saved, 10);
  }
  return 0;
};

export default function FocusPage() {
  const { coins, level, addCoins } = useGame();
  const [minutes, setMinutes] = useState(25);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [sessionsToday, setSessionsToday] = useState(getInitialSessions);
  const [showComplete, setShowComplete] = useState(false);

  useEffect(() => {
    if (!isRunning || isPaused || timeLeft <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          const earned = minutes * 2;
          addCoins(earned);
          const newSessions = sessionsToday + 1;
          setSessionsToday(newSessions);
          localStorage.setItem("studyhub-sessions-today", newSessions.toString());
          localStorage.setItem("studyhub-sessions-date", new Date().toDateString());
          setIsRunning(false);
          setShowComplete(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, isPaused, minutes, sessionsToday, addCoins]);

  const startTimer = () => {
    setTimeLeft(minutes * 60);
    setIsRunning(true);
    setIsPaused(false);
  };

  const togglePause = () => setIsPaused(!isPaused);
  const stopTimer = () => {
    setTimeLeft(0);
    setIsRunning(false);
    setIsPaused(false);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const progress = timeLeft > 0 ? (timeLeft / (minutes * 60)) * 100 : 100;

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <Link href="/" className="text-violet-400 hover:text-violet-300 text-sm mb-6 inline-flex items-center gap-1">
        ← Back to Dashboard
      </Link>

      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-3">
          <span className="gradient-text">Focus Mode</span>
        </h1>
        <p className="text-white/50">No distractions. Earn coins. Level up.</p>
      </div>

      {!isRunning ? (
        <div className="p-8 rounded-3xl glass text-center">
          <p className="text-white/70 mb-6">How long do you want to study?</p>
          <div className="flex justify-center gap-3 mb-8">
            {presets.map((p) => (
              <button
                key={p.value}
                onClick={() => setMinutes(p.value)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  minutes === p.value
                    ? "bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow-lg shadow-violet-500/30"
                    : "bg-white/10 text-white/70 hover:bg-white/20"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <button
            onClick={startTimer}
            className="px-10 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-2xl font-bold text-lg text-white hover:opacity-90 transition-opacity shadow-lg shadow-emerald-500/30"
          >
            Start Focus Session ⚡
          </button>
        </div>
      ) : (
        <div className="p-10 rounded-3xl glass text-center relative overflow-hidden">
          <div className={`absolute inset-0 bg-gradient-to-br from-violet-500/20 to-pink-500/20 ${isPaused ? "opacity-50" : "opacity-100"} transition-opacity duration-500`} />
          <div className="relative">
            <div className="w-64 h-64 mx-auto mb-6 relative">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="128"
                  cy="128"
                  r="110"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  className="text-white/10"
                />
                <circle
                  cx="128"
                  cy="128"
                  r="110"
                  stroke="url(#gradient)"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 110}
                  strokeDashoffset={2 * Math.PI * 110 * (1 - progress / 100)}
                  className="transition-all duration-1000"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl font-bold font-mono bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent">
                  {formatTime(timeLeft)}
                </span>
              </div>
            </div>
            <div className="flex justify-center gap-4 mb-6">
              <button
                onClick={togglePause}
                className={`px-8 py-3 rounded-xl font-bold transition-all ${
                  isPaused
                    ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white"
                    : "bg-amber-500 text-white"
                }`}
              >
                {isPaused ? "Resume ▶" : "Pause ⏸"}
              </button>
              <button
                onClick={stopTimer}
                className="px-8 py-3 rounded-xl font-bold bg-white/10 text-white/70 hover:bg-white/20 transition-colors"
              >
                Stop ■
              </button>
            </div>
            <p className="text-white/40">
              {isPaused ? "Timer paused" : "Stay focused! You are earning coins"}
            </p>
          </div>
        </div>
      )}

      {showComplete && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center z-50 p-4">
          <div className="p-10 rounded-3xl glass text-center max-w-md">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-3xl font-bold text-white mb-2">Session Complete!</h2>
            <p className="text-white/60 mb-6">
              You just earned <span className="text-amber-400 font-bold">{minutes * 2} coins!</span>
            </p>
            <button
              onClick={() => setShowComplete(false)}
              className="px-8 py-3 bg-gradient-to-r from-violet-600 to-pink-600 rounded-xl font-bold text-white"
            >
              Awesome!
            </button>
          </div>
        </div>
      )}

      <div className="mt-10 grid grid-cols-2 gap-4">
        <div className="p-6 rounded-2xl glass">
          <p className="text-white/40 text-sm mb-1">Today is Sessions</p>
          <p className="text-3xl font-bold text-white">{sessionsToday}</p>
        </div>
        <div className="p-6 rounded-2xl glass">
          <p className="text-white/40 text-sm mb-1">Coins per minute</p>
          <p className="text-3xl font-bold text-emerald-400">2 ⬢</p>
        </div>
      </div>

      <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-violet-600/20 to-pink-600/20 border border-violet-500/30">
        <p className="text-white/70 text-center">🎯 Tip: Use Focus Mode daily to build a streak and earn bonus coins!</p>
      </div>
    </div>
  );
}