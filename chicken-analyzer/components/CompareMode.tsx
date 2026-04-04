'use client';

import { X, ArrowLeftRight } from 'lucide-react';
import { useHistory, type HistoryEntry } from '@/context/HistoryContext';
import ConfidenceRing from './ConfidenceRing';
import type { AnalysisData } from '@/app/page';

type Props = {
  currentAnalysis: AnalysisData;
  currentImage: string;
  onClose: () => void;
};

const healthColor = (score: number) => {
  if (score >= 80) return '#34d399';
  if (score >= 60) return '#f5a623';
  if (score >= 40) return '#fb923c';
  return '#ff6b8a';
};

function CompareColumn({ analysis, image, label }: { analysis: AnalysisData; image: string; label: string }) {
  const hc = healthColor(analysis.healthStatus.score);
  return (
    <div className="flex-1 min-w-0">
      {/* Label */}
      <div className="text-center mb-3">
        <span className="text-xs font-semibold tracking-widest" style={{ color: 'var(--text-muted)', fontFamily: 'Syne, sans-serif' }}>
          {label}
        </span>
      </div>

      {/* Image */}
      <div className="rounded-xl overflow-hidden mb-4" style={{ border: '1px solid var(--border)', height: '160px' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt="Chicken" className="w-full h-full object-cover" />
      </div>

      {/* Breed */}
      <div className="rounded-xl p-3 mb-3 text-center" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
        <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>BREED</p>
        <p className="font-syne font-800 text-sm" style={{ fontWeight: 800 }}>{analysis.breed.value}</p>
        <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{analysis.breed.confidence}% confidence</p>
      </div>

      {/* Sex + Age row */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="rounded-xl p-3 text-center" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
          <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>SEX</p>
          <p className="font-syne font-800" style={{ color: analysis.sex.value === 'Male' ? '#4a90e2' : '#ff6b8a', fontWeight: 800 }}>
            {analysis.sex.value === 'Male' ? '♂' : '♀'}
          </p>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{analysis.sex.value}</p>
        </div>
        <div className="rounded-xl p-3 text-center" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
          <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>STAGE</p>
          <p className="font-syne font-800 text-xs" style={{ color: 'var(--accent-teal)', fontWeight: 800 }}>{analysis.age.stage}</p>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{analysis.age.confidence}%</p>
        </div>
      </div>

      {/* Health */}
      <div className="rounded-xl p-3" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>HEALTH</p>
          <span className="font-syne font-800 text-lg" style={{ color: hc, fontWeight: 800 }}>{analysis.healthStatus.score}</span>
        </div>
        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
          <div className="h-full rounded-full" style={{ width: `${analysis.healthStatus.score}%`, background: hc }} />
        </div>
        <p className="text-xs text-center mt-2" style={{ color: hc }}>{analysis.healthStatus.overall}</p>
      </div>
    </div>
  );
}

export default function CompareMode({ currentAnalysis, currentImage, onClose }: Props) {
  const { history } = useHistory();

  const compareEntries = history.slice(0, 3); // compare up to 3 past analyses

  if (compareEntries.length === 0) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ background: 'rgba(10,12,15,0.85)', backdropFilter: 'blur(8px)' }}>
        <div className="rounded-2xl p-8 text-center max-w-sm w-full"
          style={{ background: 'var(--bg-card)', border: '1px solid var(--border-accent)' }}>
          <div className="text-4xl mb-4">📊</div>
          <h3 className="font-syne font-800 text-lg mb-2" style={{ fontWeight: 800 }}>No History to Compare</h3>
          <p className="text-sm mb-5" style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Analyze at least one more chicken to use the comparison feature.
          </p>
          <button onClick={onClose} className="px-5 py-2.5 rounded-xl text-sm font-semibold"
            style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}>
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(10,12,15,0.9)', backdropFilter: 'blur(8px)' }}>
      <div className="w-full max-w-3xl max-h-[90vh] rounded-2xl overflow-hidden flex flex-col"
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border-accent)' }}>

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 flex-shrink-0" style={{ borderBottom: '1px solid var(--border)' }}>
          <div className="flex items-center gap-2">
            <ArrowLeftRight size={14} style={{ color: 'var(--accent-amber)' }} />
            <span className="font-syne font-700 text-sm" style={{ fontWeight: 700 }}>Compare Analyses</span>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg" style={{ color: 'var(--text-muted)', background: 'var(--bg-elevated)' }}>
            <X size={14} />
          </button>
        </div>

        {/* Compare grid */}
        <div className="overflow-y-auto p-5">
          <div className="flex gap-4">
            {/* Current */}
            <CompareColumn analysis={currentAnalysis} image={currentImage} label="CURRENT" />

            {/* Divider */}
            <div className="flex flex-col items-center justify-center gap-2 flex-shrink-0 py-8">
              <div className="flex-1 w-px" style={{ background: 'var(--border)' }} />
              <div className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-accent)' }}>
                <ArrowLeftRight size={12} style={{ color: 'var(--text-muted)' }} />
              </div>
              <div className="flex-1 w-px" style={{ background: 'var(--border)' }} />
            </div>

            {/* Most recent from history */}
            <CompareColumn
              analysis={compareEntries[0].analysis}
              image={compareEntries[0].imagePreview}
              label="PREVIOUS"
            />
          </div>

          {/* Difference table */}
          {compareEntries.length > 0 && (
            <div className="mt-5 rounded-xl overflow-hidden" style={{ border: '1px solid var(--border)' }}>
              <div className="px-4 py-2.5" style={{ background: 'var(--bg-elevated)', borderBottom: '1px solid var(--border)' }}>
                <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)', fontFamily: 'Syne, sans-serif' }}>
                  COMPARISON SUMMARY
                </span>
              </div>
              <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
                {[
                  {
                    metric: 'Health Score',
                    a: currentAnalysis.healthStatus.score,
                    b: compareEntries[0].analysis.healthStatus.score,
                    unit: '/100',
                    isNumber: true,
                  },
                  {
                    metric: 'Breed Confidence',
                    a: currentAnalysis.breed.confidence,
                    b: compareEntries[0].analysis.breed.confidence,
                    unit: '%',
                    isNumber: true,
                  },
                  {
                    metric: 'Sex',
                    a: currentAnalysis.sex.value,
                    b: compareEntries[0].analysis.sex.value,
                    isNumber: false,
                  },
                  {
                    metric: 'Life Stage',
                    a: currentAnalysis.age.stage,
                    b: compareEntries[0].analysis.age.stage,
                    isNumber: false,
                  },
                ].map((row) => {
                  const diff = row.isNumber ? (row.a as number) - (row.b as number) : null;
                  return (
                    <div key={row.metric} className="flex items-center px-4 py-2.5">
                      <span className="w-32 text-xs" style={{ color: 'var(--text-muted)' }}>{row.metric}</span>
                      <span className="flex-1 text-xs font-medium text-center" style={{ color: 'var(--text-secondary)' }}>
                        {row.a}{row.unit || ''}
                      </span>
                      {diff !== null && (
                        <span className="w-20 text-xs font-bold text-center"
                          style={{ color: diff > 0 ? '#34d399' : diff < 0 ? '#ff6b8a' : 'var(--text-muted)' }}>
                          {diff > 0 ? `+${diff}` : diff === 0 ? '=' : diff}
                        </span>
                      )}
                      {diff === null && (
                        <span className="w-20 text-xs text-center" style={{ color: row.a === row.b ? '#34d399' : 'var(--text-muted)' }}>
                          {row.a === row.b ? '=' : '≠'}
                        </span>
                      )}
                      <span className="flex-1 text-xs font-medium text-center" style={{ color: 'var(--text-secondary)' }}>
                        {row.b}{row.unit || ''}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
