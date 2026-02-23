import { useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useGetCalendarDataQuery } from '@/store/api/calendarApi';
import { useCalendarViewState } from '@/hooks/useCalendarViewState';
import { useToast } from '@/hooks';
import { handleApiError } from '@/utils/errorHandler';
import {
  formatToolbarDate,
  formatDurationMinutes,
  getWeekDates,
  formatDateKey,
  isSameDay,
} from '@/utils/dateUtils';
import type { TimeEntryForGrid } from '@/types/calendar';
import { ROUTES } from '@/constants/routes';
import { Link } from 'react-router-dom';

const HOURS_START = 9;
const HOURS_END = 22;
const HOURS_COUNT = HOURS_END - HOURS_START + 1;
const ROW_HEIGHT_PX = 48;
const HEADER_HEIGHT_PX = 32;
const GRID_BODY_HEIGHT_PX = HOURS_COUNT * ROW_HEIGHT_PX;

function getCurrentTimePosition(): number | null {
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes();
  if (h < HOURS_START || h > HOURS_END) return null;
  const totalMinutes = (h - HOURS_START) * 60 + m;
  return (totalMinutes / (HOURS_COUNT * 60)) * 100;
}

function getEntryPosition(startTime: string, endTime: string): { top: number; height: number } {
  const [sh = 0, sm = 0] = startTime.split(':').map(Number);
  const [eh = 0, em = 0] = endTime.split(':').map(Number);
  const startMins = (sh - HOURS_START) * 60 + sm;
  const endMins = (eh - HOURS_START) * 60 + em;
  const totalMins = HOURS_COUNT * 60;
  const top = (startMins / totalMins) * 100;
  const height = ((endMins - startMins) / totalMins) * 100;
  return { top, height };
}

export const CalendarPage = () => {
  const {
    viewMode,
    activeDate,
    handleToday,
    handlePrev,
    handleNext,
    handleViewChange,
    startDateKey,
    endDateKey,
  } = useCalendarViewState();

  const { data, error, isLoading, isFetching, refetch } = useGetCalendarDataQuery({
    startDate: startDateKey,
    endDate: endDateKey,
  });
  const { toast } = useToast();
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (error) toast.error(handleApiError(error));
  }, [error, toast]);

  const isError = Boolean(error);
  const isLoadingOrFetching = isLoading || isFetching;
  const isEmpty =
    !isError && !isLoadingOrFetching && (data ? data.timeEntries.length === 0 : false);
  const weekTotal = data?.weekTotalMinutes ?? 0;
  const dayTotals = data?.dayTotalsMinutes ?? {};
  const entries = data?.timeEntries ?? [];
  const weekDates = getWeekDates(activeDate);
  const currentTimeTop = getCurrentTimePosition();

  const dayTotalMinutes = viewMode === 'day' ? (dayTotals[formatDateKey(activeDate)] ?? 0) : 0;

  if (isError) {
    return (
      <div className="min-h-screen bg-background-primary">
        <CalendarHeader weekTotalMinutes={0} />
        <CalendarToolbar
          viewMode={viewMode}
          activeDate={activeDate}
          dayTotalMinutes={dayTotalMinutes}
          onToday={handleToday}
          onPrev={handlePrev}
          onNext={handleNext}
          onViewChange={handleViewChange}
        />
        <main className="p-4">
          <div
            className="rounded-md border border-border-primary bg-background-secondary p-6 text-center"
            aria-live="assertive"
          >
            <p className="text-t10_body_2 text-text-alerts-error">
              {(() => {
                try {
                  return handleApiError(error);
                } catch {
                  return 'Something went wrong loading the calendar. Try again.';
                }
              })()}
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-3 rounded-md border border-border-primary bg-background-primary px-3 py-2 text-t16_label text-text-primary shadow-elevation100 focus-visible:ring-2 focus-visible:ring-focusRing-primary"
              aria-label="Retry loading calendar"
            >
              Retry
            </button>
          </div>
        </main>
      </div>
    );
  }

  if (isLoadingOrFetching) {
    return (
      <div className="min-h-screen bg-background-primary">
        <CalendarHeader weekTotalMinutes={0} showPlaceholder />
        <div className="border-b border-border-primary bg-background-primary px-4 py-3">
          <div className="h-10 w-64 animate-pulse rounded bg-background-secondary" />
        </div>
        <main className="p-4" aria-busy="true" aria-live="polite">
          <div className="flex gap-4">
            <div className="flex-1 rounded-md border border-border-primary bg-background-secondary p-4">
              <div className="space-y-2">
                {Array.from({ length: HOURS_COUNT }).map((_, i) => (
                  <div key={i} className="h-12 animate-pulse rounded bg-background-tertiary" />
                ))}
              </div>
            </div>
            <aside className="w-64 shrink-0 rounded-md border border-border-primary bg-background-secondary p-4">
              <div className="h-6 w-32 animate-pulse rounded bg-background-tertiary" />
            </aside>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-primary">
      <CalendarHeader weekTotalMinutes={weekTotal} />
      <CalendarToolbar
        viewMode={viewMode}
        activeDate={activeDate}
        dayTotalMinutes={dayTotalMinutes}
        onToday={handleToday}
        onPrev={handlePrev}
        onNext={handleNext}
        onViewChange={handleViewChange}
      />
      <main className="flex gap-4 p-4">
        <section
          ref={gridRef}
          className="relative min-h-[480px] flex-1 overflow-hidden rounded-md border border-border-primary bg-background-primary shadow-elevation100"
          aria-label="Calendar grid"
          style={{
            height: HEADER_HEIGHT_PX + GRID_BODY_HEIGHT_PX,
          }}
        >
          <CalendarGrid
            viewMode={viewMode}
            activeDate={activeDate}
            weekDates={weekDates}
            entries={entries}
            dayTotals={dayTotals}
            isEmpty={isEmpty}
            currentTimeTop={currentTimeTop}
          />
        </section>
        <aside
          className="w-64 shrink-0 rounded-md border border-border-primary bg-background-secondary p-4"
          aria-label="Project tasks"
        >
          <h2 className="text-t16_label text-text-primary">Project Tasks</h2>
          <p className="mt-2 text-t14_caption text-text-secondary">Placeholder — US5</p>
        </aside>
      </main>
    </div>
  );
};

