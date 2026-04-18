import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KOKE COFFEE | スペシャルティコーヒー",
  description: "一杯一杯、丁寧に。産地にこだわったスペシャルティコーヒーをお届けします。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="antialiased">{children}</body>
    </html>
  );
}
