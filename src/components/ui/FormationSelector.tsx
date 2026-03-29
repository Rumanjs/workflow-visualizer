import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { FormationType } from '@/types';

interface FormationSelectorProps {
  formation: FormationType;
  onFormationChange: (formation: FormationType) => void;
}

const formations: FormationType[] = ['sphere', 'cube', 'helix', 'donut'];

export function FormationSelector({ formation, onFormationChange }: FormationSelectorProps) {
  const currentIndex = formations.indexOf(formation);

  const handlePrevious = () => {
    const newIndex = (currentIndex - 1 + formations.length) % formations.length;
    onFormationChange(formations[newIndex]);
  };

  const handleNext = () => {
    const newIndex = (currentIndex + 1) % formations.length;
    onFormationChange(formations[newIndex]);
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-4 px-6 py-3 rounded-full glass-panel">
        <button
          onClick={handlePrevious}
          className="p-1 rounded-lg text-white/70 hover:text-[#00ff41] hover:bg-[#00ff41]/10 transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        
        <span className="text-sm font-medium text-white uppercase tracking-wider min-w-[80px] text-center">
          {formation}
        </span>
        
        <button
          onClick={handleNext}
          className="p-1 rounded-lg text-white/70 hover:text-[#00ff41] hover:bg-[#00ff41]/10 transition-all"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