function CalendarHeader({
  weekTotalMinutes,
  showPlaceholder = false,
}: {
  weekTotalMinutes: number;
  showPlaceholder?: boolean;
}) {
  const displayTotal = showPlaceholder ? '—:— hrs' : formatDurationMinutes(weekTotalMinutes);
  return (
    <header className="border-b border-border-primary bg-background-primary px-4 py-3">
      <div className="flex items-center justify-between">
        <h1 className="text-t1_heading1 font-bold text-text-primary">Time tracking</h1>
        <span className="text-t10_body_2 text-text-secondary">Week&apos;s log: {displayTotal}</span>
      </div>
      <nav className="mt-2 flex gap-2" aria-label="Time tracking tabs">
        <Link
          to={ROUTES.HOME}
          className="rounded-md px-3 py-2 text-t16_label text-text-secondary hover:bg-background-secondary hover:text-text-primary"
        >
          Logged
        </Link>
        <Link
          to={ROUTES.CALENDAR}
          className="rounded-md bg-background-secondary px-3 py-2 text-t16_label text-text-brand"
          aria-current="page"
        >
          Calendar
        </Link>
      </nav>
    </header>
  );
}

function CalendarToolbar({
  viewMode,
  activeDate,
  dayTotalMinutes,
  onToday,
  onPrev,
  onNext,
  onViewChange,
}: {
  viewMode: 'day' | 'week';
  activeDate: Date;
  dayTotalMinutes: number;
  onToday: () => void;
  onPrev: () => void;
  onNext: () => void;
  onViewChange: (mode: 'day' | 'week') => void;
}) {
  const dateLabel =
    viewMode === 'day'
      ? `${formatToolbarDate(activeDate)} | ${formatDurationMinutes(dayTotalMinutes)}`
      : formatToolbarDate(activeDate);
  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-border-primary bg-background-primary px-4 py-3">
      <button
        type="button"
        onClick={onToday}
        className="rounded-md border border-border-primary bg-background-primary px-3 py-2 text-t16_label text-text-primary shadow-elevation100 hover:bg-background-secondary focus-visible:ring-2 focus-visible:ring-focusRing-primary"
        aria-label="Go to today"
      >
        Today
      </button>
      <button
        type="button"
        onClick={onPrev}
        className="rounded-md border border-border-primary bg-background-primary p-2 text-text-primary shadow-elevation100 hover:bg-background-secondary focus-visible:ring-2 focus-visible:ring-focusRing-primary"
        aria-label={viewMode === 'day' ? 'Previous day' : 'Previous week'}
      >
        ←
      </button>
      <button
        type="button"
        onClick={onNext}
        className="rounded-md border border-border-primary bg-background-primary p-2 text-text-primary shadow-elevation100 hover:bg-background-secondary focus-visible:ring-2 focus-visible:ring-focusRing-primary"
        aria-label={viewMode === 'day' ? 'Next day' : 'Next week'}
      >
        →
      </button>
      <span className="text-t10_body_2 text-text-secondary">{dateLabel}</span>
      <span className="h-6 w-px bg-border-primary" aria-hidden />
      <div className="flex rounded-md border border-border-primary p-1">
        <button
          type="button"
          onClick={() => onViewChange('day')}
          className={cn(
            'rounded px-3 py-1.5 text-t14_caption',
            viewMode === 'day'
              ? 'bg-background-tertiary text-text-primary'
              : 'text-text-secondary hover:text-text-primary'
          )}
          aria-pressed={viewMode === 'day'}
          aria-label="Day view"
        >
          Day
        </button>
        <button
          type="button"
          onClick={() => onViewChange('week')}
          className={cn(
            'rounded px-3 py-1.5 text-t14_caption',
            viewMode === 'week'
              ? 'bg-background-tertiary text-text-primary'
              : 'text-text-secondary hover:text-text-primary'
          )}
          aria-pressed={viewMode === 'week'}
          aria-label="Week view"
        >
          Week
        </button>
      </div>
      <button
        type="button"
        className="rounded-md border border-border-primary bg-background-primary px-3 py-2 text-t16_label text-text-primary shadow-elevation100 hover:bg-background-secondary focus-visible:ring-2 focus-visible:ring-focusRing-primary"
        aria-label="Add entry (not implemented)"
      >
        Add Entry
      </button>
    </div>
  );
}

