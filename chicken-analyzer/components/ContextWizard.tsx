'use client';

import { useState } from 'react';
import { X, ChevronRight, ChevronLeft, Zap, SkipForward } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type WizardAnswers = {
  ageRange: string;
  breed: string;
  crowing: string;
  matingTarget: string;
  flockDominance: string;
  eggsLaid: string;
  broodiness: string;
};

type Props = {
  imagePreview: string;
  onComplete: (answers: WizardAnswers) => void;
  onSkip: () => void;
};

type Option = { label: string; value: string; emoji: string };

type Step = {
  id: number;
  title: string;
  subtitle: string;
  emoji: string;
  field: keyof WizardAnswers;
  options: Option[];
  inputType?: 'text';
  placeholder?: string;
};

const STEPS: Step[] = [
  {
    id: 1,
    title: 'How old is the bird?',
    subtitle: 'Age affects physical features like comb size and feather development.',
    emoji: '📅',
    field: 'ageRange',
    options: [
      { label: 'Chick', value: 'Chick (under 4 weeks)', emoji: '🐣' },
      { label: 'Juvenile', value: 'Juvenile (1–3 months)', emoji: '🐤' },
      { label: 'Young Adult', value: 'Young Adult (3–6 months)', emoji: '🐔' },
      { label: 'Adult', value: 'Adult (6+ months)', emoji: '🐓' },
      { label: 'Not Sure', value: 'Unknown', emoji: '❓' },
    ],
  },
  {
    id: 2,
    title: 'Do you know the breed?',
    subtitle: 'Some breeds have hen-feathered males — very important context.',
    emoji: '🧬',
    field: 'breed',
    options: [],
    inputType: 'text',
    placeholder: 'e.g. Silkie, Rhode Island Red, Leghorn… or leave blank',
  },
  {
    id: 3,
    title: 'Does it crow?',
    subtitle: 'Crowing is a near-definitive male indicator.',
    emoji: '🔔',
    field: 'crowing',
    options: [
      { label: 'Yes, it crows', value: 'Yes', emoji: '✅' },
      { label: 'No, never', value: 'No', emoji: '❌' },
      { label: 'Not sure', value: 'Unknown', emoji: '❓' },
    ],
  },
  {
    id: 4,
    title: 'Do other birds try to mate with it?',
    subtitle: 'Males in the flock tend to mount hens, not other roosters.',
    emoji: '🤝',
    field: 'matingTarget',
    options: [
      { label: 'Yes, roosters mount it', value: 'Yes, other roosters mount it', emoji: '✅' },
      { label: 'No, it mounts others', value: 'No, it is the one mounting others', emoji: '🔄' },
      { label: 'Solo / No flock', value: 'No flock to observe', emoji: '🐔' },
      { label: 'Not sure', value: 'Unknown', emoji: '❓' },
    ],
  },
  {
    id: 5,
    title: 'Has it ever laid eggs?',
    subtitle: 'The most definitive female indicator.',
    emoji: '🥚',
    field: 'eggsLaid',
    options: [
      { label: 'Yes, lays eggs', value: 'Yes', emoji: '✅' },
      { label: 'No, never', value: 'No', emoji: '❌' },
      { label: 'Too young to tell', value: 'Too young', emoji: '🐣' },
      { label: 'Not sure', value: 'Unknown', emoji: '❓' },
    ],
  },
  {
    id: 6,
    title: 'Has it ever gone broody?',
    subtitle: 'Broodiness (sitting on eggs protectively) is exclusively female behavior.',
    emoji: '🪹',
    field: 'broodiness',
    options: [
      { label: 'Yes, sat on eggs', value: 'Yes', emoji: '✅' },
      { label: 'No, never', value: 'No', emoji: '❌' },
      { label: 'Not sure', value: 'Unknown', emoji: '❓' },
    ],
  },
];

const EMPTY_ANSWERS: WizardAnswers = {
  ageRange: '',
  breed: '',
  crowing: '',
  matingTarget: '',
  flockDominance: '',
  eggsLaid: '',
  broodiness: '',
};

