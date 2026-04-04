'use client';

import { Clock } from 'lucide-react';
import { useHistory } from '@/context/HistoryContext';

type Props = {
  onOpenHistory: () => void;
};

export default function Header({ onOpenHistory }: Props) {
  const { history } = useHistory();

  return (
    <header className="pt-10 pb-8">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-2xl"
                style={{ background: 'linear-gradient(135deg, rgba(245,166,35,0.15), rgba(245,166,35,0.05))', border: '1px solid rgba(245,166,35,0.3)' }}>
                🐔
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full pulse-ring"
                style={{ background: 'rgba(0,212,180,0.6)', border: '1px solid #00d4b4' }} />
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full"
                style={{ background: '#00d4b4' }} />
            </div>
            <div>
              <h1 className="font-syne text-2xl font-800 tracking-tight" style={{ color: 'var(--text-primary)', fontWeight: 800 }}>
                PoultryAI
              </h1>
              <p className="text-xs font-medium" style={{ color: 'var(--text-muted)', letterSpacing: '0.12em' }}>
                VISION ANALYSIS SYSTEM
              </p>
            </div>
          </div>
          <p className="text-sm max-w-md" style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Advanced AI-powered chicken identification and health assessment. Upload an image to get instant breed detection, sexing, age estimation, and health scoring.
          </p>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2 mt-2 flex-shrink-0">
          <div className="hidden sm:flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2"
              style={{ background: 'rgba(0,212,180,0.08)', border: '1px solid rgba(0,212,180,0.2)', color: 'var(--accent-teal)' }}>
              <span className="w-1.5 h-1.5 rounded-full status-dot" style={{ background: 'var(--accent-teal)' }} />
              AI Active
            </div>
            <div className="px-3 py-1.5 rounded-lg text-xs font-medium"
              style={{ background: 'rgba(245,166,35,0.08)', border: '1px solid rgba(245,166,35,0.2)', color: 'var(--accent-amber)', fontFamily: 'Syne, sans-serif' }}>
              claude-haiku-4-5
            </div>
          </div>

          {/* History button */}
          <button
            onClick={onOpenHistory}
            className="relative flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all hover:opacity-80"
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}
          >
            <Clock size={13} />
            <span className="hidden sm:inline">History</span>
            {history.length > 0 && (
              <span className="w-4 h-4 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ background: 'var(--accent-amber)', color: '#0a0c0f', fontSize: '10px' }}>
                {history.length > 9 ? '9+' : history.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="mt-6 h-px" style={{ background: 'linear-gradient(90deg, transparent, var(--border-accent), transparent)' }} />
    </header>
  );
}
