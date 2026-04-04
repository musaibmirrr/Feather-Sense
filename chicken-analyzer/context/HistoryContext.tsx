'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import type { AnalysisData } from '@/app/page';

export type HistoryEntry = {
  id: string;
  timestamp: Date;
  imagePreview: string;
  analysis: AnalysisData;
};

type HistoryContextType = {
  history: HistoryEntry[];
  addEntry: (imagePreview: string, analysis: AnalysisData) => HistoryEntry;
  clearHistory: () => void;
  removeEntry: (id: string) => void;
};

const HistoryContext = createContext<HistoryContextType | null>(null);

export function HistoryProvider({ children }: { children: ReactNode }) {
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const addEntry = useCallback((imagePreview: string, analysis: AnalysisData): HistoryEntry => {
    const entry: HistoryEntry = {
      id: Date.now().toString(),
      timestamp: new Date(),
      imagePreview,
      analysis,
    };
    setHistory(prev => [entry, ...prev]);
    return entry;
  }, []);

  const clearHistory = useCallback(() => setHistory([]), []);
  const removeEntry = useCallback((id: string) => setHistory(prev => prev.filter(e => e.id !== id)), []);

  return (
    <HistoryContext.Provider value={{ history, addEntry, clearHistory, removeEntry }}>
      {children}
    </HistoryContext.Provider>
  );
}

export function useHistory() {
  const ctx = useContext(HistoryContext);
  if (!ctx) throw new Error('useHistory must be used within HistoryProvider');
  return ctx;
}