export default function ContextWizard({ imagePreview, onComplete, onSkip }: Props) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<WizardAnswers>(EMPTY_ANSWERS);
  const [textInput, setTextInput] = useState('');
  const [animDir, setAnimDir] = useState<'forward' | 'back'>('forward');
  const [animating, setAnimating] = useState(false);

  const current = STEPS[step];
  const totalSteps = STEPS.length;
  const progress = ((step) / totalSteps) * 100;

  const setAnswer = (field: keyof WizardAnswers, value: string) => {
    setAnswers(prev => ({ ...prev, [field]: value }));
  };

  const goNext = (value?: string) => {
    const val = value ?? (current.inputType === 'text' ? textInput : answers[current.field]);
    setAnswer(current.field, val || 'Not provided');

    if (step < totalSteps - 1) {
      setAnimDir('forward');
      setAnimating(true);
      setTimeout(() => {
        setStep(s => s + 1);
        setTextInput('');
        setAnimating(false);
      }, 200);
    } else {
      // Last step — complete
      const finalAnswers = { ...answers, [current.field]: val || 'Not provided' };
      onComplete(finalAnswers);
    }
  };

  const goBack = () => {
    if (step === 0) return;
    setAnimDir('back');
    setAnimating(true);
    setTimeout(() => {
      setStep(s => s - 1);
      setAnimating(false);
    }, 200);
  };

  const selectedValue = answers[current.field];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(10,12,15,0.85)', backdropFilter: 'blur(12px)' }}>

      <div className="w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl"
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border-accent)' }}>

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b"
          style={{ borderColor: 'var(--border-accent)', background: 'var(--bg-secondary)' }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-base"
              style={{ background: 'rgba(245,166,35,0.15)', border: '1px solid rgba(245,166,35,0.3)' }}>
              🐔
            </div>
            <div>
              <p className="text-xs font-semibold tracking-widest font-syne"
                style={{ color: 'var(--accent-amber)' }}>CONTEXT WIZARD</p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Helps AI analyze more accurately
              </p>
            </div>
          </div>
          <button onClick={onSkip}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all hover:opacity-80"
            style={{ color: 'var(--text-muted)', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-accent)' }}>
            <SkipForward size={12} />
            Skip wizard
          </button>
        </div>

        <div className="flex flex-col md:flex-row">
          {/* Image thumbnail */}
          <div className="md:w-44 flex-shrink-0 p-4 hidden md:flex flex-col items-center gap-3">
            <div className="w-full aspect-square rounded-xl overflow-hidden"
              style={{ border: '1px solid var(--border-accent)' }}>
              <img src={imagePreview} alt="Chicken" className="w-full h-full object-cover" />
            </div>
            <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
              Step {step + 1} of {totalSteps}
            </p>
          </div>

          {/* Wizard content */}
          <div className="flex-1 p-6 md:pl-2">
            {/* Progress bar */}
            <div className="mb-6">
              <div className="flex justify-between text-xs mb-2" style={{ color: 'var(--text-muted)' }}>
                <span>{step + 1} / {totalSteps}</span>
                <span>{Math.round(((step + 1) / totalSteps) * 100)}% complete</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--bg-elevated)' }}>
                <div className="h-full rounded-full transition-all duration-500 ease-out"
                  style={{
                    width: `${((step + 1) / totalSteps) * 100}%`,
                    background: 'linear-gradient(90deg, var(--accent-amber), var(--accent-teal))'
                  }} />
              </div>
            </div>

            {/* Step content */}
            <div
              className="transition-all duration-200"
              style={{
                opacity: animating ? 0 : 1,
                transform: animating
                  ? `translateX(${animDir === 'forward' ? '20px' : '-20px'})`
                  : 'translateX(0)',
              }}>

              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">{current.emoji}</span>
                <h2 className="text-lg font-bold font-syne" style={{ color: 'var(--text-primary)' }}>
                  {current.title}
                </h2>
              </div>
              <p className="text-sm mb-5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {current.subtitle}
              </p>

              {/* Text input */}
              {current.inputType === 'text' ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={textInput}
                    onChange={e => setTextInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && goNext()}
                    placeholder={current.placeholder}
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                    style={{
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border-accent)',
                      color: 'var(--text-primary)',
                    }}
                    autoFocus
                  />
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    Press Enter or click Next. Leave blank if unknown.
                  </p>
                </div>
              ) : (
                /* Option buttons */
                <div className="grid grid-cols-1 gap-2">
                  {current.options.map(opt => {
                    const isSelected = selectedValue === opt.value;
                    return (
                      <button
                        key={opt.value}
                        onClick={() => {
                          setAnswer(current.field, opt.value);
                          // Auto-advance after short delay for UX feedback
                          setTimeout(() => goNext(opt.value), 180);
                        }}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-left transition-all hover:scale-[1.01] active:scale-[0.99]"
                        style={{
                          background: isSelected
                            ? 'rgba(245,166,35,0.15)'
                            : 'var(--bg-elevated)',
                          border: `1px solid ${isSelected ? 'rgba(245,166,35,0.5)' : 'var(--border-accent)'}`,
                          color: isSelected ? 'var(--accent-amber)' : 'var(--text-primary)',
                          boxShadow: isSelected ? '0 0 16px rgba(245,166,35,0.1)' : 'none',
                        }}>
                        <span className="text-lg w-7 flex-shrink-0">{opt.emoji}</span>
                        <span>{opt.label}</span>
                        {isSelected && (
                          <div className="ml-auto w-2 h-2 rounded-full"
                            style={{ background: 'var(--accent-amber)' }} />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6 pt-4"
              style={{ borderTop: '1px solid var(--border-accent)' }}>
              <Button
                variant="ghost"
                onClick={goBack}
                disabled={step === 0}
                className="flex items-center gap-2 text-sm disabled:opacity-30"
                style={{ color: 'var(--text-secondary)' }}>
                <ChevronLeft size={16} />
                Back
              </Button>

              {current.inputType === 'text' ? (
                <Button
                  onClick={() => goNext()}
                  className="flex items-center gap-2 px-6 py-2 rounded-xl text-sm font-bold font-syne"
                  style={{
                    background: 'linear-gradient(135deg, var(--accent-amber), var(--accent-amber-dim))',
                    color: '#0a0c0f',
                  }}>
                  {step === totalSteps - 1 ? (
                    <><Zap size={14} fill="currentColor" /> Analyze Now</>
                  ) : (
                    <>Next <ChevronRight size={16} /></>
                  )}
                </Button>
              ) : (
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  Click an option to continue
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
