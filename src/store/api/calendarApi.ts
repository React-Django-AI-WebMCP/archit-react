import { baseApi } from '@/store/api/baseApi';
import type { CalendarDataResponse } from '@/types/calendar';

type CalendarQueryParams = {
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
};

const emptyCalendarData = (startDate: string, endDate: string): CalendarDataResponse => {
  const dayTotals: Record<string, number> = {};
  const start = new Date(startDate);
  const end = new Date(endDate);
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    dayTotals[d.toISOString().slice(0, 10)] = 0;
  }
  return {
    timeEntries: [],
    weekTotalMinutes: 0,
    dayTotalsMinutes: dayTotals,
  };
};

/**
 * Placeholder until API contract is approved.
 * On network or server error, returns empty data so the calendar still renders (offline fallback).
 */
export const calendarApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCalendarData: builder.query<CalendarDataResponse, CalendarQueryParams>({
      async queryFn(arg, _api, _extraOptions, baseQuery) {
        const result = await baseQuery({
          url: '/calendar/entries',
          method: 'GET',
          params: { startDate: arg.startDate, endDate: arg.endDate },
        });
        if (result.error) {
          return { data: emptyCalendarData(arg.startDate, arg.endDate) };
        }
        return { data: result.data as CalendarDataResponse };
      },
      providesTags: ['Calendar'],
    }),
  }),
});

export const { useGetCalendarDataQuery } = calendarApi;
