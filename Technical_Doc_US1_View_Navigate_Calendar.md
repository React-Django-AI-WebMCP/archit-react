# Technical Document: US1 — View and Navigate Calendar (Day/Week)

**Source:** Approved user story US1 (ClickUp sub-task of Epic: Time Tracker — Calendar)  
**Requirement Doc:** Calendar_Requirement_UI_Doc.md  
**Design Reference:** [Figma: Time Tracker — Calendar (Calendar flow v.0.3)](https://www.figma.com/design/4Qf2rnpZ0qrOpR6vilPUQ3/02.1-Time-Tracker---Nexus?node-id=7369-75653&p=f&m=dev)

**Stack:** React (frontend), Django (backend), PostgreSQL (data).  
**Rules:** ZERO invention of logic, APIs, fields, or validations. Existing UI components only.

---

## 1. Scope Boundary

### In scope for this document (US1 only)

- **View mode:** User can view the calendar in **Day view** (one column, single day) or **Week view** (7 columns, Sun–Sat). Only one view active at a time.
- **View toggle:** Day/Week segmented control in the calendar toolbar; selecting "Day" or "Week" switches the view.
- **Navigation:** Previous/next period via left/right arrow buttons (day in Day view, week in Week view). Active date or date range always visible in the toolbar.
- **Today:** "Today" button in toolbar; on click, calendar navigates to the current date; current day is visually distinguished (exact treatment TBD — see NEEDS CLARIFICATION).
- **Display:** Page header shows module name "Time tracking", tab switcher (Logged | Calendar), and **week's log total** (e.g. "Week's log: 32:30 hrs"). Calendar grid shows **current time pointer** (horizontal line at current clock time). Day view shows **total hours for the selected day** in the toolbar. Week view shows **per-day hours** in each column header (e.g. "Sun, Mar 16 | 02:30 hrs").
- **Grid structure:** Time slots 09:00 through at least 22:00; Day view = 1 column for selected day; Week view = 7 columns (Sun–Sat). Time entries rendered in correct time slots (entry CRUD and layers are other user stories).

### Out of scope for this document

- Add Entry panel, action card, drag-to-create, edit, delete, duplicate (other user stories).
- Project Tasks panel collapse/expand and Customise Project List (US5).
- My Calendars layer toggles (US5).
- Entry card content, hover, overlap behaviour (US2, US3).
- Backend auth, permissions, or any API not required to support the above in-scope behaviour.

---

## 2. Frontend Blueprint

### 2.1 Page and layout

- **Route:** Calendar tab lives under the Time tracking module (exact route per app router; not specified in requirement doc).
- **Layout:** Page uses the existing global shell: left nav, top page header, then (for this tab) action card bar, calendar toolbar, calendar grid. Right side: Project Tasks panel (structure only for US1; interactions in US5). Per project rules: page in `pages/[PageName]/index.tsx`; layout from `components/layout/`.

### 2.2 UI elements (from requirement doc only)

| Element                    | Doc reference                                                                                                                     | Implementation note                                                                                                         |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Page header                | §2.1: "Time tracking", tabs "Logged" / "Calendar", "Week's log: HH:MM hrs"                                                        | Use existing header; week total is a dynamic value. No new fields invented.                                                 |
| Calendar toolbar           | §2.1, Screen 1: Today button, left arrow, right arrow, date/duration display, Day/Week toggle, vertical divider, Add Entry button | Toolbar row. "Date + duration display" in doc: e.g. "Mon, Mar 17 \| 00:00 hours" (Day view); Week view shows date range.    |
| Day/Week toggle            | §3.3: "segmented control"; "Day" / "Week"                                                                                         | Must be implemented with an **existing** segmented-control/toggle component from design system or shadcn. No new component. |
| Today button               | FR-02, FR-15                                                                                                                      | Button; label "Today".                                                                                                      |
| Left / Right arrow buttons | FR-02                                                                                                                             | Buttons; no behaviour beyond prev/next period.                                                                              |
| Calendar grid              | §2.1, §3.1, §3.2: time labels 09:00–22:00+, columns = 1 (Day) or 7 (Week), entry blocks at hour rows                              | Grid structure and time-axis only. Entry blocks are data-driven; rendering of entries is shared with other stories.         |
| Current time pointer       | FR-01, Screen 1: "horizontal line … at the current clock time"                                                                    | Single horizontal line across grid; position = current time. No new logic beyond time calculation.                          |
| Week view column headers   | Screen 2: "day abbreviation, date number, and hours logged for that day"                                                          | Per column: e.g. "Sun, Mar 16 \| 02:30 hrs". Hours value from data (see Backend / Data).                                    |

### 2.3 State (minimal for US1)

- **View mode:** `'day' | 'week'` (single source of truth for toggle).
- **Active date (Day view):** single date; used for grid column and toolbar date display.
- **Active week (Week view):** date range (e.g. start-of-week to end-of-week); used for 7 columns and toolbar range display.
- **Derived:** current time for the time pointer; no extra server round-trip.

Navigation (arrows, Today) only updates the above state and re-renders; no invented state.

### 2.4 Data consumption (no invention)

- **Week's log total:** One value (duration) for the current week. Doc does not define API; see Backend Blueprint and NEEDS CLARIFICATION.
- **Selected day total (Day view):** One duration value for the visible day. Doc does not define API.
- **Per-day hours (Week view):** One duration per day for the visible week (7 values). Doc does not define API.
- **Time entries for grid:** List of entries for the visible date range (to render blocks and compute totals if done client-side). Fields used in doc: title/description, duration, project/task, time range (start–end). No extra fields.

All of the above must be provided by backend/API contracts that are **defined and approved** elsewhere; this doc does not invent endpoints or payloads.

### 2.5 Existing components

- **Design system:** Project uses `src/theme/` (spacing, colors, typography, shadows) and Tailwind tokens only; no arbitrary values (see design-system-rules).
- **Structure:** `components/common/` and `components/common/ui/` (shadcn); `components/layout/`.
- **No Calendar-specific components were found in the repo.** Any calendar grid, toolbar, or time-pointer UI must be built from **existing** primitives (e.g. Button, layout, divs + design tokens) or explicitly added to the design system and listed in NEEDS CLARIFICATION until confirmed.

---

## 3. Backend Blueprint

### 3.1 Responsibilities (implied by doc only)

- Provide **week's log total** (duration) for the week containing the "current" or "visible" week (doc: "Week's log: 32:30 hrs" in header).
- Provide **selected day total** (duration) when in Day view (doc: "total hours logged for the selected day are shown in the toolbar area").
- Provide **per-day totals** for the visible week when in Week view (doc: "total hours logged for that day" in each column header).
- Provide **time entries** for the visible date range so the frontend can render entry blocks and, if applicable, compute totals (doc does not state whether totals are server- or client-computed).

No other backend behaviour is required for US1.

### 3.2 API surface (no invention)

- **No endpoint paths, HTTP methods, or query parameter names are defined in the requirement doc.** Any endpoint (e.g. "get time entries for range", "get week total") must be specified in a separate API contract.
- **No request/response field names** (e.g. `week_total`, `entries`, `start`, `end`) are specified in the doc. Only concepts appear: "week's log total", "hours logged for that day", time entries with description, duration, project, task, time range.

**STOP:** Backend blueprint is intentionally minimal. Exact endpoints, request/response shapes, and whether totals are computed server-side or client-side are **NEEDS CLARIFICATION**.

### 3.3 Django (conceptual only)

- If totals are server-side: one or more services or views that aggregate time entries (by day/week) for the authenticated user. No field or validation added beyond what the requirement doc implies (e.g. duration, date/time range).
- If totals are client-side: backend only needs to return time entries for the requested date range; frontend computes totals. Doc does not specify which.

---

## 4. Data Schema

### 4.1 Fields inferred from requirement doc (no invention)

Only concepts and labels that appear in the doc are listed. Actual column/field names and types must match the approved API/schema.

- **Time entry (for grid and totals):**
  - Description/title (free-form text).
  - Duration (displayed e.g. "02:00 hrs").
  - Project and/or task (name or reference).
  - Time range (start, end) — doc format HH:MM; date implied by context (day/week).
  - (Doc also mentions Feature, Billable, Date in Add Entry — out of scope for US1; no extra fields added here.)

- **Totals (for display only):**
  - Week total: one duration value for "current week" (or visible week).
  - Day total: one duration per day (for Day view toolbar and Week view column headers).

### 4.2 PostgreSQL (conceptual only)

- **No table or column names are specified in the requirement doc.** Any schema (e.g. `time_entries` with `start_time`, `end_time`, `user_id`, `project_id`, `task_id`, `description`) must come from an approved data model.
- **No indexes, constraints, or validations** are implied by US1; those belong in a separate schema spec.

**STOP:** Data schema is intentionally minimal. Exact table names, column names, types, and relationships are **NEEDS CLARIFICATION**.

---

## 5. NEEDS CLARIFICATION

### 5.1 Missing story / product input

- **Approved user story:** This document is written for **US1: View and navigate calendar (Day/Week)** only. If a different story was intended, the technical doc must be regenerated for that story.
- **Today column style:** Exact visual treatment for the "today" column header vs other dates (FR-15, doc §9). Affects frontend styling only; no logic invented.
- **Past dates:** Whether entries on past dates are editable or read-only (FR-16). Affects other stories; not used in US1 logic but may affect navigation behaviour if product restricts past edits.

### 5.2 Frontend

- **Existing components:** The repo contains **no React component source** for Calendar, Time Tracker, or calendar grid. The frontend blueprint assumes use of existing design-system tokens and shadcn/ui (or other existing primitives). **Confirm:** Which existing components (e.g. Button, SegmentedControl, Tabs) must be used for toolbar, toggle, and grid? If a new component (e.g. `CalendarGrid`) is required, product/design must confirm it is in scope and add to design system or component inventory.
- **Week start:** Doc states "Sunday through Saturday" for Week view. Confirm week start (Sunday vs Monday) and any locale rules.

### 5.3 Backend and API

- **API contract:** No endpoint or request/response shape is defined in the requirement doc. **Need:** Approved API spec for (1) time entries for a date range, (2) week total, (3) optional day-level totals (or derive from entries). Include path, method, query/body, and response fields.
- **Totals:** Are "week's log" and per-day totals computed **server-side** (dedicated endpoint(s)) or **client-side** from time entries? Affects backend surface and frontend data consumption.
- **Current week:** Definition of "current week" for the header "Week's log" (e.g. week containing today, or week containing the currently visible date range). Same for "visible week" when user navigates.

### 5.4 Data schema

- **Approved schema:** No table or column names are given in the doc. **Need:** Approved PostgreSQL schema (or equivalent) for time entries and any summary tables, including field names and types. This doc does not define them.

---

**Document status:** Ready for review. No logic, APIs, fields, or validations were invented; all scope is tied to the requirement doc and US1. Implement only after NEEDS CLARIFICATION items are resolved and existing UI components (or approved new ones) are confirmed.
