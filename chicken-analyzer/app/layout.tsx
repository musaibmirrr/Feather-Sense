import type { Metadata } from "next";
import "./globals.css";
import { HistoryProvider } from "@/context/HistoryContext";
import { ThemeProvider } from "@/context/ThemeContext";

export const metadata: Metadata = {
  title: "Feather Sense — AI Poultry Analysis",
  description: "Feather Sense uses advanced AI vision to analyze chickens from a photo — identifying breed, sex, age, and health status with expert-level precision.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>
        <ThemeProvider>
          <HistoryProvider>{children}</HistoryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