function CalendarGrid({
  viewMode,
  activeDate,
  weekDates,
  entries,
  dayTotals,
  isEmpty,
  currentTimeTop,
}: {
  viewMode: 'day' | 'week';
  activeDate: Date;
  weekDates: Date[];
  entries: TimeEntryForGrid[];
  dayTotals: Record<string, number>;
  isEmpty: boolean;
  currentTimeTop: number | null;
}) {
  const columns = viewMode === 'day' ? 1 : 7;
  const displayDates = viewMode === 'day' ? [activeDate] : weekDates;

  return (
    <div className="relative">
      <div
        className="grid gap-px"
        style={{
          gridTemplateColumns: `4rem repeat(${columns}, 1fr)`,
          gridTemplateRows: `${HEADER_HEIGHT_PX}px repeat(${HOURS_COUNT}, ${ROW_HEIGHT_PX}px)`,
        }}
      >
        <div className="col-start-1 row-start-1 h-8" />
        {displayDates.map((d, i) => (
          <div
            key={i}
            style={{ gridColumn: i + 2, gridRow: 1 }}
            className={cn(
              'row-start-1 flex flex-col items-center justify-center gap-0.5 border-b border-border-primary bg-background-secondary px-2 py-2 text-center',
              isSameDay(d, new Date()) && 'bg-background-tertiary'
            )}
          >
            <span className="text-t14_caption text-text-secondary">
              {d.toLocaleDateString('en-US', { weekday: 'short' })}
            </span>
            <span className="text-t10_body_2 text-text-primary">
              {d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </span>
            <span className="text-t14_caption text-text-secondary">
              {formatDurationMinutes(dayTotals[formatDateKey(d)] ?? 0)}
            </span>
          </div>
        ))}
        {Array.from({ length: HOURS_COUNT }).map((_, i) => (
          <div
            key={i}
            className="col-start-1 flex items-center pr-2 text-right text-t14_caption text-text-tertiary"
            style={{ gridRow: i + 2 }}
          >
            {String(HOURS_START + i).padStart(2, '0')}:00
          </div>
        ))}
        {displayDates.map((_, colIndex) =>
          Array.from({ length: HOURS_COUNT }).map((_, rowIndex) => (
            <div
              key={`${colIndex}-${rowIndex}`}
              className="border-b border-l border-border-primary bg-background-primary"
              style={{ gridColumn: colIndex + 2, gridRow: rowIndex + 2 }}
            />
          ))
        )}
      </div>
      {currentTimeTop !== null && (
        <div
          className="absolute left-0 right-0 z-10 h-0.5 bg-text-brand"
          style={{
            top: `${HEADER_HEIGHT_PX + (currentTimeTop / 100) * GRID_BODY_HEIGHT_PX}px`,
          }}
          aria-hidden
        />
      )}
      {entries.map((entry) => {
        const dateKey = entry.date;
        const colIdx = displayDates.findIndex((d) => formatDateKey(d) === dateKey);
        if (colIdx < 0) return null;
        const { top, height } = getEntryPosition(entry.startTime, entry.endTime);
        const topPx = HEADER_HEIGHT_PX + (top / 100) * GRID_BODY_HEIGHT_PX;
        const heightPx = (height / 100) * GRID_BODY_HEIGHT_PX;
        return (
          <div
            key={entry.id}
            className="absolute left-0 z-[1] mx-1 overflow-hidden rounded border border-border-secondary bg-background-secondary px-2 py-1 shadow-elevation100"
            style={{
              top: `${topPx}px`,
              left: `calc(4rem + (100% - 4rem) * ${colIdx} / ${columns} + 4px)`,
              width: `calc((100% - 4rem) / ${columns} - 8px)`,
              height: `${heightPx}px`,
            }}
          >
            <p className="truncate text-t14_caption font-medium text-text-primary">
              {entry.title || 'Untitled'}
            </p>
            {(entry.projectName || entry.taskName) && (
              <p className="truncate text-t14_caption text-text-secondary">
                {[entry.projectName, entry.taskName].filter(Boolean).join(' · ')}
              </p>
            )}
          </div>
        );
      })}
      {isEmpty && (
        <p className="absolute inset-0 flex items-center justify-center text-t10_body_2 text-text-secondary">
          No entries for this period
        </p>
      )}
    </div>
  );
}
