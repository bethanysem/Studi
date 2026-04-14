"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface GameContextType {
  coins: number;
  level: number;
  streak: number;
  dailyMinutes: number;
  dailyGoal: number;
  addCoins: (amount: number) => void;
}

const GameContext = createContext<GameContextType | null>(null);

export function useGame() {
  const context = useContext(GameContext);
  if (!context) throw new Error("useGame must be used within GameProvider");
  return context;
}

const getInitialGameState = (): { coins: number; level: number; streak: number; dailyMinutes: number; lastStudyDate: string } => {
  if (typeof window === "undefined") return { coins: 0, level: 1, streak: 0, dailyMinutes: 0, lastStudyDate: "" };
  
  const savedCoins = localStorage.getItem("studyhub-coins");
  const savedLevel = localStorage.getItem("studyhub-level");
  const savedStreak = localStorage.getItem("studyhub-streak");
  const savedDailyMinutes = localStorage.getItem("studyhub-daily-minutes");
  const savedLastStudyDate = localStorage.getItem("studyhub-last-study-date");
  
  const coins = savedCoins ? parseInt(savedCoins, 10) : 0;
  const level = savedLevel ? parseInt(savedLevel, 10) : 1;
  const today = new Date().toDateString();
  
  let streak = savedStreak ? parseInt(savedStreak, 10) : 0;
  let dailyMinutes = 0;
  
  if (savedLastStudyDate === today) {
    dailyMinutes = savedDailyMinutes ? parseInt(savedDailyMinutes, 10) : 0;
  } else if (savedLastStudyDate) {
    const lastDate = new Date(savedLastStudyDate);
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (lastDate.toDateString() !== yesterday.toDateString()) {
      streak = 0;
    }
  }
  
  return { coins, level, streak, dailyMinutes, lastStudyDate: savedLastStudyDate || "" };
};

export function GameProvider({ children }: { children: ReactNode }) {
  const initial = getInitialGameState();
  const [coins, setCoins] = useState(initial.coins);
  const [level, setLevel] = useState(initial.level);
  const [streak, setStreak] = useState(initial.streak);
  const [dailyMinutes, setDailyMinutes] = useState(initial.dailyMinutes);
  const dailyGoal = 60;

  const addCoins = (amount: number) => {
    const today = new Date().toDateString();
    const lastStudy = localStorage.getItem("studyhub-last-study-date");
    
    let newStreak = streak;
    if (lastStudy !== today) {
      const lastDate = lastStudy ? new Date(lastStudy) : null;
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      
      if (lastDate && lastDate.toDateString() === yesterday.toDateString()) {
        newStreak = streak + 1;
      } else if (!lastDate || lastDate.toDateString() !== yesterday.toDateString()) {
        newStreak = lastStudy ? streak : 1;
      }
      setStreak(newStreak);
      localStorage.setItem("studyhub-streak", newStreak.toString());
    }
    
    const newMinutes = dailyMinutes + Math.floor(amount / 2);
    setDailyMinutes(newMinutes);
    localStorage.setItem("studyhub-daily-minutes", newMinutes.toString());
    localStorage.setItem("studyhub-last-study-date", today);
    
    const newCoins = coins + amount;
    setCoins(newCoins);
    localStorage.setItem("studyhub-coins", newCoins.toString());
    
    const newLevel = Math.floor(newCoins / 100) + 1;
    if (newLevel > level) {
      setLevel(newLevel);
      localStorage.setItem("studyhub-level", newLevel.toString());
    }
  };

  return (
    <GameContext.Provider value={{ coins, level, streak, dailyMinutes, dailyGoal, addCoins }}>
      {children}
    </GameContext.Provider>
  );
}