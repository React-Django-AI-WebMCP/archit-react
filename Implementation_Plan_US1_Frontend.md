# Frontend Implementation Plan: US1 — View & Navigate Calendar

**Source:** Technical_Doc_US1_View_Navigate_Calendar.md  
**Subtask:** [FE] Frontend Assembly — US1 View & Navigate Calendar  
**Rules reference:** `.cursor/react-rules/` (design-system, project-architecture, front-end-cursor-rules, api-integration-rules, development-rules, code-formatting-rules)

This document is **planning only** — no code. It defines how to implement the frontend in line with design system adherence, existing component reuse, and explicit state handling.

---

## 1. Design system adherence

### 1.1 Token usage (no arbitrary values)

- **Spacing / layout:** Use only Tailwind spacing classes that map to project tokens (e.g. `p-1`, `p-2`, `gap-2`, `gap-4`, `m-2`, `space-x-2`). No `p-[3px]`, `w-[8rem]`, or similar.
- **Colors:** Use semantic classes from Tailwind config only: `text-text-primary`, `text-text-secondary`, `bg-background-primary`, `bg-background-secondary`, `border-border-primary`, `text-text-brand`, `text-text-alerts-error`, etc. No hex or arbitrary colors in `className`.
- **Typography:** Use typography tokens only: `text-t1_heading1`, `text-t10_body_2`, `text-t14_caption`, `text-t16_label`, etc. No `text-[0.875rem]` or arbitrary font sizes.
- **Border radius:** Use token classes: `rounded-sm`, `rounded-md`, `rounded-lg`, etc. No `rounded-[4px]`.
- **Shadows:** Use `shadow-elevation100` … `shadow-elevation500` only. No custom shadow values.
- **Conditional classes:** Use `cn()` from `@/lib/utils` for all conditional or composed class names. No template literals for classes.

**Verification:** Before implementation, confirm `src/theme/` (spacing, colors, typography, globalToken) and `tailwind.config.ts` exist and export the above. If a token is missing, add it to the theme first, then use the Tailwind class.

### 1.2 Responsive and layout

- Use Tailwind responsive prefixes (`sm:`, `md:`, `lg:`) where the requirement doc implies different behaviour by viewport. For US1, the calendar grid is the main responsive concern (e.g. toolbar wrapping, panel width).
- Use flexbox/grid with token-based gap and padding only.

### 1.3 Accessibility (design-system-aligned)

- Use semantic HTML (`nav`, `main`, `section`, `button`, `header`).
- All interactive elements: `aria-label` or visible text, `tabIndex` where needed for keyboard flow.
- Day/Week toggle and Today/arrows: keyboard operable (Enter/Space), focus visible via `focus-visible:ring-focusRing-primary` or existing focus token.
- Calendar grid: ensure focus order and aria attributes support “current date” and “current time pointer” for assistive tech (per a11y rules in front-end-cursor-rules and development-rules).

---

## 2. Existing component reuse

### 2.1 Inventory assumption (no new components)

Do **not** introduce new shared components unless the Technical Document’s NEEDS CLARIFICATION is resolved. Use only:

- **From `@/components/common/ui/` (shadcn):** Button, any existing Tabs or SegmentedControl-like component for Day/Week toggle. If no segmented control exists, use two Buttons or Tabs with design-system styling only.
- **From `@/components/layout/`:** MainLayout (or equivalent) for global shell — left nav, page header, main content area.
- **From `@/components/common/`:** Any existing header, page-title, or stat-display component that can show “Time tracking”, tab switcher, and “Week’s log: HH:MM hrs”. If none, use plain semantic HTML + design tokens.
- **From `@/lib/utils`:** `cn()` for class merging.

### 2.2 Page-level structure (reuse layout only)

- **Route:** One Calendar page under Time tracking (e.g. `pages/Calendar/` or `pages/TimeTracking/Calendar/` per `constants/routes.ts`). Single `index.tsx`; no subtasks per component or per page.
- **Layout:** Page is wrapped by the existing app layout (providers, router). Inside, use MainLayout (or existing shell): left nav, top page header, then content area. Content area = calendar toolbar + calendar grid; right side = Project Tasks panel (structure only, no collapse/expand or customise logic for US1).
- **Placement:** Page in `pages/[PageName]/index.tsx`; calendar-specific UI can live in the same folder as sub-components or in `components/common/` only if they are clearly reusable and already exist. Per Technical Document: “no new components” — so calendar grid and toolbar are implemented inline or with existing primitives (divs, Button, etc.) plus tokens.

