import { FORMATION_INFO } from '@/types';
import type { FormationType } from '@/types';

interface InfoCardProps {
  formation: FormationType;
}

export function InfoCard({ formation }: InfoCardProps) {
  const info = FORMATION_INFO[formation];

  return (
    <div className="fixed bottom-24 right-6 z-50 w-72 animate-fade-in">
      <div className="glass-panel rounded-lg p-4 border-l-4 border-l-[#00ff41]">
        <h3 className="text-sm font-bold text-[#00ff41] uppercase tracking-wider mb-2">
          {info.name}
        </h3>
        <p className="text-xs text-white/70 leading-relaxed">
          {info.description}
        </p>
      </div>
    </div>
  );
}
