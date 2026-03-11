/**
 * Types inferred from Requirement Doc for US1/US2 (View & Navigate Calendar, Add Entry panel).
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

export interface CreateTimeEntryPayload {
  description?: string;
  projectId: string;
  taskId: string;
  featureId?: string;
  billable?: boolean;
  startTime?: string; // HH:MM
  endTime?: string; // HH:MM
  date?: string; // YYYY-MM-DD, defaults to today when omitted
}
