'use client';

import { useState } from 'react';
import { RotateCcw, ShieldCheck, AlertTriangle, Info, Share2, ArrowLeftRight, FileDown } from 'lucide-react';
import ConfidenceRing from './ConfidenceRing';
import ShareCard from './ShareCard';
import CompareMode from './CompareMode';
import { BreedEncyclopediaCard, EggCalendar, SexConfidenceDisclaimer, BreedConfidenceDisclaimer } from './BreedInsights';
import type { AnalysisData } from '@/app/page';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress, ProgressTrack, ProgressIndicator } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';

type Props = {
  analysis: AnalysisData;
  imagePreview: string;
  onReset: () => void;
};

const healthColor = (score: number) => {
  if (score >= 80) return '#34d399';
  if (score >= 60) return '#f5a623';
  if (score >= 40) return '#fb923c';
  return '#ff6b8a';
};

const statusColor = (status: string) => {
  if (status === 'Healthy') return { bg: 'rgba(52,211,153,0.1)', border: 'rgba(52,211,153,0.25)', text: '#34d399' };
  if (status === 'Moderate') return { bg: 'rgba(245,166,35,0.1)', border: 'rgba(245,166,35,0.25)', text: '#f5a623' };
  return { bg: 'rgba(255,107,138,0.1)', border: 'rgba(255,107,138,0.25)', text: '#ff6b8a' };
};

const overallColor = (overall: string) => {
  if (overall === 'Excellent') return '#34d399';
  if (overall === 'Good') return '#4ade80';
  if (overall === 'Fair') return '#f5a623';
  if (overall === 'Poor') return '#fb923c';
  return '#ff6b8a';
};

