'use client';

import { useState } from 'react';
import { RotateCcw, ShieldCheck, AlertTriangle, Info, Share2, ArrowLeftRight } from 'lucide-react';
import ConfidenceRing from './ConfidenceRing';
import ShareCard from './ShareCard';
import CompareMode from './CompareMode';
import type { AnalysisData } from '@/app/page';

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

export default function AnalysisResults({ analysis, imagePreview, onReset }: Props) {
  const [showShare, setShowShare] = useState(false);
  const [showCompare, setShowCompare] = useState(false);
  const { sex, breed, age, healthStatus, physicalTraits, summary } = analysis;
  const hColor = healthColor(healthStatus.score);

  if (!analysis.isChicken) {
    return (
      <div className="mt-8 fade-in-up">
        <div className="rounded-2xl p-8 text-center" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
          <div className="text-5xl mb-4">🤔</div>
          <h3 className="font-syne text-xl font-800 mb-2" style={{ fontWeight: 800 }}>No Chicken Detected</h3>
          <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
            The image does not appear to contain a chicken. Please upload a clear photo of a chicken for analysis.
          </p>
          <button onClick={onReset} className="px-6 py-2.5 rounded-xl text-sm font-semibold"
            style={{ background: 'var(--accent-amber)', color: '#0a0c0f' }}>
            Try Another Image
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8">
      {/* Top action bar */}
      <div className="flex items-center justify-between mb-6 fade-in-up flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full" style={{ background: 'var(--accent-teal)' }} />
          <span className="font-syne font-700 text-sm" style={{ color: 'var(--text-secondary)', letterSpacing: '0.1em', fontWeight: 700 }}>
            ANALYSIS COMPLETE
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowCompare(true)}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all hover:opacity-80"
            style={{ color: 'var(--accent-teal)', background: 'rgba(0,212,180,0.08)', border: '1px solid rgba(0,212,180,0.2)' }}>
            <ArrowLeftRight size={12} />
            Compare
          </button>
          <button
            onClick={() => setShowShare(true)}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all hover:opacity-80"
            style={{ color: 'var(--accent-amber)', background: 'rgba(245,166,35,0.08)', border: '1px solid rgba(245,166,35,0.2)' }}>
            <Share2 size={12} />
            Share
          </button>
          <button onClick={onReset}
            className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg transition-all hover:opacity-80"
            style={{ color: 'var(--text-muted)', background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
            <RotateCcw size={12} />
            New
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 stagger-children">

        {/* Column 1: Image + Summary + Physical Traits */}
        <div className="lg:col-span-1 space-y-4 fade-in-up">
          {/* Image */}
          <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid var(--border)' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imagePreview} alt="Analyzed chicken" className="w-full object-cover" style={{ maxHeight: '260px' }} />
          </div>

          {/* Summary */}
          <div className="rounded-2xl p-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
            <div className="flex items-center gap-2 mb-3">
              <Info size={14} style={{ color: 'var(--accent-blue)' }} />
              <span className="text-xs font-semibold tracking-widest" style={{ color: 'var(--text-muted)', fontFamily: 'Syne, sans-serif' }}>
                SUMMARY
              </span>
            </div>
            <p className="text-sm" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{summary}</p>
          </div>

          {/* Physical Traits */}
          <div className="rounded-2xl p-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
            <span className="text-xs font-semibold tracking-widest block mb-4" style={{ color: 'var(--text-muted)', fontFamily: 'Syne, sans-serif' }}>
              PHYSICAL TRAITS
            </span>
            <div className="space-y-2.5">
              {[
                { label: 'Est. Weight', value: physicalTraits.estimatedWeight },
                { label: 'Comb Type', value: physicalTraits.combType },
                { label: 'Plumage', value: physicalTraits.featherColor },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between py-1.5"
                  style={{ borderBottom: '1px solid var(--border)' }}>
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{label}</span>
                  <span className="text-xs font-medium text-right max-w-[55%]" style={{ color: 'var(--text-secondary)' }}>{value}</span>
                </div>
              ))}
            </div>
            {physicalTraits.distinctiveFeatures?.length > 0 && (
              <div className="mt-3">
                <p className="text-xs mb-2" style={{ color: 'var(--text-muted)' }}>Distinctive Features</p>
                <div className="flex flex-wrap gap-1.5">
                  {physicalTraits.distinctiveFeatures.map((f: string) => (
                    <span key={f} className="tag-pill blue">{f}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Column 2-3: Analysis Cards */}
        <div className="lg:col-span-2 space-y-4">

          {/* Top row: Sex + Breed + Age */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 fade-in-up">
            {/* Sex */}
            <div className="rounded-2xl p-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <span className="text-xs font-semibold tracking-widest block mb-3" style={{ color: 'var(--text-muted)', fontFamily: 'Syne, sans-serif' }}>
                SEX
              </span>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-syne font-800 text-2xl" style={{ color: sex.value === 'Male' ? '#4a90e2' : '#ff6b8a', fontWeight: 800 }}>
                    {sex.value === 'Male' ? '♂' : sex.value === 'Female' ? '♀' : '?'}
                  </p>
                  <p className="font-syne font-700 text-sm mt-1" style={{ color: 'var(--text-primary)', fontWeight: 700 }}>{sex.value}</p>
                </div>
                <ConfidenceRing value={sex.confidence} color={sex.value === 'Male' ? '#4a90e2' : '#ff6b8a'} size={52} />
              </div>
              <p className="text-xs" style={{ color: 'var(--text-muted)', lineHeight: 1.5 }}>{sex.reasoning}</p>
            </div>

            {/* Breed */}
            <div className="rounded-2xl p-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <span className="text-xs font-semibold tracking-widest block mb-3" style={{ color: 'var(--text-muted)', fontFamily: 'Syne, sans-serif' }}>
                BREED
              </span>
              <div className="flex items-start justify-between mb-3">
                <div className="pr-2">
                  <p className="font-syne font-800 text-sm" style={{ color: 'var(--text-primary)', fontWeight: 800, lineHeight: 1.3 }}>
                    {breed.value}
                  </p>
                </div>
                <ConfidenceRing value={breed.confidence} color="#f5a623" size={52} />
              </div>
              {breed.alternativeBreeds?.length > 0 && (
                <div className="mt-2">
                  <p className="text-xs mb-1.5" style={{ color: 'var(--text-muted)' }}>Alternatives</p>
                  <div className="flex flex-wrap gap-1">
                    {breed.alternativeBreeds.slice(0, 2).map((b: string) => (
                      <span key={b} className="tag-pill">{b}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Age */}
            <div className="rounded-2xl p-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <span className="text-xs font-semibold tracking-widest block mb-3" style={{ color: 'var(--text-muted)', fontFamily: 'Syne, sans-serif' }}>
                AGE
              </span>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-syne font-800 text-xs" style={{ color: 'var(--text-primary)', fontWeight: 800 }}>{age.value}</p>
                  <span className="tag-pill teal mt-2 inline-block">{age.stage}</span>
                </div>
                <ConfidenceRing value={age.confidence} color="#00d4b4" size={52} />
              </div>
              <p className="text-xs" style={{ color: 'var(--text-muted)', lineHeight: 1.5 }}>{age.reasoning}</p>
            </div>
          </div>

          {/* Health Score */}
          <div className="rounded-2xl p-6 fade-in-up" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} style={{ color: hColor }} />
                <span className="font-syne font-700 text-sm" style={{ color: 'var(--text-primary)', fontWeight: 700 }}>
                  Health Assessment
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-syne font-800 text-2xl" style={{ color: hColor, fontWeight: 800 }}>
                  {healthStatus.score}
                </span>
                <span className="text-sm" style={{ color: 'var(--text-muted)' }}>/100</span>
                <span className="tag-pill ml-2"
                  style={{
                    background: `${overallColor(healthStatus.overall)}15`,
                    border: `1px solid ${overallColor(healthStatus.overall)}40`,
                    color: overallColor(healthStatus.overall)
                  }}>
                  {healthStatus.overall}
                </span>
              </div>
            </div>

            {/* Health bar */}
            <div className="h-2 rounded-full mb-5 overflow-hidden" style={{ background: 'var(--border)' }}>
              <div className="h-full rounded-full fill-bar"
                style={{
                  '--target-width': `${healthStatus.score}%`,
                  background: `linear-gradient(90deg, ${hColor}80, ${hColor})`,
                  boxShadow: `0 0 10px ${hColor}60`,
                } as React.CSSProperties} />
            </div>

            {/* 4 indicators */}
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
                    <p className="text-xs" style={{ color: 'var(--text-muted)', lineHeight: 1.4 }}>{ind.note}</p>
                  </div>
                );
              })}
            </div>

            {/* Concerns & Recommendations */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {healthStatus.concerns?.length > 0 && (
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <AlertTriangle size={12} style={{ color: '#fb923c' }} />
                    <span className="text-xs font-semibold" style={{ color: '#fb923c', fontFamily: 'Syne, sans-serif' }}>CONCERNS</span>
                  </div>
                  <div className="space-y-1.5">
                    {healthStatus.concerns.map((c: string, i: number) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="text-xs mt-0.5" style={{ color: '#fb923c' }}>·</span>
                        <span className="text-xs" style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>{c}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {healthStatus.recommendations?.length > 0 && (
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <ShieldCheck size={12} style={{ color: 'var(--accent-teal)' }} />
                    <span className="text-xs font-semibold" style={{ color: 'var(--accent-teal)', fontFamily: 'Syne, sans-serif' }}>RECOMMENDATIONS</span>
                  </div>
                  <div className="space-y-1.5">
                    {healthStatus.recommendations.map((r: string, i: number) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="text-xs mt-0.5" style={{ color: 'var(--accent-teal)' }}>✓</span>
                        <span className="text-xs" style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>{r}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Breed reasoning */}
          <div className="rounded-2xl p-5 fade-in-up" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
            <span className="text-xs font-semibold tracking-widest block mb-3" style={{ color: 'var(--text-muted)', fontFamily: 'Syne, sans-serif' }}>
              BREED ANALYSIS
            </span>
            <p className="text-sm" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{breed.reasoning}</p>
          </div>
        </div>
      </div>

      {/* Footer disclaimer */}
      <div className="mt-6 p-4 rounded-xl text-center fade-in-up" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)' }}>
        <p className="text-xs" style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
          ⚠️ AI analysis is for informational purposes only. For veterinary diagnosis, disease treatment, or breeding decisions, consult a licensed poultry veterinarian.
        </p>
      </div>

      {/* Modals */}
      {showShare && (
        <ShareCard analysis={analysis} imagePreview={imagePreview} onClose={() => setShowShare(false)} />
      )}
      {showCompare && (
        <CompareMode currentAnalysis={analysis} currentImage={imagePreview} onClose={() => setShowCompare(false)} />
      )}
    </div>
  );
}
