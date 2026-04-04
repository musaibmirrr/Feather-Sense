'use client';

import { useState, useRef, useCallback } from 'react';
import { X, Upload, Zap, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { AnalysisData } from '@/app/page';

type FlockItem = {
  id: string;
  imagePreview: string;
  imageBase64: string;
  mimeType: string;
  status: 'pending' | 'analyzing' | 'done' | 'error';
  analysis?: AnalysisData;
  error?: string;
};

type Props = {
  onClose: () => void;
};

const healthColor = (score: number) => {
  if (score >= 80) return '#34d399';
  if (score >= 60) return '#f5a623';
  if (score >= 40) return '#fb923c';
  return '#ff6b8a';
};

export default function FlockMode({ onClose }: Props) {
  const [items, setItems] = useState<FlockItem[]>([]);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const addFiles = useCallback((files: FileList | File[]) => {
    const arr = Array.from(files).filter(f => f.type.startsWith('image/')).slice(0, 10 - items.length);
    arr.forEach(file => {
      const reader = new FileReader();
      reader.onload = e => {
        const result = e.target?.result as string;
        setItems(prev => [...prev, {
          id: Date.now().toString() + Math.random(),
          imagePreview: result,
          imageBase64: result.split(',')[1],
          mimeType: file.type,
          status: 'pending',
        }]);
      };
      reader.readAsDataURL(file);
    });
  }, [items.length]);

  const runFlockAnalysis = async () => {
    setRunning(true);
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (item.status !== 'pending') continue;
      setItems(prev => prev.map((it, idx) => idx === i ? { ...it, status: 'analyzing' } : it));
      try {
        const res = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ imageBase64: item.imageBase64, mimeType: item.mimeType }),
        });
        const data = await res.json();
        if (data.error) throw new Error(data.error);
        setItems(prev => prev.map((it, idx) => idx === i ? { ...it, status: 'done', analysis: data.analysis } : it));
      } catch (e) {
        setItems(prev => prev.map((it, idx) =>
          idx === i ? { ...it, status: 'error', error: e instanceof Error ? e.message : 'Failed' } : it));
      }
    }
    setRunning(false);
    setDone(true);
  };

  // Compute flock summary
  const doneItems = items.filter(i => i.status === 'done' && i.analysis?.isChicken);
  const males = doneItems.filter(i => i.analysis?.sex.value === 'Male').length;
  const females = doneItems.filter(i => i.analysis?.sex.value === 'Female').length;
  const avgHealth = doneItems.length
    ? Math.round(doneItems.reduce((sum, i) => sum + (i.analysis?.healthStatus.score ?? 0), 0) / doneItems.length)
    : 0;
  const breedCounts = doneItems.reduce<Record<string, number>>((acc, i) => {
    const b = i.analysis?.breed.value ?? 'Unknown';
    acc[b] = (acc[b] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-8 overflow-y-auto"
      style={{ background: 'rgba(10,12,15,0.85)', backdropFilter: 'blur(12px)' }}>
      <div className="w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl mb-8"
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border-accent)' }}>

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b"
          style={{ borderColor: 'var(--border-accent)', background: 'var(--bg-secondary)' }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-base"
              style={{ background: 'rgba(0,212,180,0.15)', border: '1px solid rgba(0,212,180,0.3)' }}>
              🐓
            </div>
            <div>
              <p className="text-xs font-semibold tracking-widest font-syne" style={{ color: 'var(--accent-teal)' }}>
                FLOCK MODE
              </p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Analyze up to 10 chickens at once
              </p>
            </div>
          </div>
          <button onClick={onClose} className="w-7 h-7 rounded-lg flex items-center justify-center hover:opacity-80"
            style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--text-muted)' }}>
            <X size={14} />
          </button>
        </div>

        <div className="p-6">
          {/* Upload area */}
          {!done && (
            <div
              className="border-2 border-dashed rounded-xl p-8 flex flex-col items-center gap-3 mb-6 cursor-pointer transition-all hover:border-[#00d4b4] hover:shadow-[0_0_30px_rgba(0,212,180,0.1)]"
              style={{ borderColor: 'var(--border-accent)' }}
              onClick={() => inputRef.current?.click()}
              onDragOver={e => e.preventDefault()}
              onDrop={e => { e.preventDefault(); addFiles(e.dataTransfer.files); }}>
              <input ref={inputRef} type="file" accept="image/*" multiple className="hidden"
                onChange={e => e.target.files && addFiles(e.target.files)} />
              <Upload size={28} style={{ color: 'var(--accent-teal)' }} />
              <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                Drop up to {10 - items.length} more images
              </p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {items.length}/10 added
              </p>
            </div>
          )}

          {/* Image grid */}
          {items.length > 0 && (
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-3 mb-6">
              {items.map((item, i) => (
                <div key={item.id} className="relative rounded-xl overflow-hidden aspect-square border"
                  style={{ borderColor: 'var(--border-accent)' }}>
                  <img src={item.imagePreview} alt={`Bird ${i + 1}`} className="w-full h-full object-cover" />
                  {/* Status overlay */}
                  {item.status === 'analyzing' && (
                    <div className="absolute inset-0 flex items-center justify-center"
                      style={{ background: 'rgba(0,0,0,0.6)' }}>
                      <div className="w-5 h-5 rounded-full border-2 border-t-transparent animate-spin"
                        style={{ borderColor: 'var(--accent-teal)', borderTopColor: 'transparent' }} />
                    </div>
                  )}
                  {item.status === 'done' && item.analysis && (
                    <div className="absolute bottom-0 left-0 right-0 px-1.5 py-1 text-[10px] font-bold font-syne text-center"
                      style={{ background: `${healthColor(item.analysis.healthStatus.score)}dd` }}>
                      {item.analysis.sex.value[0]} · {item.analysis.healthStatus.score}
                    </div>
                  )}
                  {item.status === 'error' && (
                    <div className="absolute inset-0 flex items-center justify-center"
                      style={{ background: 'rgba(255,107,138,0.3)' }}>
                      <AlertCircle size={16} style={{ color: '#ff6b8a' }} />
                    </div>
                  )}
                  {!running && !done && (
                    <button
                      className="absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px]"
                      style={{ background: 'rgba(255,107,138,0.8)' }}
                      onClick={() => setItems(prev => prev.filter((_, idx) => idx !== i))}>
                      <X size={10} color="white" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Flock Summary (shown after done) */}
          {done && doneItems.length > 0 && (
            <Card className="border-border bg-card mb-6">
              <CardContent className="p-5">
                <p className="text-xs font-semibold tracking-widest text-muted-foreground font-syne mb-4">
                  FLOCK SUMMARY
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                  {[
                    { label: 'Total Analyzed', value: doneItems.length, color: 'var(--text-primary)' },
                    { label: 'Males (♂)', value: males, color: '#4a90e2' },
                    { label: 'Females (♀)', value: females, color: '#ff6b8a' },
                    { label: 'Avg Health', value: `${avgHealth}/100`, color: healthColor(avgHealth) },
                  ].map(({ label, value, color }) => (
                    <div key={label} className="p-3 rounded-xl text-center"
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-accent)' }}>
                      <p className="font-syne font-bold text-xl" style={{ color }}>{value}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
                    </div>
                  ))}
                </div>

                {/* Breed breakdown */}
                {Object.keys(breedCounts).length > 0 && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-2">Breed Breakdown</p>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(breedCounts).map(([breed, count]) => (
                        <Badge key={breed} variant="outline"
                          className="bg-[#f5a623]/10 text-[#f5a623] border-[#f5a623]/25 font-syne text-xs">
                          {breed} × {count}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose}
              className="flex-1 text-muted-foreground border-border hover:bg-muted">
              {done ? 'Close' : 'Cancel'}
            </Button>
            {!done && (
              <Button
                onClick={runFlockAnalysis}
                disabled={items.length === 0 || running}
                className="flex-2 flex items-center justify-center gap-2 px-8 font-syne font-bold disabled:opacity-50"
                style={{
                  background: 'linear-gradient(135deg, #00d4b4, #00a088)',
                  color: '#0a0c0f',
                }}>
                <Zap size={14} fill="currentColor" />
                {running ? `Analyzing ${items.filter(i => i.status === 'done' || i.status === 'error').length}/${items.length}…` : `Analyze Flock (${items.length})`}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
