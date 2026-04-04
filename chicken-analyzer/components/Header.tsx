'use client';

import { Clock } from 'lucide-react';
import { useHistory } from '@/context/HistoryContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

type Props = {
  onOpenHistory: () => void;
};

export default function Header({ onOpenHistory }: Props) {
  const { history } = useHistory();

  return (
    <header className="pt-10 pb-8 border-b border-border mb-6">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-2xl bg-gradient-to-br from-[#f5a623]/15 to-[#f5a623]/5 border border-[#f5a623]/30">
                🐔
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full animate-ping bg-[#00d4b4]/60 border border-[#00d4b4]" />
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#00d4b4]" />
            </div>
            <div>
              <h1 className="font-syne text-2xl font-800 tracking-tight text-primary">
                PoultryAI
              </h1>
              <p className="text-xs font-medium text-muted-foreground tracking-widest uppercase">
                VISION ANALYSIS SYSTEM
              </p>
            </div>
          </div>
          <p className="text-sm max-w-md text-secondary-foreground leading-relaxed">
            Advanced AI-powered chicken identification and health assessment. Upload an image to get instant breed detection, sexing, age estimation, and health scoring.
          </p>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2 mt-2 flex-shrink-0">
          <div className="hidden sm:flex items-center gap-2">
            <Badge variant="outline" className="flex items-center gap-2 bg-[#00d4b4]/10 text-[#00d4b4] border-[#00d4b4]/20 py-1.5 px-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00d4b4]" />
              AI Active
            </Badge>
            <Badge variant="outline" className="bg-[#f5a623]/10 text-[#f5a623] border-[#f5a623]/20 py-1.5 px-3 font-syne">
              llama-3.2-90b
            </Badge>
          </div>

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
