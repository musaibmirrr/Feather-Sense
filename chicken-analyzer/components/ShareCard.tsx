'use client';

import { useRef, useState } from 'react';
import { Download, Copy, Check, X, Share2 } from 'lucide-react';
import type { AnalysisData } from '@/app/page';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress, ProgressTrack, ProgressIndicator } from '@/components/ui/progress';

type Props = {
  analysis: AnalysisData;
  imagePreview: string;
  onClose: () => void;
};

const healthColor = (score: number) => {
  if (score >= 80) return '#34d399';
  if (score >= 60) return '#f5a623';
  if (score >= 40) return '#fb923c';
  return '#ff6b8a';
};

export default function ShareCard({ analysis, imagePreview, onClose }: Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const hColor = healthColor(analysis.healthStatus.score);

  const handleCopySummary = () => {
    const text = `🐔 PoultryAI Analysis\nBreed: ${analysis.breed.value}\nSex: ${analysis.sex.value}\nAge: ${analysis.age.stage}\nHealth Score: ${analysis.healthStatus.score}/100 (${analysis.healthStatus.overall})\n\n${analysis.summary}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadCard = () => {
    // Create a canvas-based export
    const canvas = document.createElement('canvas');
    const scale = 2;
    canvas.width = 600 * scale;
    canvas.height = 420 * scale;
    const ctx = canvas.getContext('2d')!;
    ctx.scale(scale, scale);

    // Background
    ctx.fillStyle = '#0f1217';
    ctx.fillRect(0, 0, 600, 420);

    // Top gradient bar
    const grad = ctx.createLinearGradient(0, 0, 600, 0);
    grad.addColorStop(0, '#f5a623');
    grad.addColorStop(1, '#00d4b4');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 600, 3);

    // Border
    ctx.strokeStyle = '#1e2d3d';
    ctx.lineWidth = 1;
    ctx.strokeRect(0, 0, 600, 420);

    // Image (left panel)
    const img = new Image();
    img.onload = () => {
      // Draw image with cover fit
      const iW = 200, iH = 420;
      const imgAR = img.width / img.height;
      const boxAR = iW / iH;
      let sw = img.width, sh = img.height, sx = 0, sy = 0;
      if (imgAR > boxAR) { sw = sh * boxAR; sx = (img.width - sw) / 2; }
      else { sh = sw / boxAR; sy = (img.height - sh) / 2; }
      ctx.drawImage(img, sx, sy, sw, sh, 0, 3, iW, iH - 3);

      // Overlay gradient on image
      const imgGrad = ctx.createLinearGradient(0, 0, iW, 0);
      imgGrad.addColorStop(0.6, 'transparent');
      imgGrad.addColorStop(1, '#0f1217');
      ctx.fillStyle = imgGrad;
      ctx.fillRect(0, 0, iW, iH);

      // PoultryAI label
      ctx.fillStyle = '#4a5d75';
      ctx.font = '500 10px sans-serif';
      ctx.fillText('POULTRYAI REPORT', 220, 28);

      // Breed
      ctx.fillStyle = '#e8edf5';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText(analysis.breed.value, 220, 58);

      // Divider
      ctx.strokeStyle = '#1e2d3d';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(220, 70); ctx.lineTo(580, 70); ctx.stroke();

      // Sex / Age / Stage chips
      const chips = [
        analysis.sex.value,
        analysis.age.stage,
        analysis.age.value,
      ];
      let cx = 220;
      chips.forEach(chip => {
        ctx.fillStyle = 'rgba(245,166,35,0.12)';
        const tw = ctx.measureText(chip).width;
        roundRect(ctx, cx, 78, tw + 16, 20, 4);
        ctx.fill();
        ctx.fillStyle = '#f5a623';
        ctx.font = '600 10px sans-serif';
        ctx.fillText(chip, cx + 8, 92);
        cx += tw + 24;
      });

      // Health score
      ctx.fillStyle = '#4a5d75';
      ctx.font = '500 10px sans-serif';
      ctx.fillText('HEALTH SCORE', 220, 128);

      ctx.fillStyle = hColor;
      ctx.font = 'bold 36px sans-serif';
      ctx.fillText(`${analysis.healthStatus.score}`, 220, 165);

      ctx.fillStyle = '#4a5d75';
      ctx.font = '500 12px sans-serif';
      ctx.fillText('/100', 220 + ctx.measureText(`${analysis.healthStatus.score}`).width + 4, 165);

      // Health bar bg
      ctx.fillStyle = '#1e2d3d';
      roundRect(ctx, 220, 175, 340, 6, 3);
      ctx.fill();
      // Health bar fill
      const barGrad = ctx.createLinearGradient(220, 0, 220 + 340 * (analysis.healthStatus.score / 100), 0);
      barGrad.addColorStop(0, hColor + '80');
      barGrad.addColorStop(1, hColor);
      ctx.fillStyle = barGrad;
      roundRect(ctx, 220, 175, 340 * (analysis.healthStatus.score / 100), 6, 3);
      ctx.fill();

      // Overall badge
      ctx.fillStyle = hColor + '20';
      roundRect(ctx, 220, 195, 80, 18, 4);
      ctx.fill();
      ctx.fillStyle = hColor;
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText(analysis.healthStatus.overall.toUpperCase(), 228, 208);

      // Summary
      ctx.fillStyle = '#8a9bb5';
      ctx.font = '400 11px sans-serif';
      const words = analysis.summary.split(' ');
      let line = '', lineY = 240;
      words.forEach(word => {
        const test = line + word + ' ';
        if (ctx.measureText(test).width > 348 && line !== '') {
          ctx.fillText(line, 220, lineY);
          line = word + ' ';
          lineY += 16;
        } else { line = test; }
      });
      ctx.fillText(line, 220, lineY);

      // Footer
      ctx.fillStyle = '#1e2d3d';
      ctx.fillRect(0, 395, 600, 25);
      ctx.fillStyle = '#4a5d75';
      ctx.font = '400 10px sans-serif';
      ctx.fillText('🐔 PoultryAI · AI-Powered Poultry Analysis', 16, 411);
      ctx.fillText(new Date().toLocaleDateString(), 540, 411);

      // Download
      const link = document.createElement('a');
      link.download = `poultryai-${analysis.breed.value.replace(/\s+/g, '-').toLowerCase()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
    img.src = imagePreview;
  };

  function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a0c0f]/85 backdrop-blur-md">
      <Card className="w-full max-w-lg border-border bg-card shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-card">
          <div className="flex items-center gap-2">
            <Share2 size={14} className="text-[#f5a623]" />
            <span className="font-syne font-700 text-sm text-primary">Export & Share</span>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-7 w-7 text-muted-foreground hover:bg-muted">
            <X size={14} />
          </Button>
        </div>

        {/* Preview Card */}
        <div ref={cardRef} className="mx-5 mt-5 rounded-xl overflow-hidden border border-border bg-secondary">
          {/* Gradient top bar */}
          <div className="h-1 bg-gradient-to-r from-[#f5a623] to-[#00d4b4]" />

          <div className="flex gap-4 p-4">
            {/* Image */}
            <div className="flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden border border-border">
              <img src={imagePreview} alt="Chicken" className="w-full h-full object-cover" />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="text-xs mb-1 text-muted-foreground font-syne tracking-widest uppercase">POULTRYAI REPORT</p>
              <h3 className="font-syne font-800 text-lg leading-tight mb-2 text-primary">
                {analysis.breed.value}
              </h3>
              <div className="flex flex-wrap gap-1.5 mb-3">
                <Badge variant="outline" className="bg-[#f5a623]/10 text-[#f5a623] border-[#f5a623]/25 uppercase text-[10px] font-syne font-semibold">{analysis.sex.value}</Badge>
                <Badge variant="outline" className="bg-[#00d4b4]/10 text-[#00d4b4] border-[#00d4b4]/25 uppercase text-[10px] font-syne font-semibold">{analysis.age.stage}</Badge>
                <Badge variant="outline" className="bg-[#4a90e2]/10 text-[#4a90e2] border-[#4a90e2]/25 uppercase text-[10px] font-syne font-semibold">{analysis.age.value}</Badge>
              </div>
              {/* Health */}
              <div className="flex items-center gap-3">
                 <Progress value={analysis.healthStatus.score} className="h-1.5 flex-1">
                   <ProgressTrack className="bg-border h-1.5 rounded-full overflow-hidden w-full relative">
                      <ProgressIndicator
                        className="h-full rounded-full"
                        style={{ background: hColor, width: `${analysis.healthStatus.score}%` }}
                      />
                   </ProgressTrack>
                 </Progress>
                <span className="text-xs font-bold flex-shrink-0 font-syne" style={{ color: hColor }}>
                  {analysis.healthStatus.score}/100
                </span>
                <Badge variant="outline" className="text-xs px-1.5 py-0.5 rounded uppercase font-syne border-none" style={{ background: hColor + '20', color: hColor }}>
                  {analysis.healthStatus.overall}
                </Badge>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="px-4 pb-4">
            <p className="text-xs text-muted-foreground italic leading-relaxed">
              {analysis.summary}
            </p>
          </div>

          {/* Footer strip */}
          <div className="px-4 py-2 flex justify-between border-t border-border bg-black/30">
            <span className="text-xs text-muted-foreground">🐔 PoultryAI</span>
            <span className="text-xs text-muted-foreground">{new Date().toLocaleDateString()}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="p-5 grid grid-cols-2 gap-3">
          <Button
            onClick={handleDownloadCard}
            className="flex items-center justify-center gap-2 bg-gradient-to-br from-[#f5a623] to-[#c47d10] text-[#0a0c0f] hover:opacity-90 font-semibold"
          >
            <Download size={14} />
            Download PNG
          </Button>
          <Button
            variant="outline"
            onClick={handleCopySummary}
            className="flex items-center justify-center gap-2 bg-muted border-border text-primary hover:bg-muted/80 font-semibold"
          >
            {copied ? <Check size={14} className="text-[#34d399]" /> : <Copy size={14} />}
            {copied ? 'Copied!' : 'Copy Text'}
          </Button>
        </div>
      </Card>
    </div>
  );
}
