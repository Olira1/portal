import { Phase, Week } from '../lib/supabase';
import { ChevronRight, ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  phases: Phase[];
  weeks: Week[];
  selectedPhaseId: string | null;
  selectedWeekId: string | null;
  onPhaseSelect: (phaseId: string) => void;
  onWeekSelect: (weekId: string) => void;
}

export const Sidebar = ({
  phases,
  weeks,
  selectedPhaseId,
  selectedWeekId,
  onPhaseSelect,
  onWeekSelect,
}: SidebarProps) => {
  const [expandedPhases, setExpandedPhases] = useState<Set<string>>(new Set());

  const togglePhase = (phaseId: string) => {
    const newExpanded = new Set(expandedPhases);
    if (newExpanded.has(phaseId)) {
      newExpanded.delete(phaseId);
    } else {
      newExpanded.add(phaseId);
    }
    setExpandedPhases(newExpanded);
  };

  const getWeeksForPhase = (phaseId: string) => {
    return weeks
      .filter(week => week.phase_id === phaseId)
      .sort((a, b) => a.order_index - b.order_index);
  };

  return (
    <div className="w-80 bg-slate-800 text-white h-[calc(100vh-4rem)] overflow-y-auto">
      <div className="p-4">
        <h2 className="text-lg font-bold mb-4">Course Structure</h2>
        <div className="space-y-2">
          {phases.sort((a, b) => a.order_index - b.order_index).map(phase => {
            const phaseWeeks = getWeeksForPhase(phase.id);
            const isExpanded = expandedPhases.has(phase.id);

            return (
              <div key={phase.id} className="border border-slate-700 rounded-lg overflow-hidden">
                <button
                  onClick={() => {
                    togglePhase(phase.id);
                    onPhaseSelect(phase.id);
                  }}
                  className={`w-full p-3 flex items-center justify-between hover:bg-slate-700 transition-colors ${
                    selectedPhaseId === phase.id ? 'bg-slate-700' : ''
                  }`}
                >
                  <span className="font-medium text-left">{phase.title}</span>
                  {isExpanded ? (
                    <ChevronDown className="w-5 h-5 flex-shrink-0" />
                  ) : (
                    <ChevronRight className="w-5 h-5 flex-shrink-0" />
                  )}
                </button>

                {isExpanded && phaseWeeks.length > 0 && (
                  <div className="bg-slate-900 border-t border-slate-700">
                    {phaseWeeks.map(week => (
                      <button
                        key={week.id}
                        onClick={() => onWeekSelect(week.id)}
                        className={`w-full p-3 pl-6 text-left hover:bg-slate-700 transition-colors border-l-4 ${
                          selectedWeekId === week.id
                            ? 'border-blue-500 bg-slate-700'
                            : 'border-transparent'
                        }`}
                      >
                        <span className="text-sm">{week.title}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
