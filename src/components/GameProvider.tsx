"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface GameContextType {
  coins: number;
  level: number;
  addCoins: (amount: number) => void;
}

const GameContext = createContext<GameContextType | null>(null);

export function useGame() {
  const context = useContext(GameContext);
  if (!context) throw new Error("useGame must be used within GameProvider");
  return context;
}

export function GameProvider({ children }: { children: ReactNode }) {
  const [coins, setCoins] = useState(0);
  const [level, setLevel] = useState(1);

  useEffect(() => {
    const savedCoins = localStorage.getItem("studyhub-coins");
    const savedLevel = localStorage.getItem("studyhub-level");
    if (savedCoins) setCoins(parseInt(savedCoins, 10));
    if (savedLevel) setLevel(parseInt(savedLevel, 10));
  }, []);

  useEffect(() => {
    localStorage.setItem("studyhub-coins", coins.toString());
    localStorage.setItem("studyhub-level", level.toString());
  }, [coins, level]);

  const addCoins = (amount: number) => {
    setCoins((c) => c + amount);
    const newTotal = coins + amount;
    const newLevel = Math.floor(newTotal / 100) + 1;
    if (newLevel > level) setLevel(newLevel);
  };

  return (
    <GameContext.Provider value={{ coins, level, addCoins }}>
      {children}
    </GameContext.Provider>
  );
}