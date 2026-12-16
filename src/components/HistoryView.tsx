import React, { useMemo, useState } from 'react';
import { Calendar, Car, Download, History } from 'lucide-react';
import type { DemoVehicleCase, InvestigationHistoryEntry } from '../data/demoCases';
import { exportHistoryToExcel } from '../utils/excelExport';

interface HistoryViewProps {
  records: InvestigationHistoryEntry[];
  selectedVehicle: DemoVehicleCase | null;
  onNavigateDashboard: () => void;
}

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const HistoryView: React.FC<HistoryViewProps> = ({
  records,
  selectedVehicle,
  onNavigateDashboard,
}) => {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();

  const [selectedMonth, setSelectedMonth] = useState<number | 'all'>(currentMonth);
  const [selectedYear, setSelectedYear] = useState<number | 'all'>(currentYear);

  // Scope strictly to the vehicle currently selected on the Dashboard
  const vehicleRecords = useMemo(() => {
    if (!selectedVehicle) return [];
    const targetId = selectedVehicle.vehicleId.toUpperCase();
    return records.filter((rec) => rec.vehicleId.toUpperCase() === targetId);
  }, [records, selectedVehicle]);

  // Dynamically compute all available years (full range + any year present in scoped records)
  const availableYears = useMemo(() => {
    const years = new Set<number>();
    let minYear = Math.min(2020, currentYear - 5);
    let maxYear = currentYear;

    for (const rec of vehicleRecords) {
      const parsedYear = Number(rec.date.slice(0, 4));
      if (!Number.isNaN(parsedYear) && parsedYear > 1900) {
        years.add(parsedYear);
        if (parsedYear < minYear) minYear = parsedYear;
        if (parsedYear > maxYear) maxYear = parsedYear;
      }
    }

    for (let y = minYear; y <= maxYear; y++) {
      years.add(y);
    }

    return Array.from(years).sort((a, b) => b - a);
  }, [vehicleRecords, currentYear]);

  // Distinct periods that contain records for the selected vehicle
  const populatedPeriods = useMemo(() => {
    const map = new Map<string, { year: number; month: number; count: number }>();
    for (const rec of vehicleRecords) {
      const [yStr, mStr] = rec.date.split('-');
      const year = Number(yStr);
      const month = Number(mStr) - 1;
      if (!Number.isNaN(year) && !Number.isNaN(month) && month >= 0 && month <= 11) {
        const key = `${year}-${mStr}`;
        const existing = map.get(key);
        if (existing) {
          existing.count += 1;
        } else {
          map.set(key, { year, month, count: 1 });
        }
      }
    }
    return Array.from(map.values()).sort(
      (a, b) => b.year - a.year || b.month - a.month
    );
  }, [vehicleRecords]);

  const filteredRecords = useMemo(() => {
    return vehicleRecords
      .filter((rec) => {
        const [yStr, mStr] = rec.date.split('-');
        const recYear = Number(yStr);
        const recMonth = Number(mStr) - 1;
        const yearMatches = selectedYear === 'all' || recYear === selectedYear;
        const monthMatches = selectedMonth === 'all' || recMonth === selectedMonth;
        return yearMatches && monthMatches;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [vehicleRecords, selectedMonth, selectedYear]);

  const periodHeading = useMemo(() => {
    const monthText =
      selectedMonth === 'all' ? 'All Months' : MONTH_NAMES[selectedMonth];
    const yearText = selectedYear === 'all' ? 'All Years' : String(selectedYear);
    if (selectedMonth === 'all' && selectedYear === 'all') {
      return 'All Investigations';
    }
    return `${monthText} ${yearText} Investigations`;
  }, [selectedMonth, selectedYear]);

  const handleDownloadExcel = () => {
    if (!selectedVehicle || filteredRecords.length === 0) return;
    exportHistoryToExcel({
      records: filteredRecords,
      vehicleId: selectedVehicle.vehicleId,
      monthLabel:
        selectedMonth === 'all' ? 'All Months' : MONTH_NAMES[selectedMonth],
      year: selectedYear,
      monthIndex: selectedMonth,
    });
  };

  return (
    <div className="space-y-5">
      {/* Page Title */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className="w-1.5 h-7 rounded-sm bg-black shrink-0"
            aria-hidden="true"
          />
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-black">
              Investigation History
            </h1>
          </div>
        </div>

        {selectedVehicle && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-black">
            <Car className="w-3.5 h-3.5" />
            <span className="font-mono">{selectedVehicle.vehicleId}</span>
            <span className="text-neutral-400">·</span>
            <span>{selectedVehicle.vehicleLabel}</span>
          </span>
        )}
      </div>

      {!selectedVehicle ? (
        <section className="rounded-xl border border-neutral-200 bg-white p-8 text-center space-y-4">
          <p className="text-sm text-neutral-700">
            No vehicle is currently selected on the Dashboard. Select a vehicle on the Dashboard to view its history.
          </p>
          <button
            type="button"
            onClick={onNavigateDashboard}
            className="px-4 py-2 rounded-lg bg-black hover:bg-neutral-800 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            Go to Dashboard
          </button>
        </section>
      ) : (
        <>
          {/* Filter Bar & Download Excel Action */}
          <section
            aria-labelledby="history-filter-heading"
            className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
          >
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-neutral-700">
                <Calendar className="w-4 h-4 text-black" />
                <span id="history-filter-heading">Filter Period:</span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <label htmlFor="history-month-select" className="sr-only">
                  Month
                </label>
                <select
                  id="history-month-select"
                  value={selectedMonth}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSelectedMonth(val === 'all' ? 'all' : Number(val));
                  }}
                  className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-black focus:border-black focus:outline-none focus:ring-2 focus:ring-black/15 cursor-pointer"
                >
                  <option value="all">All Months</option>
                  {MONTH_NAMES.map((name, idx) => (
                    <option key={name} value={idx}>
                      {name}
                    </option>
                  ))}
                </select>

                <label htmlFor="history-year-select" className="sr-only">
                  Year
                </label>
                <select
                  id="history-year-select"
                  value={selectedYear}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSelectedYear(val === 'all' ? 'all' : Number(val));
                  }}
                  className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-xs sm:text-sm font-mono font-medium text-black focus:border-black focus:outline-none focus:ring-2 focus:ring-black/15 cursor-pointer tabular-nums"
                >
                  <option value="all">All Years</option>
                  {availableYears.map((yr) => (
                    <option key={yr} value={yr}>
                      {yr}
                    </option>
                  ))}
                </select>

                {(selectedMonth !== 'all' || selectedYear !== 'all') && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedMonth('all');
                      setSelectedYear('all');
                    }}
                    className="px-2.5 py-1.5 rounded-lg border border-neutral-200 bg-neutral-50 hover:bg-neutral-100 text-xs font-medium text-neutral-700 hover:text-black transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Show All
                  </button>
                )}
              </div>

              <span className="text-xs font-medium text-neutral-500 tabular-nums">
                {filteredRecords.length} {filteredRecords.length === 1 ? 'record' : 'records'}
              </span>
            </div>

            <button
              type="button"
              onClick={handleDownloadExcel}
              disabled={filteredRecords.length === 0}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-black ${
                filteredRecords.length > 0
                  ? 'bg-black text-white hover:bg-neutral-800 cursor-pointer'
                  : 'bg-neutral-200 text-neutral-500 cursor-not-allowed'
              }`}
            >
              <Download className="w-4 h-4" />
              <span>Download Excel</span>
            </button>
          </section>

          {/* Monthly Investigations Table */}
          <section
            aria-labelledby="history-table-heading"
            className="rounded-xl border border-neutral-200 bg-white overflow-hidden"
          >
            <div className="px-5 py-3.5 border-b border-neutral-200 flex items-center gap-2.5">
              <History className="w-4 h-4 text-black shrink-0" />
              <h2 id="history-table-heading" className="text-base font-bold text-black">
                {selectedVehicle.vehicleId} · {periodHeading}
              </h2>
            </div>

            {filteredRecords.length === 0 ? (
              <div className="p-8 text-center space-y-4">
                <p className="text-sm text-neutral-600">
                  No investigations found for{' '}
                  <span className="font-mono font-semibold text-black">
                    {selectedVehicle.vehicleId}
                  </span>{' '}
                  in{' '}
                  <span className="font-semibold text-black">
                    {selectedMonth === 'all' ? 'All Months' : MONTH_NAMES[selectedMonth]}{' '}
                    {selectedYear === 'all' ? 'All Years' : selectedYear}
                  </span>
                  .
                </p>

                {populatedPeriods.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-xs font-medium text-neutral-500">
                      Available months for {selectedVehicle.vehicleId}:
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      {populatedPeriods.map((p) => (
                        <button
                          key={`${p.year}-${p.month}`}
                          type="button"
                          onClick={() => {
                            setSelectedYear(p.year);
                            setSelectedMonth(p.month);
                          }}
                          className="px-3 py-1.5 rounded-lg border border-neutral-300 bg-neutral-50 hover:bg-black hover:text-white text-xs font-semibold text-black transition-colors cursor-pointer tabular-nums"
                        >
                          {MONTH_NAMES[p.month]} {p.year} ({p.count})
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedMonth('all');
                          setSelectedYear('all');
                        }}
                        className="px-3 py-1.5 rounded-lg bg-black text-white hover:bg-neutral-800 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Show All ({vehicleRecords.length})
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-neutral-50 border-b border-neutral-200 text-xs font-semibold text-neutral-600">
                      <th className="py-3 pl-5 pr-3 whitespace-nowrap">Vehicle ID</th>
                      <th className="py-3 px-3 min-w-[200px]">Customer Complaint</th>
                      <th className="py-3 px-3 min-w-[320px]">Investigation Summary</th>
                      <th className="py-3 pl-3 pr-5 whitespace-nowrap">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100 text-sm align-top">
                    {filteredRecords.map((entry) => (
                      <tr key={entry.id} className="hover:bg-neutral-50 transition-colors">
                        <td className="py-3.5 pl-5 pr-3 whitespace-nowrap">
                          <div className="font-mono text-xs sm:text-[13px] font-semibold text-black">
                            {entry.vehicleId}
                          </div>
                          <div className="text-xs text-neutral-500 mt-0.5">
                            {entry.vehicleModel}
                          </div>
                        </td>
                        <td className="py-3.5 px-3 text-xs sm:text-sm font-medium text-neutral-900">
                          {entry.customerComplaint}
                        </td>
                        <td className="py-3.5 px-3 text-xs sm:text-sm text-neutral-700 leading-relaxed">
                          {entry.investigationSummary}
                        </td>
                        <td className="py-3.5 pl-3 pr-5 whitespace-nowrap font-mono text-xs text-neutral-700 tabular-nums">
                          {entry.date}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
};
