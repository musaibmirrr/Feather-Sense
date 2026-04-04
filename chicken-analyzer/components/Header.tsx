'use client';

import { Clock, Sun, Moon, Bird } from 'lucide-react';
import { useHistory } from '@/context/HistoryContext';
import { useTheme } from '@/context/ThemeContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

type Props = {
  onOpenHistory: () => void;
  onOpenFlock: () => void;
};

export default function Header({ onOpenHistory, onOpenFlock }: Props) {
  const { history } = useHistory();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="pt-10 pb-8 border-b border-border mb-6">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-2xl bg-gradient-to-br from-[#f5a623]/15 to-[#f5a623]/5 border border-[#f5a623]/30">
                🪶
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full animate-ping bg-[#00d4b4]/60 border border-[#00d4b4]" />
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#00d4b4]" />
            </div>
            <div>
              <h1 className="font-syne text-2xl font-800 tracking-tight text-primary">
                Feather Sense
              </h1>
              <p className="text-xs font-medium text-muted-foreground tracking-widest uppercase">
                POULTRY VISION ANALYSIS
              </p>
            </div>
          </div>
          <p className="text-sm max-w-md text-secondary-foreground leading-relaxed">
            AI-powered poultry analysis — upload a photo to instantly identify breed, sex, age, and health status with expert-level precision.
          </p>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2 mt-2 flex-shrink-0 flex-wrap justify-end">
          <div className="hidden sm:flex items-center gap-2">
            <Badge variant="outline" className="flex items-center gap-2 bg-[#00d4b4]/10 text-[#00d4b4] border-[#00d4b4]/20 py-1.5 px-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00d4b4]" />
              Poultry Agent is active
            </Badge>
            <Badge variant="outline" className="bg-[#f5a623]/10 text-[#f5a623] border-[#f5a623]/20 py-1.5 px-3 font-syne">
              Precision Mode
            </Badge>
          </div>

          {/* Flock Mode button */}
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenFlock}
            className="flex items-center gap-2 text-[#00d4b4] bg-card border-[#00d4b4]/20 hover:bg-[#00d4b4]/10 hover:border-[#00d4b4]/40"
          >
            <Bird size={13} />
            <span className="hidden sm:inline">Flock Mode</span>
          </Button>

          {/* Dark/Light toggle */}
          <Button
            variant="outline"
            size="sm"
            onClick={toggleTheme}
            className="flex items-center gap-2 text-muted-foreground bg-card border-border hover:bg-muted"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
          </Button>

          {/* History button */}
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenHistory}
            className="flex items-center gap-2 text-muted-foreground bg-card border-border hover:bg-muted relative"
          >
            <Clock size={13} />
            <span className="hidden sm:inline">History</span>
            {history.length > 0 && (
              <span className="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold bg-[#f5a623] text-[#0a0c0f]">
                {history.length > 9 ? '9+' : history.length}
              </span>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
