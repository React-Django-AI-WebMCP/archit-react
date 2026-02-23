/**
 * Types inferred from Requirement Doc for US1 (View & Navigate Calendar).
 * API contract is NEEDS CLARIFICATION; these match doc concepts only.
 */

export interface TimeEntryForGrid {
  id: string;
  title?: string;
  durationMinutes: number;
  projectName?: string;
  taskName?: string;
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  date: string; // YYYY-MM-DD
}

export interface CalendarDataResponse {
  timeEntries: TimeEntryForGrid[];
  weekTotalMinutes: number;
  dayTotalsMinutes: Record<string, number>; // date YYYY-MM-DD -> minutes
}
