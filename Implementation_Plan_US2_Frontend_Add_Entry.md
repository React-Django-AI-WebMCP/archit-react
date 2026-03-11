# Frontend Implementation Plan: US2 — Add Entry Panel

**Source:** `Technical_Doc_US2_Add_Entry_Panel.md`  
**Subtask:** \[FE] Frontend Assembly — US2 Create Time Entry via Add Entry Panel  
**Rules reference:** `.cursor/react-rules/` (design-system, project-architecture, front-end-cursor-rules, api-integration-rules, development-rules, code-formatting-rules)

This document is **planning only** — no code. It defines how to implement the Add Entry panel frontend in line with the design system, existing component reuse, and explicit state and validation handling.

---

## 1. Design system adherence

### 1.1 Tokens and components

- **Spacing / layout:** Use Tailwind spacing tokens only (`p-2`, `p-4`, `gap-2`, `gap-4`, etc.). No arbitrary values.
- **Colors:** Use semantic colors from Tailwind config: `text-text-primary`, `text-text-secondary`, `text-text-alerts-error`, `bg-background-primary`, `bg-background-secondary`, `border-border-primary`, `border-border-secondary`, etc.
- **Typography:** Use typography tokens: `text-t1_heading1`, `text-t10_body_2`, `text-t14_caption`, `text-t16_label`, etc.
- **Radius and shadow:** `rounded-md`, `rounded-lg`, `shadow-elevation100`–`shadow-elevation300`.
- **Conditional classes:** Always use `cn()` from `@/lib/utils` for class composition.

### 1.2 Accessibility

- Panel is a **right-side drawer**:
  - Uses semantic elements: `aside` or `section` with `aria-label="Add entry"`.
  - Trap focus while open and return focus to trigger on close (follow any existing drawer/modal patterns).
  - Close button labeled via `aria-label="Close add entry panel"`.
- All form controls:
  - Have associated labels (visible or via `aria-label` / `aria-labelledby`).
  - Error messages and tooltips are associated with the field (e.g. `aria-describedby`).

---

## 2. Component and file structure

- **Page context:** `CalendarPage` already exists.
- **New UI pieces (page‑local):**
  - `AddEntryPanel` component colocated with `CalendarPage` (e.g. in `src/pages/Calendar/index.tsx` or `src/pages/Calendar/AddEntryPanel.tsx`) to avoid polluting shared components until design system clarifies reusability.
- **State helpers (if needed):**
  - `useAddEntryPanelState` (optional hook in `src/hooks/useAddEntryPanelState.ts`) to encapsulate:
    - Whether the panel is open.
    - Active trigger context (toolbar vs slot click, plus initial date/time).
    - Draft form state and validation results.
- **API integration:**
  - Add a `createTimeEntry` mutation to a calendar/time‑entries API slice in `src/store/api/` (extending `baseApi`), once the API contract is defined.

---

## 3. Behaviour and state model

### 3.1 High-level state

- **Panel visibility:**
  - `isAddEntryOpen: boolean`
  - `openReason: 'toolbar' | 'slot'`
- **Context for defaults:**
  - `initialDate: Date` and `initialTimeRange?: { start: string; end: string }`
    - For toolbar trigger: `initialDate = today`, `initialTimeRange` undefined.
    - For slot trigger: `initialDate = slot date`, `initialTimeRange` derived from slot (duration TBD; keep plan generic).
- **Form draft state (shape mirrors Technical Doc concepts):**
  - `description: string`
  - `projectId: string | null`
  - `taskId: string | null`
  - `featureId: string | null`
  - `billable: boolean`
  - `startTime: string` (HH:MM)
  - `endTime: string` (HH:MM)
  - `date: string` (YYYY‑MM‑DD)
- **Validation/error state:**
  - `errors: { projectTask?: 'missing-task' }` (only field explicitly required by doc).

### 3.2 Trigger flows

- **Toolbar "Add Entry" click:**
  - Sets `isAddEntryOpen = true`, `openReason = 'toolbar'`.
  - `initialDate = today` (using same date utilities as calendar).
  - Form values:
    - `date` = today as key (YYYY‑MM‑DD).
    - Other fields empty/default as per API rules (billable default pending clarification).
