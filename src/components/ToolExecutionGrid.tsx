import React from 'react';
import {
  Check,
  Clock,
  Cog,
  Database,
  FileText,
  Layers,
  Loader2,
  Wrench,
} from 'lucide-react';
import type { ToolExecutionItem, ToolName } from '../data/demoCases';

interface ToolExecutionGridProps {
  tools: ToolExecutionItem[];
  progress: number;
}

function getToolIcon(name: ToolName) {
  switch (name) {
    case 'get_vehicle_details()':
      return <Database className="w-4 h-4 text-black shrink-0" />;
    case 'search_previous_complaints()':
      return <FileText className="w-4 h-4 text-black shrink-0" />;
    case 'search_maintenance_records()':
      return <Wrench className="w-4 h-4 text-black shrink-0" />;
    case 'search_repair_details()':
      return <Cog className="w-4 h-4 text-black shrink-0" />;
  }
}

export const ToolExecutionGrid: React.FC<ToolExecutionGridProps> = ({
  tools,
  progress,
}) => {
  const activeToolIndex = tools.findIndex((t) => t.status === 'Running');
  const activeTool = activeToolIndex >= 0 ? tools[activeToolIndex] : null;
  const completedCount = tools.filter((t) => t.status === 'Completed').length;
  const allCompleted = completedCount === tools.length;

  return (
    <section
      aria-labelledby="activity-heading"
      className="rounded-xl border border-neutral-200 bg-white overflow-hidden"
    >
      <div className="px-5 py-3.5 border-b border-neutral-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Layers className="w-4 h-4 text-black shrink-0" />
          <h2 id="activity-heading" className="text-base font-bold text-black">
            Investigation Activity
          </h2>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {activeTool && (
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-black">
              <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
              <span className="truncate max-w-[210px] sm:max-w-none">
                {activeTool.label}...
              </span>
            </div>
          )}

          <div
            className="w-36 sm:w-44 h-2.5 rounded-full bg-neutral-100 overflow-hidden border border-neutral-300"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Investigation progress"
          >
            <div
              className="h-full rounded-full bg-black transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-xs font-semibold text-neutral-800 tabular-nums w-9 text-right">
            {progress}%
          </span>
        </div>
      </div>

      {/* Live dynamic AI tool stage box */}
      <div className="px-5 pt-4">
        <div
          aria-live="polite"
          className={`rounded-lg border px-4 py-3 flex items-center justify-between gap-3 transition-colors ${
            activeTool
              ? 'border-black bg-neutral-100'
              : allCompleted
                ? 'border-neutral-300 bg-neutral-50'
                : 'border-neutral-200 bg-neutral-50'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            {activeTool ? (
              <Loader2 className="w-4 h-4 text-black animate-spin shrink-0" />
            ) : allCompleted ? (
              <Check className="w-4 h-4 text-black shrink-0" />
            ) : (
              <Clock className="w-4 h-4 text-neutral-500 shrink-0" />
            )}

            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-semibold text-black truncate">
                {activeTool
                  ? `Step ${activeToolIndex + 1} of ${tools.length}: ${activeTool.label}...`
                  : allCompleted
                    ? 'All 4 investigation tools completed'
                    : 'Ready to run 4 investigation tools'}
              </div>
              <div className="text-xs text-neutral-600 truncate">
                {activeTool
                  ? activeTool.description
                  : allCompleted
                    ? tools[tools.length - 1]?.outputPreview ?? 'Investigation summary ready below.'
                    : 'Click Investigate to run vehicle, complaint, maintenance, and repair checks.'}
              </div>
            </div>
          </div>

          <span className="text-xs font-mono font-semibold text-neutral-700 tabular-nums shrink-0">
            {completedCount}/{tools.length}
          </span>
        </div>
      </div>

      {/* 4 AI Tools in Boxes */}
      <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {tools.map((tool, index) => {
          const isWaiting = tool.status === 'Waiting';
          const isRunning = tool.status === 'Running';
          const isCompleted = tool.status === 'Completed';

          const bodyText = isCompleted
            ? tool.outputPreview ?? 'Completed'
            : isRunning
              ? `${tool.label}...`
              : 'Waiting in queue';

          return (
            <div
              key={tool.id}
              className={`rounded-lg border p-3.5 flex flex-col justify-between gap-3 transition-all ${
                isRunning
                  ? 'border-black bg-neutral-100 ring-1 ring-black'
                  : isCompleted
                    ? 'border-neutral-300 bg-white'
                    : 'border-neutral-200 bg-neutral-50'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    {getToolIcon(tool.name)}
                    <span className="text-xs font-semibold text-neutral-500 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold whitespace-nowrap shrink-0 ${
                      isCompleted
                        ? 'bg-black text-white'
                        : isRunning
                          ? 'bg-white text-black border border-black'
                          : 'bg-neutral-200/70 text-neutral-600'
                    }`}
                  >
                    {isWaiting && <Clock className="w-3 h-3 text-neutral-500" />}
                    {isRunning && <Loader2 className="w-3 h-3 text-black animate-spin" />}
                    {isCompleted && <Check className="w-3 h-3 text-white" />}
                    <span>{tool.status}</span>
                  </span>
                </div>

                <h3 className="text-xs sm:text-sm font-bold text-black leading-snug">
                  {tool.label}
                </h3>
              </div>

              <p className="text-xs text-neutral-700 leading-relaxed border-t border-neutral-200/80 pt-2.5">
                {bodyText}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

