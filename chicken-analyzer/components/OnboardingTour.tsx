'use client';

import { useState, useEffect } from 'react';
import { X, ChevronRight } from 'lucide-react';

const TOUR_KEY = 'fs_onboarded';

type TourStep = {
  title: string;
  description: string;
  emoji: string;
  position: string;
};

const STEPS: TourStep[] = [
  {
    emoji: '👋',
    title: 'Welcome to Feather Sense!',
    description: "Feather Sense uses AI to analyze chickens from photos — identifying breed, sex, age, and health. Let's show you around.",
    position: 'center',
  },
  {
    emoji: '📸',
    title: 'Upload a Photo',
    description: 'Drag & drop or click the upload zone to select a clear photo of your chicken. Side-on shots in good light work best.',
    position: 'center',
  },
  {
    emoji: '🧙',
    title: 'Answer a Few Questions',
    description: "The Context Wizard pops up after upload. Answer what you know — has it laid eggs? Does it crow? This dramatically improves accuracy.",
    position: 'center',
  },
  {
    emoji: '📋',
    title: 'Read Your Report',
    description: 'Get sex determination, breed ID, age estimate, health score, breed encyclopedia details, and an egg-laying forecast — all in one place.',
    position: 'center',
  },
  {
    emoji: '🕒',
    title: 'History & Export',
    description: 'Every analysis is saved in the History panel. You can add notes, export a PDF report, or compare two birds side-by-side.',
    position: 'center',
  },
];

export default function OnboardingTour() {
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const done = localStorage.getItem(TOUR_KEY);
    if (!done) {
      // Short delay so the page loads first
      const t = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(t);
    }
  }, []);

  const dismiss = () => {
    localStorage.setItem(TOUR_KEY, '1');
    setVisible(false);
  };

  const next = () => {
    if (step === STEPS.length - 1) {
      dismiss();
      return;
    }
    setAnimating(true);
    setTimeout(() => {
      setStep(s => s + 1);
      setAnimating(false);
    }, 200);
  };

  if (!visible) return null;

  const current = STEPS[step];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: 'rgba(10,12,15,0.88)', backdropFilter: 'blur(10px)' }}>
      <div
        className="w-full max-w-sm rounded-2xl p-6 shadow-2xl"
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-accent)',
          transition: 'opacity 0.2s, transform 0.2s',
          opacity: animating ? 0 : 1,
          transform: animating ? 'scale(0.97)' : 'scale(1)',
        }}>

        {/* Top row */}
        <div className="flex items-center justify-between mb-5">
          {/* Step dots */}
          <div className="flex items-center gap-1.5">
            {STEPS.map((_, i) => (
              <div key={i} className="rounded-full transition-all duration-300"
                style={{
                  width: i === step ? '20px' : '6px',
                  height: '6px',
                  background: i === step ? 'var(--accent-amber)' : 'var(--border-accent)',
                }} />
            ))}
          </div>
          <button
            onClick={dismiss}
            className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:opacity-80"
            style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--text-muted)' }}>
            <X size={14} />
          </button>
        </div>

        {/* Content */}
        <div className="text-center mb-6">
          <div className="text-5xl mb-4">{current.emoji}</div>
          <h2 className="font-syne font-bold text-xl mb-3" style={{ color: 'var(--text-primary)' }}>
            {current.title}
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {current.description}
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={dismiss}
            className="flex-1 py-2.5 rounded-xl text-sm transition-all hover:opacity-80"
            style={{
              background: 'rgba(255,255,255,0.05)',
              color: 'var(--text-muted)',
              border: '1px solid var(--border-accent)',
            }}>
            Skip tour
          </button>
          <button
            onClick={next}
            className="flex-1 py-2.5 rounded-xl text-sm font-bold font-syne flex items-center justify-center gap-2 transition-all hover:opacity-90 active:scale-[0.98]"
            style={{
              background: 'linear-gradient(135deg, var(--accent-amber), var(--accent-amber-dim))',
              color: '#0a0c0f',
            }}>
            {step === STEPS.length - 1 ? "Let's go! 🚀" : <><span>Next</span><ChevronRight size={15} /></>}
          </button>
        </div>
      </div>
    </div>
  );
}