function handlePdfExport(analysis: AnalysisData, imagePreview: string) {
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Feather Sense Report — ${analysis.breed.value}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: system-ui, sans-serif; background: #fff; color: #1a1a1a; padding: 40px; }
    .header { display: flex; align-items: center; gap: 16px; border-bottom: 2px solid #f5a623; padding-bottom: 16px; margin-bottom: 28px; }
    .logo { font-size: 28px; }
    .brand { font-size: 22px; font-weight: 800; color: #c47d10; }
    .sub { font-size: 11px; color: #888; text-transform: uppercase; letter-spacing: 2px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; margin-bottom: 20px; }
    .card { border: 1px solid #e5e7eb; border-radius: 10px; padding: 16px; }
    .card-label { font-size: 10px; text-transform: uppercase; letter-spacing: 1.5px; color: #888; margin-bottom: 6px; font-weight: 600; }
    .card-value { font-size: 18px; font-weight: 800; color: #1a1a1a; }
    .card-sub { font-size: 11px; color: #666; margin-top: 4px; }
    .image-row { display: flex; gap: 20px; margin-bottom: 20px; }
    .chicken-img { width: 200px; height: 200px; object-fit: cover; border-radius: 12px; border: 1px solid #e5e7eb; }
    .summary-box { flex: 1; border: 1px solid #e5e7eb; border-radius: 10px; padding: 16px; }
    h2 { font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #888; margin-bottom: 10px; }
    .indicators { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 16px 0; }
    .ind { border: 1px solid #e5e7eb; border-radius: 8px; padding: 10px; }
    .ind-label { font-size: 10px; font-weight: 700; color: #888; }
    .ind-note { font-size: 11px; color: #444; margin-top: 3px; }
    ul { padding-left: 16px; }
    li { font-size: 12px; color: #444; margin-bottom: 4px; }
    .footer { margin-top: 32px; padding-top: 16px; border-top: 1px solid #e5e7eb; font-size: 10px; color: #999; text-align: center; }
    .health-bar { height: 8px; background: #f0f0f0; border-radius: 4px; margin: 8px 0; overflow: hidden; }
    .health-fill { height: 100%; border-radius: 4px; }
    @media print { body { padding: 20px; } }
  </style>
</head>
<body>
  <div class="header">
    <div class="logo">🪶</div>
    <div>
      <div class="brand">Feather Sense</div>
      <div class="sub">AI Poultry Analysis Report</div>
    </div>
    <div style="margin-left:auto;font-size:11px;color:#888;">${new Date().toLocaleDateString('en-US', { dateStyle: 'long' })}</div>
  </div>

  <div class="image-row">
    <img src="${imagePreview}" class="chicken-img" />
    <div class="summary-box">
      <h2>Summary</h2>
      <p style="font-size:13px;color:#333;line-height:1.6;">${analysis.summary}</p>
    </div>
  </div>

  <div class="grid">
    <div class="card">
      <div class="card-label">Sex</div>
      <div class="card-value">${analysis.sex.value}</div>
      <div class="card-sub">${analysis.sex.confidence}% confidence</div>
      <div class="card-sub" style="margin-top:6px;">${analysis.sex.reasoning}</div>
    </div>
    <div class="card">
      <div class="card-label">Breed</div>
      <div class="card-value" style="font-size:14px;">${analysis.breed.value}</div>
      <div class="card-sub">${analysis.breed.confidence}% confidence</div>
    </div>
    <div class="card">
      <div class="card-label">Age</div>
      <div class="card-value" style="font-size:13px;">${analysis.age.value}</div>
      <div class="card-sub">Stage: ${analysis.age.stage}</div>
    </div>
  </div>

  <div class="card" style="margin-bottom:20px;">
    <h2>Health Assessment — ${analysis.healthStatus.overall} (${analysis.healthStatus.score}/100)</h2>
    <div class="health-bar"><div class="health-fill" style="width:${analysis.healthStatus.score}%;background:#f5a623;"></div></div>
    <div class="indicators">
      ${Object.entries(analysis.healthStatus.indicators).map(([key, ind]) =>
        `<div class="ind"><div class="ind-label">${key}</div><div class="ind-note">${ind.status} — ${ind.note}</div></div>`
      ).join('')}
    </div>
    ${analysis.healthStatus.concerns?.length ? `<h2>Concerns</h2><ul>${analysis.healthStatus.concerns.map(c => `<li>${c}</li>`).join('')}</ul>` : ''}
    ${analysis.healthStatus.recommendations?.length ? `<h2 style="margin-top:12px;">Recommendations</h2><ul>${analysis.healthStatus.recommendations.map(r => `<li>${r}</li>`).join('')}</ul>` : ''}
  </div>

  <div class="card">
    <h2>Physical Traits</h2>
    <ul style="list-style:none;padding:0;">
      <li style="margin-bottom:6px;"><strong>Est. Weight:</strong> ${analysis.physicalTraits.estimatedWeight}</li>
      <li style="margin-bottom:6px;"><strong>Comb Type:</strong> ${analysis.physicalTraits.combType}</li>
      <li style="margin-bottom:6px;"><strong>Plumage:</strong> ${analysis.physicalTraits.featherColor}</li>
      ${analysis.physicalTraits.distinctiveFeatures?.length ? `<li><strong>Distinctive Features:</strong> ${analysis.physicalTraits.distinctiveFeatures.join(', ')}</li>` : ''}
    </ul>
  </div>

  <div class="footer">
    ⚠️ AI analysis is for informational purposes only. For veterinary diagnosis, disease treatment, or breeding decisions, consult a licensed poultry veterinarian.<br/>
    Generated by Feather Sense · feathersense.ai
  </div>
</body>
</html>`;

  printWindow.document.write(html);
  printWindow.document.close();
  printWindow.onload = () => {
    printWindow.focus();
    printWindow.print();
  };
}

export default function AnalysisResults({ analysis, imagePreview, onReset }: Props) {
  const [showShare, setShowShare] = useState(false);
  const [showCompare, setShowCompare] = useState(false);
  const { sex, breed, age, healthStatus, physicalTraits, summary } = analysis;
  const hColor = healthColor(healthStatus.score);

  if (!analysis.isChicken) {
    return (
      <div className="mt-8 fade-in-up">
        <Card className="text-center p-8 border-border bg-card">
          <div className="text-5xl mb-4">🤔</div>
          <h3 className="font-syne text-xl font-800 mb-2">No Chicken Detected</h3>
          <p className="text-sm mb-6 text-muted-foreground">
            The image does not appear to contain a chicken. Please upload a clear photo of a chicken for analysis.
          </p>
          <Button onClick={onReset} variant="default" className="bg-[#f5a623] text-[#0a0c0f] hover:bg-[#c47d10] font-semibold">
            Try Another Image
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="mt-8">
      {/* Top action bar */}
      <div className="flex items-center justify-between mb-6 fade-in-up flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-[#00d4b4]" />
          <span className="font-syne font-700 text-sm tracking-widest text-muted-foreground">
            ANALYSIS COMPLETE
          </span>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Button variant="outline" size="sm"
            onClick={() => handlePdfExport(analysis, imagePreview)}
            className="flex items-center gap-1.5 text-xs text-[#a78bfa] border-[#a78bfa]/20 bg-[#a78bfa]/5 hover:bg-[#a78bfa]/10 hover:text-[#a78bfa]">
            <FileDown size={12} />
            PDF
          </Button>
          <Button variant="outline" size="sm"
            onClick={() => setShowCompare(true)}
            className="flex items-center gap-1.5 text-xs text-[#00d4b4] border-[#00d4b4]/20 bg-[#00d4b4]/5 hover:bg-[#00d4b4]/10 hover:text-[#00d4b4]">
            <ArrowLeftRight size={12} />
            Compare
          </Button>
          <Button variant="outline" size="sm"
            onClick={() => setShowShare(true)}
            className="flex items-center gap-1.5 text-xs text-[#f5a623] border-[#f5a623]/20 bg-[#f5a623]/5 hover:bg-[#f5a623]/10 hover:text-[#f5a623]">
            <Share2 size={12} />
            Share
          </Button>
          <Button variant="outline" size="sm" onClick={onReset}
            className="flex items-center gap-2 text-xs text-muted-foreground bg-card border-border hover:bg-muted">
            <RotateCcw size={12} />
            New
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 stagger-children">
        {/* Column 1: Image + Summary + Physical Traits + Breed Encyclopedia + Egg Calendar */}
        <div className="lg:col-span-1 space-y-4 fade-in-up">
          {/* Image */}
          <Card className="overflow-hidden border-border bg-card">
            <img src={imagePreview} alt="Analyzed chicken" className="w-full object-cover max-h-[260px]" />
          </Card>

          {/* Summary */}
          <Card className="border-border bg-card">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <Info size={14} className="text-[#4a90e2]" />
                <span className="text-xs font-semibold tracking-widest text-muted-foreground font-syne">SUMMARY</span>
              </div>
              <p className="text-sm text-secondary-foreground leading-relaxed">{summary}</p>
            </CardContent>
          </Card>

          {/* Physical Traits */}
          <Card className="border-border bg-card">
            <CardContent className="p-5">
              <span className="text-xs font-semibold tracking-widest block mb-4 text-muted-foreground font-syne">
                PHYSICAL TRAITS
              </span>
              <div className="space-y-2.5">
                {[
                  { label: 'Est. Weight', value: physicalTraits.estimatedWeight },
                  { label: 'Comb Type', value: physicalTraits.combType },
                  { label: 'Plumage', value: physicalTraits.featherColor },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between py-1.5 border-b border-border">
                    <span className="text-xs text-muted-foreground">{label}</span>
                    <span className="text-xs font-medium text-right max-w-[55%] text-secondary-foreground">{value}</span>
                  </div>
                ))}
              </div>
              {physicalTraits.distinctiveFeatures?.length > 0 && (
                <div className="mt-3">
                  <p className="text-xs mb-2 text-muted-foreground">Distinctive Features</p>
                  <div className="flex flex-wrap gap-1.5">
                    {physicalTraits.distinctiveFeatures.map((f: string) => (
                      <Badge key={f} variant="outline" className="bg-[#4a90e2]/10 text-[#4a90e2] border-[#4a90e2]/25 text-[10px] uppercase font-syne font-semibold tracking-wider px-2.5 py-0.5 rounded-full">
                        {f}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Breed Encyclopedia */}
          <BreedEncyclopediaCard breedName={breed.value} />

          {/* Egg Calendar */}
          <EggCalendar breedName={breed.value} ageStage={age.stage} sex={sex.value} />
        </div>

        {/* Column 2-3: Analysis Cards */}
        <div className="lg:col-span-2 space-y-4">
          {/* Top row: Sex + Breed + Age */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 fade-in-up">
            {/* Sex */}
            <Card className="border-border bg-card">
              <CardContent className="p-5">
                <span className="text-xs font-semibold tracking-widest block mb-3 text-muted-foreground font-syne">SEX</span>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-syne font-800 text-2xl" style={{ color: sex.value === 'Male' ? '#4a90e2' : '#ff6b8a' }}>
                      {sex.value === 'Male' ? '♂' : sex.value === 'Female' ? '♀' : '?'}
                    </p>
                    <p className="font-syne font-700 text-sm mt-1 text-primary">{sex.value}</p>
                  </div>
                  <ConfidenceRing value={sex.confidence} color={sex.value === 'Male' ? '#4a90e2' : '#ff6b8a'} size={52} />
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{sex.reasoning}</p>
                <SexConfidenceDisclaimer confidence={sex.confidence} />
              </CardContent>
            </Card>

            {/* Breed */}
            <Card className="border-border bg-card">
              <CardContent className="p-5">
                <span className="text-xs font-semibold tracking-widest block mb-3 text-muted-foreground font-syne">BREED</span>
                <div className="flex items-start justify-between mb-3">
                  <div className="pr-2">
                    <p className="font-syne font-800 text-sm text-primary leading-tight">{breed.value}</p>
                  </div>
                  <ConfidenceRing value={breed.confidence} color="#f5a623" size={52} />
                </div>
                {breed.alternativeBreeds?.length > 0 && (
                  <div className="mt-2">
                    <p className="text-xs mb-1.5 text-muted-foreground">Alternatives</p>
                    <div className="flex flex-wrap gap-1">
                      {breed.alternativeBreeds.slice(0, 2).map((b: string) => (
                        <Badge key={b} variant="outline" className="bg-[#f5a623]/10 text-[#f5a623] border-[#f5a623]/25 text-[10px] uppercase font-syne font-semibold tracking-wider px-2.5 py-0.5 rounded-full">
                          {b}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
                <BreedConfidenceDisclaimer confidence={breed.confidence} />
              </CardContent>
            </Card>

            {/* Age */}
            <Card className="border-border bg-card">
              <CardContent className="p-5">
                <span className="text-xs font-semibold tracking-widest block mb-3 text-muted-foreground font-syne">AGE</span>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-syne font-800 text-xs text-primary">{age.value}</p>
                    <Badge variant="outline" className="bg-[#00d4b4]/10 text-[#00d4b4] border-[#00d4b4]/25 text-[10px] uppercase font-syne font-semibold tracking-wider px-2.5 py-0.5 rounded-full mt-2 inline-block">
                      {age.stage}
                    </Badge>
                  </div>
                  <ConfidenceRing value={age.confidence} color="#00d4b4" size={52} />
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{age.reasoning}</p>
              </CardContent>
            </Card>
          </div>

          {/* Health Score */}
          <Card className="border-border bg-card fade-in-up">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} style={{ color: hColor }} />
                  <span className="font-syne font-700 text-sm text-primary">Health Assessment</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-syne font-800 text-2xl" style={{ color: hColor }}>{healthStatus.score}</span>
                  <span className="text-sm text-muted-foreground">/100</span>
                  <Badge variant="outline" className="ml-2 uppercase font-syne"
                    style={{
                      background: `${overallColor(healthStatus.overall)}15`,
                      borderColor: `${overallColor(healthStatus.overall)}40`,
                      color: overallColor(healthStatus.overall)
                    }}>
                    {healthStatus.overall}
                  </Badge>
                </div>
              </div>

              <div className="h-2 rounded-full mb-5 overflow-hidden relative">
                <Progress value={healthStatus.score} className="w-full">
                  <ProgressTrack className="bg-border h-2 rounded-full overflow-hidden w-full relative">
                    <ProgressIndicator className="h-full rounded-full transition-all"
                      style={{ width: `${healthStatus.score}%`, background: `linear-gradient(90deg, ${hColor}80, ${hColor})`, boxShadow: `0 0 10px ${hColor}60` }} />
                  </ProgressTrack>
                </Progress>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5">
                {Object.entries(healthStatus.indicators).map(([key, ind]) => {
                  const colors = statusColor(ind.status);
                  const icons: Record<string, string> = { plumage: '🪶', eyes: '👁️', comb: '🔴', bodyCondition: '💪' };
                  const labels: Record<string, string> = { plumage: 'Plumage', eyes: 'Eyes', comb: 'Comb', bodyCondition: 'Body Condition' };
                  return (
                    <div key={key} className="rounded-xl p-3" style={{ background: colors.bg, border: `1px solid ${colors.border}` }}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm">{icons[key]}</span>
                        <span className="text-xs font-semibold" style={{ color: colors.text }}>{labels[key]}</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">{ind.note}</p>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {healthStatus.concerns?.length > 0 && (
                  <div>
                    <div className="flex items-center gap-1.5 mb-2">
                      <AlertTriangle size={12} className="text-[#fb923c]" />
                      <span className="text-xs font-semibold text-[#fb923c] font-syne">CONCERNS</span>
                    </div>
                    <div className="space-y-1.5">
                      {healthStatus.concerns.map((c: string, i: number) => (
                        <div key={i} className="flex items-start gap-2">
                          <span className="text-xs mt-0.5 text-[#fb923c]">·</span>
                          <span className="text-xs text-secondary-foreground leading-relaxed">{c}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {healthStatus.recommendations?.length > 0 && (
                  <div>
                    <div className="flex items-center gap-1.5 mb-2">
                      <ShieldCheck size={12} className="text-[#00d4b4]" />
                      <span className="text-xs font-semibold text-[#00d4b4] font-syne">RECOMMENDATIONS</span>
                    </div>
                    <div className="space-y-1.5">
                      {healthStatus.recommendations.map((r: string, i: number) => (
                        <div key={i} className="flex items-start gap-2">
                          <span className="text-xs mt-0.5 text-[#00d4b4]">✓</span>
                          <span className="text-xs text-secondary-foreground leading-relaxed">{r}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Breed reasoning */}
          <Card className="border-border bg-card fade-in-up">
            <CardContent className="p-5">
              <span className="text-xs font-semibold tracking-widest block mb-3 text-muted-foreground font-syne">
                BREED ANALYSIS
              </span>
              <p className="text-sm text-secondary-foreground leading-relaxed">{breed.reasoning}</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer disclaimer */}
      <div className="mt-6 p-4 rounded-xl text-center fade-in-up border border-border bg-white/5">
        <p className="text-xs text-muted-foreground leading-relaxed">
          ⚠️ AI analysis is for informational purposes only. For veterinary diagnosis, disease treatment, or breeding decisions, consult a licensed poultry veterinarian.
        </p>
      </div>

      {/* Modals */}
      {showShare && <ShareCard analysis={analysis} imagePreview={imagePreview} onClose={() => setShowShare(false)} />}
      {showCompare && <CompareMode currentAnalysis={analysis} currentImage={imagePreview} onClose={() => setShowCompare(false)} />}
    </div>
  );
}