### 2.3 Explicit reuse list (to confirm before coding)

- [ ] **Button** — Today, left/right arrows, Add Entry (and Day/Week if no segmented control). Variant/size per design system.
- [ ] **Tabs or SegmentedControl** — Day/Week toggle; if missing, fallback to two Buttons with selected state styling via tokens.
- [ ] **Layout** — MainLayout (or equivalent) providing shell structure.
- [ ] **ErrorBoundary** — Wrap the Calendar page or route per api-integration-rules.
- [ ] **useToast** — For error notifications when API or loading fails (see state handling).

No new common components (e.g. `CalendarGrid`, `CalendarToolbar`) unless product/design explicitly adds them to the design system and Technical Document is updated.

---

## 3. Explicit state handling (loading, empty, error, populated)

### 3.1 State model (per Technical Document §2.3 + rules)

- **View mode:** `'day' | 'week'` — single source of truth for toggle.
- **Active date (Day view):** one date object; drives grid column and toolbar date/duration display.
- **Active week (Week view):** start and end of week (e.g. Sun–Sat); drives 7 columns and toolbar range.
- **Derived (no extra fetch):** current time for the time-pointer line (from `Date` or a small util).
- **Server state:** Week total, selected-day total, per-day totals, time entries for visible range — all from RTK Query (or approved API layer). Do not invent endpoints; use whatever is defined in the API contract.

### 3.2 Loading state

- **When:** Any RTK Query used for calendar data is in `isLoading` or `isFetching` (e.g. first load or refetch on date-range change).
- **UI:** Show a single loading experience for the **calendar content** (toolbar + grid), not per component. Options (choose one and stick to it):
  - **Option A:** Skeleton for the calendar area (time column + grid columns) using design-system spacing/sizing only (e.g. `animate-pulse` with `bg-background-secondary` or existing skeleton token if present).
  - **Option B:** Centered loading indicator (spinner) from existing UI, with `aria-live="polite"` and `aria-busy="true"` on the calendar region.
- **Header:** Week’s log total can show a placeholder (e.g. “—:— hrs”) or skeleton during loading; do not hide the whole header.
- **Rules:** Use RTK Query’s `isLoading` / `isFetching`; no ad-hoc loading flags unless required for a single user action (e.g. “navigating” overlay). Per api-integration-rules: “Handle loading states” and use existing patterns.

### 3.3 Empty state

- **When:** API has returned successfully but there are **no time entries** in the visible date range (and optionally no totals, if API returns zeros).
- **UI:** Calendar grid still shows: time axis (09:00–22:00+), column(s) for the day/week, current-time pointer. No entry blocks. Optionally show a short message in the grid area (e.g. “No entries for this period”) using `text-text-secondary` and typography tokens, so the state is clearly “empty” rather than “loading” or “error”.
- **Toolbar:** Date/duration display shows “00:00 hours” (or equivalent) when total is zero; no special empty UX needed for toolbar beyond correct values.
- **Rules:** Differentiate empty from loading: empty only after a successful response with no (or zero) data.

### 3.4 Error state

- **When:** RTK Query returns `error` (network, 4xx/5xx, or serialization/contract error).
- **Handling:** Use `handleApiError(error)` from `@/utils/errorHandler` to get a user-facing message. Use `useToast()` from `@/hooks` to show `toast.error(message)` per api-integration-rules. Do not use `console.log`/`console.error`; use logger service if logging.
- **UI:** In the calendar content area, show an error state view:
  - Short error message (from `handleApiError`) using `text-text-alerts-error` or equivalent.
  - Optional “Retry” button (existing Button) that triggers refetch (e.g. RTK Query’s `refetch()`). Button must have `aria-label` and keyboard support.
- **Layout:** Preserve the shell (header with “Time tracking”, tabs, week total placeholder or “—:—”). Only the main calendar region (toolbar + grid) is replaced by the error message + retry. Use early return in the page component: if `error` then render error UI; else if `isLoading` then render loading UI; else if empty then render grid with empty message; else render populated calendar.
- **ErrorBoundary:** Wrap the Calendar route (or page) with ErrorBoundary so component runtime errors are caught and displayed with a generic message + recovery action per api-integration-rules.

### 3.5 Populated state

