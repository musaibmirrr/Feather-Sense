import type { Metadata } from "next";
import "./globals.css";
import { HistoryProvider } from "@/context/HistoryContext";

export const metadata: Metadata = {
  title: "PoultryAI — Chicken Vision Analysis",
  description: "AI-powered chicken identification, breed detection, sex determination, age estimation and health assessment",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>
        <HistoryProvider>{children}</HistoryProvider>
      </body>
    </html>
  );
}
