'use client';

import { useRef, useState, useCallback } from 'react';
import { Upload, X, Zap, Image as ImageIcon, AlertCircle } from 'lucide-react';

type Props = {
  imagePreview: string | null;
  onImageSelected: (file: File) => void;
  onAnalyze: () => void;
  onReset: () => void;
  analyzing: boolean;
  error: string | null;
};

export default function UploadZone({ imagePreview, onImageSelected, onAnalyze, onReset, analyzing, error }: Props) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      onImageSelected(file);
    }
  }, [onImageSelected]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onImageSelected(file);
  };

  return (
    <div className="mt-8">
      {!imagePreview ? (
        <div>
          {/* Empty upload state */}
          <div
            className={`upload-zone rounded-2xl cursor-pointer relative overflow-hidden ${isDragging ? 'drag-over' : ''}`}
            style={{ minHeight: '380px' }}
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
          >
            <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />

            <div className="flex flex-col items-center justify-center h-full py-16 px-8">
              {/* Icon */}
              <div className="relative mb-6">
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, rgba(245,166,35,0.12), rgba(245,166,35,0.04))', border: '1px solid rgba(245,166,35,0.25)' }}>
                  <Upload size={32} style={{ color: 'var(--accent-amber)' }} strokeWidth={1.5} />
                </div>
                {isDragging && (
                  <div className="absolute inset-0 rounded-2xl pulse-ring"
                    style={{ border: '2px solid var(--accent-amber)' }} />
                )}
              </div>

              <h3 className="font-syne text-xl font-700 mb-2" style={{ color: 'var(--text-primary)', fontWeight: 700 }}>
                {isDragging ? 'Drop your image here' : 'Upload Chicken Image'}
              </h3>
              <p className="text-sm mb-6 text-center max-w-sm" style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Drag & drop or click to browse. Supports JPG, PNG, WEBP, GIF. For best results, use a clear, well-lit photo.
              </p>

              <div className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
                style={{ background: 'linear-gradient(135deg, rgba(245,166,35,0.15), rgba(245,166,35,0.08))', border: '1px solid rgba(245,166,35,0.35)', color: 'var(--accent-amber)' }}>
                <ImageIcon size={16} />
                Choose Image
              </div>

              {/* Tips */}
              <div className="mt-8 grid grid-cols-3 gap-4 w-full max-w-lg">
                {[
                  { icon: '🎯', text: 'Clear, focused shot' },
                  { icon: '💡', text: 'Good lighting' },
                  { icon: '🔍', text: 'Whole body visible' },
                ].map((tip) => (
                  <div key={tip.text} className="flex flex-col items-center gap-2 p-3 rounded-xl text-center"
                    style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)' }}>
                    <span className="text-xl">{tip.icon}</span>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{tip.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Image Preview */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl overflow-hidden relative group"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              {/* Header bar */}
              <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: '1px solid var(--border)' }}>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#ff5f56' }} />
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#ffbd2e' }} />
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#27c93f' }} />
                </div>
                <span className="text-xs font-medium" style={{ color: 'var(--text-muted)', fontFamily: 'Syne, sans-serif' }}>
                  IMAGE PREVIEW
                </span>
                <button onClick={onReset} className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg transition-all hover:opacity-80"
                  style={{ color: 'var(--text-muted)', background: 'rgba(255,107,138,0.08)', border: '1px solid rgba(255,107,138,0.2)' }}>
                  <X size={12} />
                  Remove
                </button>
              </div>

              {/* Image */}
              <div className="relative" style={{ maxHeight: '400px', overflow: 'hidden' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imagePreview} alt="Uploaded chicken" className="w-full object-contain" style={{ maxHeight: '400px' }} />
                {/* Corner markers */}
                {['top-2 left-2', 'top-2 right-2', 'bottom-2 left-2', 'bottom-2 right-2'].map((pos) => (
                  <div key={pos} className={`absolute ${pos} w-4 h-4`}
                    style={{ border: '2px solid var(--accent-amber)', opacity: 0.6,
                      borderRight: pos.includes('left') ? 'none' : undefined,
                      borderLeft: pos.includes('right') ? 'none' : undefined,
                      borderBottom: pos.includes('top') ? 'none' : undefined,
                      borderTop: pos.includes('bottom') ? 'none' : undefined,
                    }} />
                ))}
              </div>
            </div>
          </div>

          {/* Action Panel */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {/* Ready to analyze card */}
            <div className="rounded-2xl p-6 flex-1" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full status-dot" style={{ background: 'var(--accent-teal)' }} />
                <span className="text-xs font-semibold tracking-widest" style={{ color: 'var(--text-muted)', fontFamily: 'Syne, sans-serif' }}>
                  READY TO ANALYZE
                </span>
              </div>

              <h3 className="font-syne font-800 text-xl mb-3" style={{ color: 'var(--text-primary)', fontWeight: 800 }}>
                AI Analysis Ready
              </h3>
              <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                Our vision model will analyze the image and provide detailed insights about your chicken.
              </p>

              {/* What we'll analyze */}
              <div className="space-y-2.5 mb-6">
                {[
                  { icon: '⚧', label: 'Sex Determination', color: 'var(--accent-rose)' },
                  { icon: '🧬', label: 'Breed Identification', color: 'var(--accent-amber)' },
                  { icon: '📅', label: 'Age Estimation', color: 'var(--accent-blue)' },
                  { icon: '🏥', label: 'Health Assessment', color: 'var(--accent-teal)' },
                  { icon: '🔬', label: 'Physical Traits', color: '#a78bfa' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 p-2.5 rounded-lg"
                    style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)' }}>
                    <span className="text-sm">{item.icon}</span>
                    <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{item.label}</span>
                    <div className="ml-auto w-1.5 h-1.5 rounded-full" style={{ background: item.color }} />
                  </div>
                ))}
              </div>

              <button
                onClick={onAnalyze}
                disabled={analyzing}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-syne font-700 text-sm transition-all active:scale-95 disabled:opacity-50"
                style={{
                  background: 'linear-gradient(135deg, var(--accent-amber), var(--accent-amber-dim))',
                  color: '#0a0c0f',
                  fontWeight: 700,
                  boxShadow: '0 4px 20px rgba(245,166,35,0.3)',
                  letterSpacing: '0.04em',
                }}
              >
                <Zap size={16} fill="currentColor" />
                RUN ANALYSIS
              </button>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-xl p-4 flex items-start gap-3"
                style={{ background: 'rgba(255,107,138,0.08)', border: '1px solid rgba(255,107,138,0.25)' }}>
                <AlertCircle size={16} style={{ color: 'var(--accent-rose)', flexShrink: 0, marginTop: 2 }} />
                <div>
                  <p className="text-sm font-semibold mb-1" style={{ color: 'var(--accent-rose)' }}>Analysis Error</p>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>{error}</p>
                </div>
              </div>
            )}

            {/* Change image */}
            <button
              onClick={() => { onReset(); }}
              className="w-full py-2.5 rounded-xl text-sm font-medium transition-all hover:opacity-80"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}
            >
              Upload Different Image
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
