"use client";

import { createContext, useContext, useState, ReactNode } from "react";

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

const getInitialGameState = (): { coins: number; level: number } => {
  if (typeof window === "undefined") return { coins: 0, level: 1 };
  const savedCoins = localStorage.getItem("studyhub-coins");
  const savedLevel = localStorage.getItem("studyhub-level");
  const coins = savedCoins ? parseInt(savedCoins, 10) : 0;
  const level = savedLevel ? parseInt(savedLevel, 10) : 1;
  return { coins, level };
};

export function GameProvider({ children }: { children: ReactNode }) {
  const [coins, setCoins] = useState(getInitialGameState().coins);
  const [level, setLevel] = useState(getInitialGameState().level);

  const addCoins = (amount: number) => {
    setCoins((c) => c + amount);
    const newTotal = coins + amount;
    const newLevel = Math.floor(newTotal / 100) + 1;
    if (newLevel > level) setLevel(newLevel);
    localStorage.setItem("studyhub-coins", (coins + amount).toString());
    localStorage.setItem("studyhub-level", Math.floor((coins + amount) / 100 + 1).toString());
  };

  return (
    <GameContext.Provider value={{ coins, level, addCoins }}>
      {children}
    </GameContext.Provider>
  );
}