'use client';

import { useState } from 'react';
import { X, Trash2, Clock, ChevronRight, Pencil, Check } from 'lucide-react';
import { useHistory, type HistoryEntry } from '@/context/HistoryContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Progress, ProgressTrack, ProgressIndicator } from '@/components/ui/progress';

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

function NoteEditor({ entryId, note }: { entryId: string; note?: string }) {
  const { updateNote } = useHistory();
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(note ?? '');

  const save = () => {
    updateNote(entryId, value.trim());
    setEditing(false);
  };

  if (editing) {
    return (
      <div className="mt-2 flex items-center gap-2" onClick={e => e.stopPropagation()}>
        <input
          autoFocus
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') save(); if (e.key === 'Escape') setEditing(false); }}
          placeholder="Add a note…"
          className="flex-1 text-xs px-2 py-1 rounded-lg outline-none"
          style={{
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid var(--border-accent)',
            color: 'var(--text-primary)',
          }}
        />
        <button onClick={save} className="text-[#00d4b4]">
          <Check size={13} />
        </button>
      </div>
    );
  }

  return (
    <div
      className="mt-1.5 flex items-center gap-1.5 group/note cursor-pointer"
      onClick={e => { e.stopPropagation(); setEditing(true); }}>
      {note ? (
        <p className="text-xs italic text-muted-foreground truncate">{note}</p>
      ) : (
        <p className="text-xs text-muted-foreground/50 opacity-0 group-hover:opacity-100 transition-opacity">
          + Add note
        </p>
      )}
      <Pencil size={10} className="text-muted-foreground opacity-0 group-hover/note:opacity-60 flex-shrink-0" />
    </div>
  );
}

export default function HistoryPanel({ open, onClose, onSelectEntry }: Props) {
  const { history, clearHistory, removeEntry } = useHistory();

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div className="fixed inset-0 z-40 bg-[#0a0c0f]/60 backdrop-blur-sm" onClick={onClose} />
      )}

      {/* Drawer */}
      <div
        className="fixed top-0 right-0 h-full z-50 flex flex-col w-[380px] bg-secondary border-l border-border transition-transform duration-300 ease-out shadow-2xl"
        style={{ transform: open ? 'translateX(0)' : 'translateX(100%)' }}>

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-secondary/50">
          <div className="flex items-center gap-2">
            <Clock size={14} className="text-[#f5a623]" />
            <span className="font-syne font-700 text-sm text-primary">Analysis History</span>
            {history.length > 0 && (
              <Badge variant="outline" className="bg-[#f5a623]/15 text-[#f5a623] border-[#f5a623]/30 px-2 py-0.5 rounded-full font-syne font-semibold">
                {history.length}
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            {history.length > 0 && (
              <Button variant="outline" size="sm" onClick={clearHistory}
                className="h-7 text-xs flex items-center gap-1.5 text-[#ff6b8a] bg-[#ff6b8a]/10 border-[#ff6b8a]/20 hover:bg-[#ff6b8a]/20 hover:text-[#ff6b8a]">
                <Trash2 size={11} />
                Clear all
              </Button>
            )}
            <Button variant="ghost" size="icon" onClick={onClose} className="h-7 w-7 text-muted-foreground hover:bg-muted">
              <X size={14} />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {history.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 text-center">
              <div className="text-4xl mb-3 opacity-30">🪶</div>
              <p className="text-sm text-muted-foreground">No analyses yet</p>
              <p className="text-xs mt-1 text-muted-foreground">Completed analyses will appear here</p>
            </div>
          ) : (
            history.map((entry) => {
              const hc = healthColor(entry.analysis.healthStatus.score);
              return (
                <Card key={entry.id}
                  className="overflow-hidden cursor-pointer transition-all hover:scale-[1.01] group border-border bg-card"
                  onClick={() => { onSelectEntry(entry); onClose(); }}>
                  <CardContent className="p-0">
                    <div className="flex gap-3 p-3">
                      {/* Thumbnail */}
                      <div className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border border-border">
                        <img src={entry.imagePreview} alt="Chicken" className="w-full h-full object-cover" />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-0.5">
                          <div className="min-w-0 flex-1">
                            <p className="font-syne font-700 text-sm truncate text-primary">
                              {entry.analysis.breed.value}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {entry.analysis.sex.value} · {entry.analysis.age.stage}
                            </p>
                          </div>
                          <ChevronRight size={14} className="flex-shrink-0 mt-0.5 opacity-0 group-hover:opacity-60 transition-opacity text-muted-foreground" />
                        </div>

                        {/* Inline note */}
                        <NoteEditor entryId={entry.id} note={entry.note} />

                        {/* Health bar */}
                        <div className="flex items-center gap-2 mt-2">
                          <Progress value={entry.analysis.healthStatus.score} className="h-1 flex-1">
                            <ProgressTrack className="bg-border h-1 rounded-full overflow-hidden w-full relative">
                              <ProgressIndicator
                                className="h-full rounded-full"
                                style={{ background: hc, width: `${entry.analysis.healthStatus.score}%` }}
                              />
                            </ProgressTrack>
                          </Progress>
                          <span className="text-xs font-bold flex-shrink-0 font-syne" style={{ color: hc }}>
                            {entry.analysis.healthStatus.score}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between px-3 py-2 border-t border-border bg-black/20">
                      <span className="text-xs text-muted-foreground">{timeAgo(entry.timestamp)}</span>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs px-2 py-0.5 rounded-full bg-[#00d4b4]/10 text-[#00d4b4] border-[#00d4b4]/20 uppercase">
                          {entry.analysis.healthStatus.overall}
                        </Badge>
                        <Button variant="ghost" size="icon"
                          onClick={(e) => { e.stopPropagation(); removeEntry(entry.id); }}
                          className="h-6 w-6 opacity-0 group-hover:opacity-60 hover:!opacity-100 text-[#ff6b8a] hover:bg-transparent hover:text-[#ff6b8a]">
                          <X size={11} />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>

        {/* Footer hint */}
        {history.length > 0 && (
          <div className="px-5 py-3 border-t border-border bg-secondary/50">
            <p className="text-xs text-center text-muted-foreground">
              Click any entry to view full report · Click pencil to add notes
            </p>
          </div>
        )}
      </div>
    </>
  );
}
