import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CoreCore — Pulse",
  description: "Real-time team activity feed",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <nav className="border-b border-gray-800 bg-gray-950/80 backdrop-blur sticky top-0 z-10">
          <div className="max-w-2xl mx-auto px-4 h-14 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-pulse-500 animate-pulse" />
            <span className="font-semibold text-white tracking-tight">
              CoreCore <span className="text-pulse-400">Pulse</span>
            </span>
          </div>
        </nav>
        <main className="max-w-2xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