- **Empty slot click:**
  - Receives column date and time label from the calendar grid.
  - Sets `isAddEntryOpen = true`, `openReason = 'slot'`.
  - `initialDate` from column; `initialTimeRange` from row.
  - Form values pre‑filled:
    - `date` = slot date.
    - `startTime`/`endTime` from slot (end offset defined by product—TBD; for now only plan, not implementation).

### 3.3 Validation behaviour (per doc)

- On **submit (Add)**:
  - If `taskId` is null (Project : Task not selected fully):
    - Set `errors.projectTask = 'missing-task'`.
    - Render:
      - Warning icon on the Project : Task field.
      - Tooltip text **"Select a task to add an entry."**
    - Keep panel open and all fields editable.
  - Other fields:
    - No extra required validations invented in this plan; follow backend contract once defined (e.g. time range sanity checks).

---

## 4. UI structure and interaction details

### 4.1 Panel shell

- **Container:**
  - Right‑aligned fixed container over the calendar area (similar to other drawers/modals in the app).
  - Background `bg-background-primary`, border `border-border-primary`, shadow `shadow-elevation300`.
- **Header row:**
  - Title text “Add Entry” using `text-t1_heading1` or appropriate token.
  - Close (X) button using Button/icon from design system.
- **Body:**
  - Vertical stack with form controls and spacing tokens.

### 4.2 Form controls mapping

- **Description:**
  - Multi‑line text area or single input per design system.
  - Optional; no special validation.
- **Project : Task:**
  - Composite control from existing components (e.g. Select for project, nested Select/list for task).
  - For this plan:
    - UI must allow choosing a project then a task.
    - The error icon + tooltip appear around this combined field.
- **Feature:**
  - Single Select/dropdown; optional.
- **Billable:**
  - Toggle or icon button styled per design tokens.
  - Shows an “active” state (green) when on; default state pending product decision.
- **Time (start–end):**
  - Two text/time inputs side by side, labelled clearly.
- **Date:**
  - Single date picker input; default as defined in 3.2.

### 4.3 Buttons and actions

- **Reset:**
  - Secondary button at bottom left.
  - On click: reset form to initial state for the current open instance (respecting open reason and initial date/time).
- **Add:**
  - Primary button at bottom right.
  - On click:
    - Runs validation (Project : Task).
    - If valid:
      - Calls create mutation (when backend contract exists).
      - While pending, may disable itself or show loader according to design system.
      - On success:
        - Closes panel.
        - Triggers calendar data refetch/invalidates tags (e.g. `invalidatesTags: ['Calendar']` in RTK Query).
      - On failure:
        - Stays open.
        - Uses `handleApiError` + `useToast` to surface a top‑level error, not additional invented field errors.

---

## 5. API integration (future‑proof plan)

> Note: concrete endpoints, payloads, and tags must follow the approved API contract. This plan only sketches where integration fits.

- **Mutation endpoint:**
  - Add `createTimeEntry` to a calendar/time‑entries API slice (e.g. `calendarApi` or `timeEntriesApi`).
  - Input shape mirrors form model; output includes the created entry for the grid.
- **Cache invalidation:**
  - Creation should invalidate the calendar query for the relevant date range (`['Calendar']` tag or more specific tags).
- **Error handling:**
  - Use existing `handleApiError` and `useToast` utilities.
  - Do not log directly; use `logger` service if needed.

---

## 6. File/folder placement

- **Panel UI:**
  - Implement `AddEntryPanel` in `src/pages/Calendar/` (either inline in `index.tsx` or a small sibling file).
- **Optional hook:**
  - `src/hooks/useAddEntryPanelState.ts` if the logic becomes non‑trivial; otherwise keep state in `CalendarPage`.
- **API:**
  - Extend `src/store/api/calendarApi.ts` or introduce a dedicated `timeEntriesApi` under `src/store/api/`, depending on backend contract.

---

## 7. Checklist before implementation

- [ ] Confirm which existing components (Input, Select, Toggle, Drawer/Panel) to use for each field.
- [ ] Confirm Billable default state with product.
- [ ] Confirm time default behaviour when opening from toolbar vs empty slot.
- [ ] Obtain API contract for create time entry (endpoint, payload, response, errors).
- [ ] Ensure calendar queries are invalidated/refetched after successful creation.
- [ ] Keep all styling within design tokens; no arbitrary Tailwind values.

---

**Document status:** Planning only. Implementation should follow this plan and the US2 Technical Document and must not extend beyond the Add Entry panel behaviour defined there.
