import { useState, useCallback } from 'react';
import { getStartOfWeek, getEndOfWeek, addDays, formatDateKey } from '@/utils/dateUtils';

export type CalendarViewMode = 'day' | 'week';

export function useCalendarViewState(initialDate?: Date) {
  const [activeDate, setActiveDateState] = useState<Date>(() => initialDate ?? new Date());
  const [viewMode, setViewMode] = useState<CalendarViewMode>('week');

  const weekStart = getStartOfWeek(activeDate);
  const weekEnd = getEndOfWeek(activeDate);

  const setActiveDate = useCallback((d: Date) => {
    setActiveDateState(d);
  }, []);

  const handleToday = useCallback(() => {
    setActiveDateState(new Date());
  }, []);

  const handlePrev = useCallback(() => {
    setActiveDateState((prev) => (viewMode === 'day' ? addDays(prev, -1) : addDays(prev, -7)));
  }, [viewMode]);

  const handleNext = useCallback(() => {
    setActiveDateState((prev) => (viewMode === 'day' ? addDays(prev, 1) : addDays(prev, 7)));
  }, [viewMode]);

  const handleViewChange = useCallback((mode: CalendarViewMode) => {
    setViewMode(mode);
  }, []);

  const startDateKey = formatDateKey(viewMode === 'day' ? activeDate : weekStart);
  const endDateKey = formatDateKey(viewMode === 'day' ? activeDate : weekEnd);

  return {
    viewMode,
    activeDate,
    weekStart,
    weekEnd,
    setActiveDate,
    handleToday,
    handlePrev,
    handleNext,
    handleViewChange,
    startDateKey,
    endDateKey,
  };
}
