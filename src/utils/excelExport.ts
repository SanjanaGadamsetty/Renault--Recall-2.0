import * as XLSX from 'xlsx';
import type { InvestigationHistoryEntry } from '../data/demoCases';

interface ExcelExportOptions {
  records: InvestigationHistoryEntry[];
  vehicleId?: string;
  monthLabel: string;
  year: number | 'all';
  monthIndex: number | 'all';
}

export function exportHistoryToExcel({
  records,
  vehicleId,
  monthLabel,
  year,
  monthIndex,
}: ExcelExportOptions): void {
  const rows = records.map((entry) => ({
    Date: entry.date,
    'Vehicle ID': entry.vehicleId,
    Model: entry.vehicleModel,
    'Customer Complaint': entry.customerComplaint,
    'Investigation Summary': entry.investigationSummary,
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  worksheet['!cols'] = [
    { wch: 14 },
    { wch: 16 },
    { wch: 18 },
    { wch: 42 },
    { wch: 76 },
  ];

  const workbook = XLSX.utils.book_new();
  const sheetMonthPart = monthIndex === 'all' ? 'All' : monthLabel.slice(0, 3);
  const sheetYearPart = year === 'all' ? 'AllYears' : String(year);
  const safeSheetName = `${sheetMonthPart} ${sheetYearPart}`.slice(0, 31);
  XLSX.utils.book_append_sheet(workbook, worksheet, safeSheetName);

  const vehicleTag = vehicleId ? `${vehicleId}_` : '';
  const yearTag = year === 'all' ? 'All_Years' : String(year);
  const monthTag =
    monthIndex === 'all' ? 'All_Months' : String(monthIndex + 1).padStart(2, '0');
  XLSX.writeFile(workbook, `RECALL_2.0_${vehicleTag}History_${yearTag}-${monthTag}.xlsx`);
}
