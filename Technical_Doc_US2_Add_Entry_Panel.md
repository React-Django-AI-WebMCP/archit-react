# Technical Document: US2 — Create Time Entry via Add Entry Panel

**Source:** Approved user story US2 (ClickUp sub-task of Epic: Time Tracker — Calendar)  
**Requirement Doc:** `Calendar_Requirement_UI_Doc.md` (FR‑03, Screen 3, Flow 1, Screen 12)  
**Design Reference:** [Figma: Time Tracker — Calendar (Calendar flow v.0.3)](https://www.figma.com/design/4Qf2rnpZ0qrOpR6vilPUQ3/02.1-Time-Tracker---Nexus?node-id=7369-75653&p=f&m=dev)

**Stack:** React (frontend), Django (backend), PostgreSQL (data).  
**Rules:** ZERO invention of logic, APIs, fields, or validations. Existing UI components only.

---

## 1. Scope Boundary

### In scope for this document (US2 only)

- **Add Entry panel (right drawer):**
  - Opens from:
    - Clicking the **"Add Entry"** button in the calendar toolbar, or
    - Clicking on an **empty time slot** in the calendar grid.
  - Contains the fields described in the requirement doc: Description, Project : Task, Feature, Billable, Time (start–end), Select Date.
  - Contains the actions: **Close (X)**, **Reset**, and **Add**.
- **Creation behaviour:**
  - On successful submission, a new **time entry** is created and **appears on the calendar grid** at the specified date and time range.
  - When opened from an empty slot, the panel is **pre‑filled with that slot’s time** (and implicitly date from the active calendar view).
- **Validation behaviour for required Project : Task field** (FR‑14 / Screen 12):
  - If the user attempts to submit without selecting a task:
    - Project : Task shows an **inline error indicator** (warning icon).
    - A tooltip appears: **"Select a task to add an entry."**
    - All other fields remain editable.
- **Form lifecycle:**
  - Close (X) dismisses the panel without saving.
  - Reset clears all form fields.
  - Add validates and, on success, persists the entry and closes the panel.

### Out of scope for this document

- **Editing** existing entries (US for Edit / FR‑07).
- **Deleting** entries and delete confirmation dialog (FR‑08).
- **Duplicating** entries (FR‑09).
- **Drag‑to‑create** entries from Project Tasks (FR‑05).
- **Action card quick entry** (FR‑04, Screen 11).
- **Entry hover / selected / overlap behaviour** (US2/US3 for display states).
- **My Calendars** toggles and Project Tasks panel interactions beyond supplying Project : Task options.
- Any **success feedback mechanism** beyond “entry appears on the calendar grid” (toast/banner specifics are NEEDS CLARIFICATION).

---

## 2. Frontend Blueprint

### 2.1 Entry points and routing

- **Context:** The Add Entry panel is part of the **Calendar tab** within the Time Tracking module.
- **Triggers (from calendar UI):**
  - Toolbar **"Add Entry"** button (always visible when calendar is mounted).
  - **Empty time slot** click in the Day/Week grid (slot location defines initial time and date).
- **State location:**
  - Panel open/closed state and draft form values live in **frontend state**, scoped to the Calendar page (React state or dedicated calendar/Add Entry slice).
  - Navigation between days/weeks (US1) does **not** automatically close the panel unless explicitly defined by UX (not specified in the doc, so panel remains open by default).

### 2.2 Panel and field layout (from Screen 3)

Per Screen 3 and FR‑03, the Add Entry panel includes:

| Element          | Doc reference                                        | Behaviour / notes (no invention)                                                                   |
| ---------------- | ---------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Panel header     | Screen 3: title **"Add Entry"**, Close (X) button    | Close dismisses panel without saving.                                                              |
| Description      | Text input, optional                                 | Free‑form description.                                                                             |
| Project : Task   | Two‑level dropdown (project then task), **required** | Must show inline warning icon + tooltip on submit without a task: “Select a task to add an entry.” |
| Feature          | Dropdown, optional                                   | Optional classification.                                                                           |
| Billable         | Toggle / icon button with `$` symbol                 | Green when active. Default state is **NEEDS CLARIFICATION**; do not assume on/off in logic text.   |
| Time (start–end) | Two HH:MM inputs                                     | Start and end times within the day.                                                                |
| Select Date      | Date picker, optional                                | Defaults to **Today** when panel opens (per Screen 3).                                             |
| Reset button     | Secondary/ghost button                               | Clears all fields.                                                                                 |
| Add button       | Primary button                                       | Validates and submits; on success, entry appears on the calendar grid at selected slot.            |

UI composition must use **existing components** from the design system/shadcn where available (e.g. Input, Select, Switch/Toggle, Button).

### 2.3 Form state and interactions (conceptual)

- **Form model (conceptual fields):**
  - description (string, optional).
  - projectId and taskId (or equivalent references, required as a pair).
  - featureId (optional).
  - billable (boolean, default TBD).
  - startTime, endTime (HH:MM, same date).
  - date (calendar date; defaults to today or the clicked slot date).
- **When opened from toolbar button:**
  - Date defaults to **today**.
  - Time fields may be empty or defaulted to a sensible range (doc doesn’t specify; keep them optional and allow user to set).
- **When opened from empty time slot:**
  - Date is set to the **date of that column**.
  - Time start/end are prefilled based on the slot (e.g. start = slot time, end = +1h). Exact increment is not specified; this doc only states that time is “pre‑filled with the clicked time”.
- **Reset:**
  - Clears all fields back to their default initial values for this panel instance (including removing any validation errors).
- **Close (X):**
  - Discards unsaved changes and closes the panel immediately.
- **Submit (Add):**
  - Runs **minimal validation** required by doc:
    - Project : Task must have a **task** selected.
  - On validation success:
    - Sends a **create time entry** request to the backend (API details in Backend Blueprint).
    - On success, closes the panel and ensures the new entry is visible on the calendar grid.
  - On validation failure:
    - Shows inline error UI on Project : Task and the tooltip message **exactly** as specified.

### 2.4 Error and loading handling (frontend only)

- **Form submission loading:**
  - When a create request is in progress, the Add button may show a loading state (spinner/disabled), but this is **not** mandated by the doc; leaving precise UX to design system conventions.
- **API errors:**
  - If the backend returns an error (network/validation/server), the panel remains open and shows a generic error via the existing error handling utilities (e.g. toast), without inventing additional inline error fields beyond the required Project : Task case.
- **Calendar sync:**
  - After a successful creation, the calendar data for the relevant date range must be refreshed:
    - Either via RTK Query cache invalidation (e.g. invalidating a calendar tag) or direct update of local state, depending on the agreed API integration pattern.

---

## 3. Backend Blueprint

### 3.1 Responsibilities (implied by FR‑03 and Screen 3)

Backend must:

- Accept **Create Time Entry** requests containing at least:
  - Description.
  - Project / Task reference.
  - Feature (optional).
  - Billable flag.
  - Time range (start, end).
  - Date.
- Validate that:
  - Provided Project : Task reference is valid and required.
  - Time range is well‑formed (start <= end, within supported day range).
- Persist the new time entry in the data store.
- Return a representation of the created entry (with enough information for the calendar to refresh or show the entry).

### 3.2 API surface (no invention)

- The requirement doc does **not** define:
  - Endpoint path (e.g. `/api/time-entries/` vs `/calendar/entries`).
  - HTTP method (implied `POST`, but not explicitly stated).
  - Request body/fields names (only conceptual labels from the UI).
  - Response fields or status codes.

Therefore:

- **This document does not define concrete API paths, methods, or payloads.**
- A separate **API contract** must specify:
  - Exact endpoint URL.
  - HTTP method.
  - JSON schema for request and response.
  - Error formats (including field‑level validation messages).

### 3.3 Django (conceptual only)

- A Django view (e.g. DRF `APIView` or `ViewSet.create`) that:
  - Authenticates the current user.
  - Validates input against the approved schema.
  - Creates a new time entry record in the database.
  - Returns a serialized representation.
- Additional concerns (authz, rate limiting, etc.) are out of scope for US2 and belong to platform‑level guidelines.

---

## 4. Data Schema

### 4.1 Fields inferred from requirement doc (no invention)

From FR‑03, Screen 3, and related sections:

- **Time entry (Add Entry context):**
  - Description (optional text).
  - Project : Task (required, two‑level selection).
  - Feature (optional selection).
  - Billable (boolean).
  - Time (start, end) in HH:MM format.
  - Select Date (defaults to Today when panel is opened from toolbar).

### 4.2 PostgreSQL (conceptual only)

- The requirement doc does not define:
  - Table names.
  - Column names or types.
  - Foreign key relationships.
  - Indexing or constraints.

Any schema (e.g. `time_entries` with foreign keys to `projects`, `tasks`, `features`, etc.) must be defined in a separate data model spec.

---

## 5. NEEDS CLARIFICATION

### 5.1 Product / UX

- **Billable default:** Should Billable toggle default to **on** or **off** when opening the Add Entry panel? (FR‑03 notes this as open.)
- **Time defaults from toolbar:** When opening Add Entry from the toolbar, should start/end times default to a specific range (e.g. current time to +1h) or be left empty?
- **Time defaults from slot:** When opening from a time slot, what is the exact default end time (duration) relative to the clicked slot?
- **Success feedback:** In addition to placing the entry on the grid, should there be a toast, banner, or inline confirmation for successful creation (similar to Edit success banner)?
- **Panel behaviour on navigation:** If the user changes the calendar date/week while the Add Entry panel is open, should the panel:
  - Remain open with the original date, or
  - Update its date to match the new active date, or
  - Close automatically?

### 5.2 Backend / API

- **Create endpoint contract:** Exact URL, method, request/response schema for creating entries.
- **Validation errors:** How are field‑level errors (e.g. invalid Project : Task, invalid time range) returned? Are they mapped to specific fields for UI display?
- **Timezone handling:** Are times and dates stored and interpreted in a specific timezone or as UTC with user‑level conversion?

### 5.3 Data schema

- **Approved data model:** Concrete table and column definitions for time entries and their relations to projects, tasks, features, and users.

---

**Document status:** Ready for review. No logic, APIs, fields, or validations were invented; all scope is tied directly to FR‑03 and related sections in the requirement doc and Figma. Implementation must not go beyond the behaviours described here without an updated Technical Document.
