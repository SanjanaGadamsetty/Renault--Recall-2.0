import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Car,
  FileText,
  Loader2,
  RotateCcw,
  Search,
} from 'lucide-react';
import { Sidebar, type NavSection } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { ToolExecutionGrid } from './components/ToolExecutionGrid';
import { InvestigationSummary } from './components/InvestigationSummary';
import { HistoryView } from './components/HistoryView';
import { VehicleImage } from './components/VehicleImage';
import {
  INITIAL_INVESTIGATION_HISTORY,
  INITIAL_TOOLS,
  SYNTHETIC_DEMO_CASES,
  findDemoCaseByVehicleId,
  type DemoVehicleCase,
  type InvestigationHistoryEntry,
  type ToolExecutionItem,
} from './data/demoCases';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [vehicleId, setVehicleId] = useState('');
  const [complaint, setComplaint] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const [tools, setTools] = useState<ToolExecutionItem[]>(INITIAL_TOOLS);
  const [progress, setProgress] = useState<number>(0);
  const [isInvestigating, setIsInvestigating] = useState(false);
  const [hasCompleted, setHasCompleted] = useState(false);

  const [activeCase, setActiveCase] = useState<DemoVehicleCase | null>(null);
  const [historyRecords, setHistoryRecords] = useState<InvestigationHistoryEntry[]>(
    INITIAL_INVESTIGATION_HISTORY
  );

  const timersRef = useRef<number[]>([]);

  const clearScheduledTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearScheduledTimers();
    };
  }, []);

  const resetInvestigationState = () => {
    clearScheduledTimers();
    setIsInvestigating(false);
    setHasCompleted(false);
    setProgress(0);
    setTools(INITIAL_TOOLS.map((t) => ({ ...t, status: 'Waiting', outputPreview: undefined })));
    setActiveCase(null);
  };

  const handleSelectDemo = (demo: DemoVehicleCase) => {
    resetInvestigationState();
    setVehicleId(demo.vehicleId);
    setComplaint(demo.defaultComplaint);
    setFormError(null);
  };

  const handleResetAll = () => {
    resetInvestigationState();
    setVehicleId('');
    setComplaint('');
    setFormError(null);
  };

  const handleInvestigate = (e: React.FormEvent) => {
    e.preventDefault();
    if (isInvestigating) return;

    const trimmedId = vehicleId.trim();
    const trimmedComplaint = complaint.trim();

    if (!trimmedId) {
      setFormError('Enter a Vehicle ID or select a vehicle above.');
      return;
    }

    if (!trimmedComplaint) {
      setFormError('Enter the current customer complaint.');
      return;
    }

    const matchedCase = findDemoCaseByVehicleId(trimmedId);
    if (!matchedCase) {
      const availableIds = SYNTHETIC_DEMO_CASES.map((c) => c.vehicleId).join(', ');
      setFormError(
        `No vehicle record found for "${trimmedId}". Available vehicles: ${availableIds}.`
      );
      return;
    }

    setFormError(null);
    clearScheduledTimers();

    setIsInvestigating(true);
    setHasCompleted(false);
    setActiveCase(matchedCase);
    setProgress(8);
    setTools(
      INITIAL_TOOLS.map((t, idx) => ({
        ...t,
        status: idx === 0 ? 'Running' : 'Waiting',
        outputPreview: undefined,
      }))
    );

    const stepDurationMs = 1350;
    const totalTools = INITIAL_TOOLS.length;

    INITIAL_TOOLS.forEach((_, idx) => {
      const completeAt = (idx + 1) * stepDurationMs;

      const completeTimer = window.setTimeout(() => {
        setTools((prev) =>
          prev.map((item, itemIdx) => {
            if (itemIdx === idx) {
              return {
                ...item,
                status: 'Completed',
                outputPreview: matchedCase.toolOutputs[item.name],
              };
            }
            if (itemIdx === idx + 1) {
              return {
                ...item,
                status: 'Running',
              };
            }
            return item;
          })
        );
        const nextPercent = Math.round(((idx + 1) / totalTools) * 100);
        setProgress(nextPercent);

        if (idx === totalTools - 1) {
          const now = new Date();
          const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

          setHistoryRecords((prev) => [
            {
              id: `hist-${Date.now()}`,
              vehicleId: matchedCase.vehicleId,
              vehicleModel: matchedCase.vehicleLabel,
              customerComplaint: trimmedComplaint,
              investigationSummary: matchedCase.aiInvestigationSummary,
              date: todayIso,
            },
            ...prev,
          ]);
          setIsInvestigating(false);
          setHasCompleted(true);
        }
      }, completeAt);

      timersRef.current.push(completeTimer);
    });
  };

  const selectedVehicle = findDemoCaseByVehicleId(vehicleId) ?? activeCase ?? null;
  const selectedDemoId = selectedVehicle?.id ?? null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F5] text-neutral-900">
      <TopBar onOpenMobileMenu={() => setMobileMenuOpen(true)} />

      <div className="flex-1 flex min-h-0">
        <Sidebar
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            {activeSection === 'history' ? (
              <HistoryView
                records={historyRecords}
                selectedVehicle={selectedVehicle}
                onNavigateDashboard={() => setActiveSection('dashboard')}
              />
            ) : (
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <span
                    className="w-1.5 h-7 rounded-sm bg-black shrink-0"
                    aria-hidden="true"
                  />
                  <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-black">
                    Vehicle History Investigation
                  </h1>
                </div>

                <section
                  aria-label="Vehicle Investigation Intake"
                  className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-5 space-y-4"
                >
                  <div className="space-y-4 pb-4 border-b border-neutral-100">
                    {(vehicleId || complaint || hasCompleted) && (
                      <div className="flex items-center justify-end">
                        <button
                          type="button"
                          onClick={handleResetAll}
                          disabled={isInvestigating}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-black cursor-pointer disabled:opacity-50"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Reset</span>
                        </button>
                      </div>
                    )}

                    {/* Horizontally moving Renault vehicles showcase */}
                    <div className="group/marquee relative overflow-hidden rounded-lg">
                      <div className="flex w-max py-0.5 animate-horizontal-marquee group-hover/marquee:[animation-play-state:paused]">
                        {[false, true].map((isDuplicate) => (
                          <div
                            key={isDuplicate ? 'track-copy' : 'track-primary'}
                            aria-hidden={isDuplicate ? true : undefined}
                            className="flex gap-3 pr-3 shrink-0"
                          >
                            {SYNTHETIC_DEMO_CASES.map((demo) => (
                              <div
                                key={`${demo.id}-${isDuplicate ? 'dup' : 'main'}`}
                                className="relative w-[280px] sm:w-[340px] shrink-0 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100"
                              >
                                <div className="relative h-48 sm:h-56 w-full overflow-hidden">
                                  <VehicleImage
                                    src={demo.imageSrc}
                                    alt={demo.imageAlt}
                                    label={demo.vehicleLabel}
                                    className="w-full h-full object-cover"
                                  />
                                  <div
                                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                                    aria-hidden="true"
                                  />
                                  <div className="absolute inset-x-0 bottom-0 px-3.5 py-2.5 text-white">
                                    <div className="text-sm font-bold tracking-tight truncate">
                                      {demo.buttonTitle}
                                    </div>
                                    <div className="text-xs font-mono text-neutral-200 truncate">
                                      {demo.vehicleId}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Two quick-select sample data items directly below the moving cars */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {SYNTHETIC_DEMO_CASES.slice(0, 2).map((sample) => {
                        const isSelected = selectedDemoId === sample.id;
                        return (
                          <button
                            key={sample.id}
                            type="button"
                            onClick={() => handleSelectDemo(sample)}
                            disabled={isInvestigating}
                            className={`rounded-lg border px-4 py-3 text-left transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-black ${
                              isSelected
                                ? 'border-black bg-neutral-100'
                                : 'border-neutral-200 bg-neutral-50 hover:border-black hover:bg-white'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-black">
                                {sample.vehicleLabel}
                              </span>
                              <span className="text-xs font-mono text-neutral-600 tabular-nums">
                                {sample.vehicleId}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-neutral-700 truncate">
                              {sample.defaultComplaint}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <form onSubmit={handleInvestigate} noValidate className="space-y-3">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-end">
                      <div className="lg:col-span-4">
                        <label
                          htmlFor="vehicle-id-input"
                          className="block text-xs font-semibold text-neutral-700 mb-1.5"
                        >
                          Vehicle ID{' '}
                          <span className="text-black" aria-hidden="true">
                            *
                          </span>
                        </label>
                        <div className="relative">
                          <Car
                            className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                            aria-hidden="true"
                          />
                          <input
                            id="vehicle-id-input"
                            type="text"
                            value={vehicleId}
                            onChange={(e) => {
                              setVehicleId(e.target.value);
                              if (formError) setFormError(null);
                            }}
                            placeholder="e.g. RN-DUS-1001"
                            disabled={isInvestigating}
                            className="w-full rounded-lg border border-neutral-300 bg-white pl-9 pr-3 py-2.5 text-sm font-mono text-black placeholder:text-neutral-400 focus:border-black focus:outline-none focus:ring-2 focus:ring-black/15 disabled:bg-neutral-50"
                          />
                        </div>
                      </div>

                      <div className="lg:col-span-6">
                        <label
                          htmlFor="complaint-textarea"
                          className="block text-xs font-semibold text-neutral-700 mb-1.5"
                        >
                          Current Customer Complaint{' '}
                          <span className="text-black" aria-hidden="true">
                            *
                          </span>
                        </label>
                        <div className="relative">
                          <FileText
                            className="w-4 h-4 text-neutral-400 absolute left-3 top-3 pointer-events-none"
                            aria-hidden="true"
                          />
                          <textarea
                            id="complaint-textarea"
                            rows={1}
                            value={complaint}
                            onChange={(e) => {
                              setComplaint(e.target.value);
                              if (formError) setFormError(null);
                            }}
                            placeholder="Enter customer complaint..."
                            disabled={isInvestigating}
                            className="w-full rounded-lg border border-neutral-300 bg-white pl-9 pr-3 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-black focus:outline-none focus:ring-2 focus:ring-black/15 disabled:bg-neutral-50 resize-y min-h-[42px]"
                          />
                        </div>
                      </div>

                      <div className="lg:col-span-2">
                        <button
                          type="submit"
                          disabled={isInvestigating}
                          className="w-full h-[42px] inline-flex items-center justify-center gap-2 px-4 rounded-lg bg-black hover:bg-neutral-800 text-white text-sm font-bold transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap focus-visible:outline-2 focus-visible:outline-black"
                        >
                          {isInvestigating ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Search className="w-4 h-4" />
                          )}
                          <span>{isInvestigating ? 'Running...' : 'Investigate'}</span>
                        </button>
                      </div>
                    </div>

                    {formError && (
                      <div
                        role="alert"
                        className="rounded-lg border border-neutral-300 bg-neutral-100 px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5"
                      >
                        <div className="flex items-start gap-2 text-xs text-neutral-900">
                          <AlertCircle className="w-4 h-4 text-black shrink-0 mt-0.5" />
                          <span>{formError}</span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {SYNTHETIC_DEMO_CASES.map((demo) => (
                            <button
                              key={demo.id}
                              type="button"
                              onClick={() => handleSelectDemo(demo)}
                              className="px-2.5 py-1 rounded bg-white border border-neutral-300 text-[11px] font-semibold text-black hover:bg-black hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                            >
                              {demo.vehicleId}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </form>
                </section>

                <ToolExecutionGrid tools={tools} progress={progress} />

                <InvestigationSummary
                  activeCase={activeCase}
                  isInvestigating={isInvestigating}
                  hasCompleted={hasCompleted}
                />
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
