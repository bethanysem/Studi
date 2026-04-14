"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home", icon: "⬡" },
  { href: "/smart-notes", label: "Flashcards", icon: "⬡" },
  { href: "/eli5", label: "ELI5", icon: "◎" },
  { href: "/focus", label: "Focus", icon: "◉" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-xl border-b border-white/10">
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight">
          <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-amber-400 bg-clip-text text-transparent">
            StudyHub
          </span>
        </Link>
        <div className="flex items-center gap-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow-lg shadow-violet-500/25"
                    : "text-white/70 hover:text-white hover:bg-white/10"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}

export function CoinDisplay({ coins, level }: { coins: number; level: number }) {
  return (
    <div className="flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 rounded-full backdrop-blur-sm">
      <span className="text-lg animate-pulse">⬢</span>
      <span className="text-sm font-bold text-amber-400">{coins}</span>
      <span className="text-white/30">•</span>
      <span className="text-xs font-semibold text-white/70">Lv.{level}</span>
    </div>
  );
}