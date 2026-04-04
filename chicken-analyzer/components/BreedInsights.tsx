'use client';

import { getBreedInfo, getEggLayingStatus } from '@/lib/breedData';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

// ─── Breed Encyclopedia Card ────────────────────────────────────────────────

export function BreedEncyclopediaCard({ breedName }: { breedName: string }) {
  const info = getBreedInfo(breedName);
  if (!info) return null;

  const purposeColors: Record<string, { bg: string; text: string; border: string }> = {
    Egg:        { bg: 'rgba(0,212,180,0.1)',  text: '#00d4b4', border: 'rgba(0,212,180,0.25)' },
    Meat:       { bg: 'rgba(255,107,138,0.1)', text: '#ff6b8a', border: 'rgba(255,107,138,0.25)' },
    Dual:       { bg: 'rgba(245,166,35,0.1)', text: '#f5a623', border: 'rgba(245,166,35,0.25)' },
    Ornamental: { bg: 'rgba(167,139,250,0.1)', text: '#a78bfa', border: 'rgba(167,139,250,0.25)' },
  };

  const temperColors: Record<string, string> = {
    Docile: '#34d399', Active: '#00d4b4', Aggressive: '#ff6b8a', Flighty: '#fb923c',
  };

  return (
    <Card className="border-border bg-card fade-in-up">
      <CardContent className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-lg">{info.originFlag}</span>
          <span className="text-xs font-semibold tracking-widest text-muted-foreground font-syne">
            BREED ENCYCLOPEDIA
          </span>
        </div>

        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-syne font-bold text-base text-primary">{info.name}</h3>
            <p className="text-xs text-muted-foreground">{info.origin}</p>
          </div>
          <div className="flex flex-wrap gap-1 justify-end max-w-[55%]">
            {info.purpose.map(p => {
              const c = purposeColors[p];
              return (
                <Badge key={p} variant="outline" className="text-[10px] font-syne font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider"
                  style={{ background: c.bg, color: c.text, borderColor: c.border }}>
                  {p}
                </Badge>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          {[
            { label: '🥚 Eggs / Year', value: `~${info.eggsPerYear}` },
            { label: '🎨 Egg Color', value: info.eggColor },
            { label: '⚖️ Female Weight', value: info.weightRangeKg.female },
            { label: '🪹 Broodiness', value: info.broodiness },
          ].map(({ label, value }) => (
            <div key={label} className="p-3 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-accent)' }}>
              <p className="text-[10px] text-muted-foreground mb-1">{label}</p>
              <p className="text-sm font-semibold text-primary">{value}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs text-muted-foreground">Temperament:</span>
          <Badge variant="outline" className="text-[10px] font-syne font-semibold px-2.5 py-0.5 rounded-full"
            style={{
              background: `${temperColors[info.temperamentType]}15`,
              color: temperColors[info.temperamentType],
              borderColor: `${temperColors[info.temperamentType]}30`,
            }}>
            {info.temperament}
          </Badge>
        </div>

        <p className="text-xs text-muted-foreground leading-relaxed italic">"{info.notes}"</p>
      </CardContent>
    </Card>
  );
}

// ─── Egg Laying Calendar ────────────────────────────────────────────────────

const MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

export function EggCalendar({ breedName, ageStage, sex }: { breedName: string; ageStage: string; sex: string }) {
  if (sex !== 'Female') return null;
  if (ageStage === 'Chick') return null;

  const info = getBreedInfo(breedName);
  const status = getEggLayingStatus(info, ageStage, sex);
  if (!status) return null;

  const currentMonth = new Date().getMonth(); // 0-indexed
  const peakMonths = info?.peakLayingMonths ?? [3, 4, 5, 9, 10, 11];

  return (
    <Card className="border-border bg-card fade-in-up">
      <CardContent className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-base">🥚</span>
          <span className="text-xs font-semibold tracking-widest text-muted-foreground font-syne">
            EGG LAYING FORECAST
          </span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="font-syne font-bold text-lg" style={{ color: status.color }}>
              {status.eggsPerWeek}
              <span className="text-xs font-normal text-muted-foreground ml-1">eggs/week</span>
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">{status.peakLabel}</p>
          </div>
          <Badge variant="outline" className="font-syne text-xs px-3 py-1 rounded-full font-semibold"
            style={{
              background: `${status.color}15`,
              color: status.color,
              borderColor: `${status.color}40`,
            }}>
            {status.status}
          </Badge>
        </div>

        {/* Month strip */}
        <div className="grid grid-cols-12 gap-0.5">
          {MONTH_NAMES.map((month, i) => {
            const isPeak = peakMonths.includes(i + 1);
            const isCurrent = i === currentMonth;
            return (
              <div key={month} className="flex flex-col items-center gap-1">
                <div
                  className="w-full rounded-sm transition-all"
                  style={{
                    height: '24px',
                    background: isPeak
                      ? isCurrent ? status.color : `${status.color}60`
                      : 'rgba(255,255,255,0.05)',
                    border: isCurrent ? `1px solid ${status.color}` : '1px solid transparent',
                  }}
                  title={`${month}: ${isPeak ? 'Peak' : 'Low'} laying`}
                />
                <span className="text-[8px] text-muted-foreground">{month[0]}</span>
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-3 mt-2">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm" style={{ background: `${status.color}60` }} />
            <span className="text-[10px] text-muted-foreground">Peak months</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm" style={{ background: 'rgba(255,255,255,0.05)' }} />
            <span className="text-[10px] text-muted-foreground">Lower production</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm border" style={{ borderColor: status.color }} />
            <span className="text-[10px] text-muted-foreground">This month</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Confidence Disclaimer ──────────────────────────────────────────────────

export function SexConfidenceDisclaimer({ confidence }: { confidence: number }) {
  if (confidence >= 70) return null;
  return (
    <div className="mt-2 px-2.5 py-2 rounded-lg text-xs leading-relaxed"
      style={{ background: 'rgba(245,166,35,0.08)', border: '1px solid rgba(245,166,35,0.25)', color: '#f5a623' }}>
      ⚠️ Low visual confidence ({confidence}%). Sex determination may be unreliable from this image alone. Use behavioral cues (crowing, egg-laying) to confirm.
    </div>
  );
}

export function BreedConfidenceDisclaimer({ confidence }: { confidence: number }) {
  if (confidence >= 60) return null;
  return (
    <div className="mt-2 px-2.5 py-2 rounded-lg text-xs leading-relaxed"
      style={{ background: 'rgba(74,144,226,0.08)', border: '1px solid rgba(74,144,226,0.25)', color: '#4a90e2' }}>
      ℹ️ Low breed confidence ({confidence}%). The detected breed is a best visual guess — mixed-breed or unusual coloring may affect accuracy.
    </div>
  );
}
