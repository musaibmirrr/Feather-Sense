'use client';

import { X, Trash2, Clock, ChevronRight } from 'lucide-react';
import { useHistory, type HistoryEntry } from '@/context/HistoryContext';

type Props = {
  open: boolean;
  onClose: () => void;
  onSelectEntry: (entry: HistoryEntry) => void;
};

const healthColor = (score: number) => {
  if (score >= 80) return '#34d399';
  if (score >= 60) return '#f5a623';
  if (score >= 40) return '#fb923c';
  return '#ff6b8a';
};

function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

export default function HistoryPanel({ open, onClose, onSelectEntry }: Props) {
  const { history, clearHistory, removeEntry } = useHistory();

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-40"
          style={{ background: 'rgba(10,12,15,0.6)', backdropFilter: 'blur(4px)' }}
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className="fixed top-0 right-0 h-full z-50 flex flex-col"
        style={{
          width: '360px',
          background: 'var(--bg-secondary)',
          borderLeft: '1px solid var(--border-accent)',
          transform: open ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          boxShadow: open ? '-20px 0 60px rgba(0,0,0,0.5)' : 'none',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid var(--border)' }}>
          <div className="flex items-center gap-2">
            <Clock size={14} style={{ color: 'var(--accent-amber)' }} />
            <span className="font-syne font-700 text-sm" style={{ color: 'var(--text-primary)', fontWeight: 700 }}>
              Analysis History
            </span>
            {history.length > 0 && (
              <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
                style={{ background: 'rgba(245,166,35,0.15)', color: 'var(--accent-amber)', fontFamily: 'Syne, sans-serif' }}>
                {history.length}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {history.length > 0 && (
              <button
                onClick={clearHistory}
                className="text-xs px-2.5 py-1 rounded-lg flex items-center gap-1.5 transition-all hover:opacity-80"
                style={{ color: 'var(--accent-rose)', background: 'rgba(255,107,138,0.08)', border: '1px solid rgba(255,107,138,0.2)' }}
              >
                <Trash2 size={11} />
                Clear all
              </button>
            )}
            <button onClick={onClose} className="p-1.5 rounded-lg transition-all hover:opacity-70"
              style={{ color: 'var(--text-muted)', background: 'var(--bg-elevated)' }}>
              <X size={14} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {history.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 text-center">
              <div className="text-4xl mb-3 opacity-30">🐔</div>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No analyses yet</p>
              <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Completed analyses will appear here</p>
            </div>
          ) : (
            history.map((entry) => {
              const hc = healthColor(entry.analysis.healthStatus.score);
              return (
                <div
                  key={entry.id}
                  className="rounded-xl overflow-hidden cursor-pointer transition-all hover:scale-[1.01] group"
                  style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
                  onClick={() => { onSelectEntry(entry); onClose(); }}
                >
                  <div className="flex gap-3 p-3">
                    {/* Thumbnail */}
                    <div className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden"
                      style={{ border: '1px solid var(--border)' }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={entry.imagePreview} alt="Chicken" className="w-full h-full object-cover" />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <div>
                          <p className="font-syne font-700 text-sm truncate" style={{ color: 'var(--text-primary)', fontWeight: 700 }}>
                            {entry.analysis.breed.value}
                          </p>
                          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                            {entry.analysis.sex.value} · {entry.analysis.age.stage}
                          </p>
                        </div>
                        <ChevronRight size={14} className="flex-shrink-0 mt-0.5 opacity-0 group-hover:opacity-60 transition-opacity"
                          style={{ color: 'var(--text-muted)' }} />
                      </div>

                      {/* Health bar */}
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
                          <div className="h-full rounded-full" style={{ width: `${entry.analysis.healthStatus.score}%`, background: hc }} />
                        </div>
                        <span className="text-xs font-bold flex-shrink-0" style={{ color: hc, fontFamily: 'Syne, sans-serif' }}>
                          {entry.analysis.healthStatus.score}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between px-3 py-2" style={{ borderTop: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)' }}>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{timeAgo(entry.timestamp)}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs px-2 py-0.5 rounded-full"
                        style={{ background: 'rgba(0,212,180,0.08)', color: 'var(--accent-teal)', border: '1px solid rgba(0,212,180,0.2)' }}>
                        {entry.analysis.healthStatus.overall}
                      </span>
                      <button
                        onClick={(e) => { e.stopPropagation(); removeEntry(entry.id); }}
                        className="p-1 rounded transition-all opacity-0 group-hover:opacity-60 hover:!opacity-100"
                        style={{ color: 'var(--accent-rose)' }}>
                        <X size={11} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer hint */}
        {history.length > 0 && (
          <div className="px-5 py-3" style={{ borderTop: '1px solid var(--border)' }}>
            <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
              Click any entry to view its full report
            </p>
          </div>
        )}
      </div>
    </>
  );
}
