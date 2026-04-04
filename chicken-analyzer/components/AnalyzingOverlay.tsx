'use client';

import { useEffect, useState } from 'react';

const STEPS = [
  { label: 'Loading image into vision model...', duration: 1200 },
  { label: 'Detecting subject and framing...', duration: 1000 },
  { label: 'Analyzing plumage and morphology...', duration: 1400 },
  { label: 'Running breed classification...', duration: 1200 },
  { label: 'Assessing health indicators...', duration: 1000 },
  { label: 'Compiling diagnostic report...', duration: 800 },
];

export default function AnalyzingOverlay() {
  const [stepIndex, setStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let elapsed = 0;
    const total = STEPS.reduce((s, x) => s + x.duration, 0);
    let stepStart = 0;
    let currentStep = 0;

    const interval = setInterval(() => {
      elapsed += 50;
      setProgress(Math.min(95, (elapsed / total) * 100));

      if (currentStep < STEPS.length - 1 && elapsed - stepStart > STEPS[currentStep].duration) {
        stepStart = elapsed;
        currentStep++;
        setStepIndex(currentStep);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: 'rgba(10,12,15,0.92)', backdropFilter: 'blur(8px)' }}>
      <div className="w-full max-w-md mx-4">
        {/* Main card */}
        <div className="rounded-2xl p-8" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-accent)' }}>
          {/* Header */}
          <div className="flex items-center gap-3 mb-8">
            <div className="relative">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                style={{ background: 'linear-gradient(135deg, rgba(245,166,35,0.15), rgba(245,166,35,0.05))', border: '1px solid rgba(245,166,35,0.3)' }}>
                🔍
              </div>
              <div className="absolute inset-0 rounded-xl pulse-ring"
                style={{ border: '2px solid rgba(245,166,35,0.4)' }} />
            </div>
            <div>
              <h3 className="font-syne font-800 text-lg" style={{ color: 'var(--text-primary)', fontWeight: 800 }}>
                Analyzing...
              </h3>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>AI vision model processing</p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mb-3">
            <div className="flex justify-between mb-2">
              <span className="text-xs font-medium" style={{ color: 'var(--text-muted)', fontFamily: 'Syne, sans-serif' }}>
                PROGRESS
              </span>
              <span className="text-xs font-bold" style={{ color: 'var(--accent-amber)', fontFamily: 'Syne, sans-serif' }}>
                {Math.round(progress)}%
              </span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
              <div className="h-full rounded-full transition-all duration-100"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, var(--accent-amber-dim), var(--accent-amber))',
                  boxShadow: '0 0 8px rgba(245,166,35,0.5)',
                }} />
            </div>
          </div>

          {/* Current step */}
          <div className="mb-6 h-5">
            <p className="text-sm transition-all" style={{ color: 'var(--text-secondary)' }}>
              {STEPS[stepIndex]?.label}
            </p>
          </div>

          {/* Step indicators */}
          <div className="space-y-2">
            {STEPS.map((step, i) => (
              <div key={i} className="flex items-center gap-3 py-1.5">
                <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs transition-all"
                  style={
                    i < stepIndex
                      ? { background: 'rgba(0,212,180,0.15)', border: '1px solid rgba(0,212,180,0.4)', color: 'var(--accent-teal)' }
                      : i === stepIndex
                      ? { background: 'rgba(245,166,35,0.15)', border: '1px solid rgba(245,166,35,0.4)', color: 'var(--accent-amber)' }
                      : { background: 'var(--border)', border: '1px solid var(--border)', color: 'transparent' }
                  }>
                  {i < stepIndex ? '✓' : i === stepIndex ? '·' : ''}
                </div>
                <span className="text-xs transition-all"
                  style={{ color: i <= stepIndex ? 'var(--text-secondary)' : 'var(--text-muted)' }}>
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Hint */}
        <p className="text-center text-xs mt-4" style={{ color: 'var(--text-muted)' }}>
          Using Claude claude-haiku-4-5-20251001 vision model · Results in ~5 seconds
        </p>
      </div>
    </div>
  );
}
