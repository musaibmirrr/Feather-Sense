'use client';

import { useState, useRef, useCallback } from 'react';
import { Upload, X, Zap, Image as ImageIcon, AlertCircle, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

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
  const cameraRef = useRef<HTMLInputElement>(null);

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
          <Card
            className={`upload-zone cursor-pointer relative overflow-hidden bg-card border-border border-dashed border-2 hover:border-[#f5a623] hover:shadow-[0_0_40px_rgba(245,166,35,0.15)] transition-all ${isDragging ? 'border-[#f5a623] shadow-[0_0_40px_rgba(245,166,35,0.15)]' : ''}`}
            style={{ minHeight: '380px' }}
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
          >
            <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
            <input ref={cameraRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFileChange} />

            <CardContent className="flex flex-col items-center justify-center h-full py-16 px-8">
              {/* Icon */}
              <div className="relative mb-6">
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center bg-gradient-to-br from-[#f5a623]/15 to-[#f5a623]/5 border border-[#f5a623]/30">
                  <Upload size={32} className="text-[#f5a623]" strokeWidth={1.5} />
                </div>
                {isDragging && (
                  <div className="absolute inset-0 rounded-2xl animate-ping border-2 border-[#f5a623]" />
                )}
              </div>

              <h3 className="font-syne text-xl font-700 mb-2 text-primary">
                {isDragging ? 'Drop your image here' : 'Upload Chicken Image'}
              </h3>
              <p className="text-sm mb-6 text-center max-w-sm text-muted-foreground leading-relaxed">
                Drag & drop or click to browse. Supports JPG, PNG, WEBP, GIF. For best results, use a clear, well-lit photo.
              </p>

              <div className="flex items-center gap-3 flex-wrap justify-center">
                <Badge variant="outline" className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-gradient-to-br from-[#f5a623]/15 to-[#f5a623]/5 border-[#f5a623]/40 text-[#f5a623]">
                  <ImageIcon size={16} />
                  Choose Image
                </Badge>
                <Badge
                  variant="outline"
                  className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#00d4b4]/10 border-[#00d4b4]/40 text-[#00d4b4] cursor-pointer"
                  onClick={(e) => { e.stopPropagation(); cameraRef.current?.click(); }}>
                  <Camera size={15} />
                  Take Photo
                </Badge>
              </div>

              {/* Tips */}
              <div className="mt-8 grid grid-cols-3 gap-4 w-full max-w-lg">
                {[
                  { icon: '🎯', text: 'Clear, focused shot' },
                  { icon: '💡', text: 'Good lighting' },
                  { icon: '🔍', text: 'Whole body visible' },
                ].map((tip) => (
                  <div key={tip.text} className="flex flex-col items-center gap-2 p-3 rounded-xl text-center bg-white/5 border border-border">
                    <span className="text-xl">{tip.icon}</span>
                    <span className="text-xs text-muted-foreground">{tip.text}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Image Preview */}
          <div className="lg:col-span-3">
            <Card className="overflow-hidden relative group border-border bg-card">
              {/* Header bar */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-secondary/50">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                </div>
                <span className="text-xs font-medium text-muted-foreground font-syne tracking-widest uppercase">
                  IMAGE PREVIEW
                </span>
                <Button variant="ghost" size="sm" onClick={onReset} className="h-7 text-xs flex items-center gap-1.5 text-muted-foreground bg-[#ff6b8a]/10 border border-[#ff6b8a]/20 hover:bg-[#ff6b8a]/20 hover:text-[#ff6b8a]">
                  <X size={12} />
                  Remove
                </Button>
              </div>

              {/* Image */}
              <div className="relative overflow-hidden max-h-[400px]">
                <img src={imagePreview} alt="Uploaded chicken" className="w-full object-contain max-h-[400px]" />
                {/* Corner markers */}
                {['top-2 left-2', 'top-2 right-2', 'bottom-2 left-2', 'bottom-2 right-2'].map((pos) => (
                  <div key={pos} className={`absolute ${pos} w-4 h-4 border-2 border-[#f5a623]/60`}
                    style={{
                      borderRight: pos.includes('left') ? 'none' : undefined,
                      borderLeft: pos.includes('right') ? 'none' : undefined,
                      borderBottom: pos.includes('top') ? 'none' : undefined,
                      borderTop: pos.includes('bottom') ? 'none' : undefined,
                    }} />
                ))}
              </div>
            </Card>
          </div>

          {/* Action Panel */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {/* Ready to analyze card */}
            <Card className="flex-1 border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-[#00d4b4] animate-pulse" />
                  <span className="text-xs font-semibold tracking-widest text-muted-foreground font-syne">
                    READY TO ANALYZE
                  </span>
                </div>

                <h3 className="font-syne font-800 text-xl mb-3 text-primary">
                  Image Ready
                </h3>
                <p className="text-sm mb-5 text-muted-foreground leading-relaxed">
                  Answer a few quick questions to help the AI analyze more accurately — or skip straight to analysis.
                </p>

                {/* What we'll analyze */}
                <div className="space-y-2 mb-5">
                  {[
                    { icon: '⚧', label: 'Sex Determination', color: '#ff6b8a' },
                    { icon: '🧬', label: 'Breed Identification', color: '#f5a623' },
                    { icon: '📅', label: 'Age Estimation', color: '#4a90e2' },
                    { icon: '🏥', label: 'Health Assessment', color: '#00d4b4' },
                    { icon: '🔬', label: 'Physical Traits', color: '#a78bfa' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3 p-2.5 rounded-lg bg-white/5 border border-border">
                      <span className="text-sm">{item.icon}</span>
                      <span className="text-sm text-secondary-foreground">{item.label}</span>
                      <div className="ml-auto w-1.5 h-1.5 rounded-full" style={{ background: item.color }} />
                    </div>
                  ))}
                </div>

                <Button
                  onClick={onAnalyze}
                  disabled={analyzing}
                  className="w-full flex items-center justify-center gap-2 py-6 rounded-xl font-syne font-bold text-sm bg-gradient-to-br from-[#f5a623] to-[#c47d10] text-[#0a0c0f] shadow-[0_4px_20px_rgba(245,166,35,0.3)] hover:opacity-90 active:scale-[0.98] transition-all tracking-wider disabled:opacity-50"
                >
                  <Zap size={16} fill="currentColor" />
                  START WIZARD
                </Button>
              </CardContent>
            </Card>

            {/* Error */}
            {error && (
              <Card className="bg-[#ff6b8a]/10 border-[#ff6b8a]/30">
                <CardContent className="p-4 flex items-start gap-3">
                  <AlertCircle size={16} className="text-[#ff6b8a] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold mb-1 text-[#ff6b8a]">Analysis Error</p>
                    <p className="text-xs text-secondary-foreground leading-relaxed">{error}</p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Change image */}
            <Button
              variant="outline"
              onClick={() => { onReset(); }}
              className="w-full py-5 rounded-xl text-sm font-medium text-muted-foreground bg-card border-border hover:bg-muted transition-all"
            >
              Upload Different Image
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
