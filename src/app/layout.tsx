import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StudyHub - AI Study Companion",
  description: "Convert notes to flashcards, get simplified explanations, and focus with rewards",
};

import { GameProvider } from "@/components/GameProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-neutral-900 text-neutral-100`}
      >
        <GameProvider>
          <Header />
          <main className="pt-16 min-h-screen">{children}</main>
        </GameProvider>
      </body>
    </html>
  );
}