- **When:** Data has loaded successfully and there is at least one time entry or non-zero total to show (or the user has navigated to a range that has data).
- **UI:**
  - **Header:** “Time tracking”, Logged | Calendar tabs (Calendar active), “Week’s log: HH:MM hrs” from API, avatars.
  - **Toolbar:** Today, left/right arrows, date/duration display (e.g. “Mon, Mar 17 | HH:MM hours” in Day view; range + optional summary in Week view), Day/Week toggle, divider, Add Entry button.
  - **Grid:** Time labels 09:00–22:00+; one column (Day) or seven columns (Week); column headers in Week view with day abbreviation, date, and hours per day; entry blocks in correct time slots; current-time pointer line.
- **State flow:** Navigation (Today, prev/next) updates active date or active week in local state; RTK Query is re-invoked with the new range (or refetched). Populated view re-renders with new data; loading can show again briefly if `isFetching` is true (optional: show stale data with a subtle loading indicator to avoid full skeleton on every navigation).

### 3.6 State flow summary

| State     | Condition                                                | UI behaviour                                                                 |
| --------- | -------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Loading   | `isLoading` or `isFetching`                              | Skeleton or spinner on calendar area; header visible; week total placeholder |
| Error     | `error` from RTK Query                                   | Error message + Retry in calendar area; toast.error; header visible          |
| Empty     | `!error && !isLoading &&` no entries (or zero totals)    | Grid with time axis + columns + time pointer; optional “No entries” message  |
| Populated | `!error && !isLoading &&` has entries or non-zero totals | Full calendar UI (toolbar + grid + entries + time pointer)                   |

Use **early returns** in the page component (or a wrapper) to render one of these four UIs so that loading, empty, error, and populated are explicit and mutually exclusive where possible.

---

## 4. Data and API integration (plan only)

- **RTK Query:** All calendar data (time entries, week total, day totals) via endpoints that extend `baseApi`. Endpoint paths and response shapes come from the approved API contract only.
- **Hooks:** Use generated hooks (e.g. `useGetTimeEntriesForRangeQuery`, or whatever the contract defines). Pass `activeDate` / `activeWeekStart` and `activeWeekEnd` (or equivalent) as query params.
- **Cache:** Use `providesTags` and `invalidatesTags` per api-integration-rules so that future mutations (other user stories) can invalidate calendar data when entries change.
- **Types:** Define or import types from `@/services/api/types` or `@/types` for API responses; no ad-hoc inline types for API payloads.

---

## 5. File and folder placement (per project-architecture-rules)

- **Page:** `src/pages/Calendar/index.tsx` (or `src/pages/TimeTracking/Calendar/index.tsx` if routes are nested). Named export, e.g. `export const CalendarPage`.
- **Route:** Register in `src/app/router.tsx` with lazy loading. Route constant in `src/constants/routes.ts`.
- **Hooks:** If a custom hook is needed for calendar view/navigation state (e.g. `useCalendarViewState`), place in `src/hooks/useCalendarViewState.ts` and export from `src/hooks/index.ts`.
- **Utils:** Date/week helpers (e.g. startOfWeek, endOfWeek, format for toolbar) in `src/utils/` (e.g. `dateUtils.ts` or `weekUtils.ts`) — application-specific. Pure date math can go in `src/lib/` if framework-agnostic.
- **API:** RTK Query slice or endpoints in `src/store/api/` extending `baseApi`. Endpoints and tags as per api contract.
- **No new components** in `components/common/` for US1 unless explicitly approved; calendar UI built from existing primitives and tokens in the page or inline.

---

## 6. Naming and code-style reminders (no code here)

- **Event handlers:** `handleTodayClick`, `handlePrevClick`, `handleNextClick`, `handleViewChange` (Day/Week).
- **Imports:** Path aliases `@/` only; order: React → third-party → internal → types → styles.
- **Exports:** Named exports for page and any hook.
- **Accessibility:** `aria-label`, `aria-current="date"` for today column when applicable, keyboard support for toolbar and grid navigation.

---

## 7. Checklist before implementation

- [ ] Confirm design tokens (theme + tailwind.config) exist for all spacing, color, typography, shadow, and focus used in this plan.
- [ ] Confirm existing components: Button, layout, optional Tabs/SegmentedControl, ErrorBoundary, useToast, handleApiError.
- [ ] Confirm API contract: endpoint(s), request params (date range), response shape (entries, week total, day totals).
- [ ] Implement the four states (loading, empty, error, populated) with distinct UI and early returns.
- [ ] Use only `cn()` and design-system tokens; no arbitrary Tailwind values.
- [ ] Run `pnpm lint`, `pnpm type-check`, `pnpm format` (or equivalent) before considering the subtask complete.

---

**Document status:** Planning only. Implementation must follow the Technical Document and this plan; no scope added beyond US1 and [FE] subtask.
