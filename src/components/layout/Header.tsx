"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Dashboard", icon: "◈" },
  { href: "/smart-notes", label: "Smart Notes", icon: "⬡" },
  { href: "/eli5", label: "ELI5", icon: "◎" },
  { href: "/focus", label: "Focus Mode", icon: "◉" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-neutral-900/80 backdrop-blur-md border-b border-neutral-800">
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-white tracking-tight">
          Study<span className="text-violet-500">Hub</span>
        </Link>
        <div className="flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-violet-600 text-white"
                    : "text-neutral-400 hover:text-white hover:bg-neutral-800"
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
    <div className="flex items-center gap-3 px-4 py-2 bg-neutral-800 rounded-full">
      <span className="text-amber-400">⬢</span>
      <span className="text-sm font-medium text-white">{coins}</span>
      <span className="text-xs text-neutral-500">•</span>
      <span className="text-xs font-medium text-neutral-400">Lv.{level}</span>
    </div>
  );
}