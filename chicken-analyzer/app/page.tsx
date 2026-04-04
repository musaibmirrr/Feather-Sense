'use client';

import { useState, useCallback } from 'react';
import UploadZone from '@/components/UploadZone';
import AnalysisResults from '@/components/AnalysisResults';
import AnalyzingOverlay from '@/components/AnalyzingOverlay';
import Header from '@/components/Header';
import HistoryPanel from '@/components/HistoryPanel';
import ContextWizard, { type WizardAnswers } from '@/components/ContextWizard';
import FlockMode from '@/components/FlockMode';
import OnboardingTour from '@/components/OnboardingTour';
import { useHistory, type HistoryEntry } from '@/context/HistoryContext';

export type AnalysisData = {
  isChicken: boolean;
  sex: { value: string; confidence: number; reasoning: string };
  breed: { value: string; confidence: number; alternativeBreeds: string[]; reasoning: string };
  age: { value: string; stage: string; confidence: number; reasoning: string };
  healthStatus: {
    overall: string;
    score: number;
    indicators: {
      plumage: { status: string; note: string };
      eyes: { status: string; note: string };
      comb: { status: string; note: string };
      bodyCondition: { status: string; note: string };
    };
    concerns: string[];
    recommendations: string[];
  };
  physicalTraits: {
    estimatedWeight: string;
    combType: string;
    featherColor: string;
    distinctiveFeatures: string[];
  };
  summary: string;
};

export default function HomePage() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [imageMime, setImageMime] = useState<string>('image/jpeg');
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [showWizard, setShowWizard] = useState(false);
  const [showFlock, setShowFlock] = useState(false);

  const { addEntry } = useHistory();

  const handleImageSelected = useCallback((file: File) => {
    setAnalysis(null);
    setError(null);
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setImagePreview(result);
      const base64 = result.split(',')[1];
      setImageBase64(base64);
      setImageMime(file.type || 'image/jpeg');
      setShowWizard(true);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleAnalyze = async (wizardAnswers?: WizardAnswers) => {
    if (!imageBase64) return;
    setAnalyzing(true);
    setError(null);
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64, mimeType: imageMime, wizardAnswers }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setAnalysis(data.analysis);
      if (data.analysis.isChicken && imagePreview) {
        addEntry(imagePreview, data.analysis);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Analysis failed. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleWizardComplete = (answers: WizardAnswers) => {
    setShowWizard(false);
    handleAnalyze(answers);
  };

  const handleWizardSkip = () => {
    setShowWizard(false);
    handleAnalyze();
  };

  const handleReset = () => {
    setImagePreview(null);
    setImageBase64(null);
    setAnalysis(null);
    setError(null);
    setShowWizard(false);
  };

  const handleSelectHistoryEntry = (entry: HistoryEntry) => {
    setImagePreview(entry.imagePreview);
    setAnalysis(entry.analysis);
    setError(null);
  };

  return (
    <div className="min-h-screen grid-bg relative">
      <div className="fixed top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(245,166,35,0.06) 0%, transparent 70%)', filter: 'blur(40px)' }} />
      <div className="fixed bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,212,180,0.05) 0%, transparent 70%)', filter: 'blur(40px)' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 pb-20">
        <Header
          onOpenHistory={() => setHistoryOpen(true)}
          onOpenFlock={() => setShowFlock(true)}
        />
        <main>
          {!analysis ? (
            <div className="fade-in-up" style={{ animationDelay: '0.2s' }}>
              <UploadZone
                imagePreview={imagePreview}
                onImageSelected={handleImageSelected}
                onAnalyze={() => setShowWizard(true)}
                onReset={handleReset}
                analyzing={analyzing}
                error={error}
              />
            </div>
          ) : (
            <AnalysisResults
              analysis={analysis}
              imagePreview={imagePreview!}
              onReset={handleReset}
            />
          )}
        </main>
      </div>

      {analyzing && <AnalyzingOverlay />}

      {/* Context Wizard Modal */}
      {showWizard && imagePreview && (
        <ContextWizard
          imagePreview={imagePreview}
          onComplete={handleWizardComplete}
          onSkip={handleWizardSkip}
        />
      )}

      {/* Flock Mode Modal */}
      {showFlock && <FlockMode onClose={() => setShowFlock(false)} />}

      {/* Onboarding Tour */}
      <OnboardingTour />

      <HistoryPanel
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        onSelectEntry={handleSelectHistoryEntry}
      />
    </div>
  );
}
