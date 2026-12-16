import React from 'react';
import { FileText, Loader2 } from 'lucide-react';
import type { DemoVehicleCase } from '../data/demoCases';

interface InvestigationSummaryProps {
  activeCase: DemoVehicleCase | null;
  isInvestigating: boolean;
  hasCompleted: boolean;
}

export const InvestigationSummary: React.FC<InvestigationSummaryProps> = ({
  activeCase,
  isInvestigating,
  hasCompleted,
}) => {
  return (
    <section
      aria-labelledby="summary-heading"
      className="rounded-xl border border-neutral-200 bg-white overflow-hidden"
    >
      <div className="px-5 py-4 border-b border-neutral-200 flex items-center gap-2.5">
        <span className="w-1 h-5 rounded-sm bg-black shrink-0" aria-hidden="true" />
        <FileText className="w-4 h-4 text-black shrink-0" />
        <h2 id="summary-heading" className="text-base font-bold text-black">
          AI Investigation Summary
        </h2>
      </div>

      <div className="p-5">
        {isInvestigating && (
          <div className="rounded-lg border border-neutral-300 bg-neutral-50 p-4 flex items-center gap-2.5 text-sm text-black font-medium">
            <Loader2 className="w-4 h-4 animate-spin shrink-0" />
            <span>Running investigation...</span>
          </div>
        )}

        {!isInvestigating && (!hasCompleted || !activeCase) && (
          <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-600">
            Select a vehicle or enter a Vehicle ID and complaint, then click{' '}
            <strong className="font-semibold text-black">Investigate</strong>.
          </div>
        )}

        {!isInvestigating && hasCompleted && activeCase && (
          <div className="space-y-3">
            <div className="text-xs font-medium text-neutral-500">
              {activeCase.vehicleId} · {activeCase.vehicleLabel}
            </div>
            <ul className="list-disc pl-5 space-y-2.5 text-sm text-neutral-800 leading-relaxed marker:text-black">
              {activeCase.aiSummaryPoints.map((point) => (
                <li key={point.label}>
                  <span className="font-semibold text-black">{point.label}:</span>{' '}
                  <span>{point.text}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};
