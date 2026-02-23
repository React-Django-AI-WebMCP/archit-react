# Combined Requirement & UI Documentation

**Figma URL:** https://www.figma.com/design/4Qf2rnpZ0qrOpR6vilPUQ3/02.1-Time-Tracker---Nexus?node-id=7369-75653&p=f&m=dev
**Module:** Time Tracker > Calendar
**Design Version:** Calendar flow | v.0.3
**Design Date:** 13th June 2025
**Status:** Ready to Review
**Design Reviewers:** Hardik, Kruta, Shreyasi
**Document Type:** Combined Functional Requirements + UI Documentation

---

## 1. Overview

The Calendar module is a view within the Time Tracker product (Nexus). It allows users to see, add, edit, duplicate, and delete time entries directly on a calendar grid. The calendar can be displayed in **Day view** or **Week view**. A Project Tasks panel on the right side lets users browse tasks organised by project. Time entries from external calendars (mentioned entries, integrated calendar entries, and logged entries) are visible on the same grid and can be individually shown or hidden.

---

## 2. Page Structure

### 2.1 Global Shell

| Zone                 | Description                                                                                                                                                                                  |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Left navigation bar  | Vertical icon-based sidebar for app-level navigation. Always visible. Contains icons for navigation sections, notifications, settings, and user avatar.                                      |
| Top page header      | Shows the module name "Time tracking", a tab switcher ("Logged" / "Calendar"), and the running weekly log total (e.g., "Week's log: 32:30 hrs"). Also shows user avatar(s) in the top right. |
| Action card bar      | A horizontal quick-entry strip directly below the page header. Allows the user to create a time entry without opening the full Add Entry panel.                                              |
| Calendar toolbar     | Located below the action card bar. Contains: Today button, left/right navigation arrows, current date/duration display, Day/Week view toggle, and an "Add Entry" button.                     |
| Calendar grid        | The main content area. Rows represent hourly time slots (09:00–22:00+). Columns represent days (1 column in Day view, 7 columns in Week view).                                               |
| Project Tasks panel  | A right-side panel listing projects and their associated tasks. Projects are collapsible. Has a filter/customise icon in the header.                                                         |
| My Calendars section | Located at the bottom of the Project Tasks panel. Shows three calendar layers with individual toggles: Mentioned Entries, Integrated Calendar Entries, Logged Entries.                       |
| Current time pointer | A horizontal line spanning the calendar grid that marks the current time.                                                                                                                    |

---

## 3. Views

### 3.1 Day View

- Displays a single selected day as one full-width column.
- Time slots are visible from 09:00 through at least 22:00.
- The total hours logged for the selected day are shown in the toolbar area.

### 3.2 Week View

- Displays 7 columns, one per day of the week (Sunday through Saturday).
- Each column header shows the day abbreviation, the date, and the total hours logged for that day.
- Time entries are visible across all 7 columns simultaneously.
- Time slot rows are the same as in Day view.

### 3.3 View Toggle

- A Day / Week toggle (segmented control) is present in the calendar toolbar.
- Selecting "Day" switches to Day view; selecting "Week" switches to Week view.
- Only one view can be active at a time.

---

## 4. Calendar Entries (Time Entry Cards)

### 4.1 Entry Display States

| State                | Description                                                                                                                                                           |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Default              | Entry appears as a colored block on the grid. Shows the entry title and duration (e.g., "02:00 hrs").                                                                 |
| Hover                | Hovering over an entry reveals additional detail: project name, task name, and time range. An overflow menu icon (three dots or similar) becomes visible on the card. |
| Selected / Clicked   | Clicking the entry shows the full details in an expanded inline state. The card is visually highlighted with a distinct border or background change.                  |
| Overlap (2 entries)  | When two entries share the same time slot, they are shown side-by-side within the column.                                                                             |
| Overlap (3+ entries) | NEEDS CLARIFICATION: What is the exact visual treatment for 3 or more overlapping entries in the same time slot?                                                      |

### 4.2 Entry Card Colors

- Different entry types are visually differentiated by color (e.g., blue for regular logged entries, yellow/orange for mentioned or synced entries, teal/cyan for specific projects).
- NEEDS CLARIFICATION: Is entry color driven by project assignment, entry type (logged / mentioned / integrated), billable status, or another attribute?

### 4.3 Entry Card Content

Each entry card displays at minimum:

- Entry title / description
- Duration (e.g., "02:00 hrs")
- Project and/or Task name (visible on hover or when the card is large enough to show it)

---

## 5. Functional Requirements

### FR-01: View Calendar in Day or Week View

- The system must allow the user to view their time entries in either Day view or Week view.
- The user must be able to switch between the two views using the Day / Week toggle in the toolbar.
- The system must display the total logged hours for the current week in the page header.
- The system must display the current time as a visual pointer line across the calendar grid.

---

### FR-02: Navigate Between Dates

- The user must be able to navigate to the previous or next period (day in Day view, week in Week view) using left and right arrow buttons in the toolbar.
- The user must be able to jump directly to the current date by clicking a "Today" button in the toolbar.
- The system must always display the currently active date or date range in the toolbar.

---

### FR-03: Create a Time Entry (via Add Entry Panel)

The user must be able to open the Add Entry panel by:

- Clicking the "Add Entry" button in the calendar toolbar, OR
- Clicking directly on any empty time slot in the calendar grid.

**Add Entry Panel fields:**

| Field          | Type                                    | Required | Notes                                                                                                            |
| -------------- | --------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------- |
| Description    | Text input (free-form)                  | No       | User types a free-form description of the entry.                                                                 |
| Project : Task | Dropdown (two-level: project then task) | Yes      | Must show an inline error/tooltip if the user submits without selecting a task: "Select a task to add an entry." |
| Feature        | Dropdown                                | No       | Optional secondary classification.                                                                               |
| Billable       | Toggle / icon button ($ symbol)         | No       | Green when active. NEEDS CLARIFICATION: what is the default state — on or off?                                   |
| Time           | Two time inputs (start – end)           | No       | Format: HH:MM.                                                                                                   |
| Select Date    | Date picker                             | No       | Defaults to "Today."                                                                                             |

**Add Entry Panel actions:**

| Control          | Behaviour                                                                                                                                                                                                                     |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Close (X) button | Dismisses the panel without saving any data.                                                                                                                                                                                  |
| Reset button     | Clears all fields in the form.                                                                                                                                                                                                |
| Add button       | Validates and submits the entry. On success, the entry appears on the calendar grid at the correct time slot. NEEDS CLARIFICATION: How is success communicated to the user — toast notification, banner, or inline indicator? |

---

### FR-04: Create a Time Entry via Action Card (Quick Entry)

- The user must be able to initiate a time entry from the action card bar without opening the full Add Entry panel.
- The action card must support: entering a description, @mentioning a fellow employee, selecting a project and task, and specifying a time duration.
- NEEDS CLARIFICATION: Does the action card support a real-time Start/Stop timer, or only manual time duration input?

---

### FR-05: Add an Entry by Dragging a Project Task onto the Calendar

- In both Day view and Week view, the user must be able to drag a task item from the Project Tasks panel onto a time slot in the calendar grid.
- During the drag, both the task item and the calendar drop target must show a visual "dragging" state.
- On drop, a popup or confirmation panel must appear pre-filled with the dragged task's project and task details.
- The user must be able to add a Description and select a Feature within the popup before confirming.
- The user must be able to cancel the action (no entry is created).
- On confirmation, the entry must be added to the calendar at the dropped time slot.

---

### FR-06: View Entry Details

- Hovering over a calendar entry must display additional details: project name, task name, time range, and any other available metadata.
- Clicking a calendar entry must display the full entry details in an expanded inline state on the calendar.

---

### FR-07: Edit a Time Entry

- The user must be able to edit an existing time entry.
- The edit action is initiated by:
  - Hovering over the entry and clicking an edit affordance, OR
  - Selecting "Edit" from the entry's context menu (overflow menu).
- The edit form/panel must open pre-filled with the entry's current values.
- All fields available in the Add Entry panel must be editable: Description, Project : Task, Feature, Billable, Time (start and end), and Date.
- On save, the calendar grid must immediately reflect the updated entry details.
- The system must display a success confirmation message: "Entry Updated Successfully." NEEDS CLARIFICATION: exact title label of the edit panel ("Edit Entry" or another label?).

---

### FR-08: Delete a Time Entry

- The user must be able to delete an existing time entry via the context / overflow menu on the entry card.
- The context menu must include at minimum: Edit, Duplicate, and Delete Entry.
- On selecting "Delete Entry," the system must display a confirmation dialog before any data is removed.

**Delete Confirmation Dialog:**

| Element       | Value                                                                  |
| ------------- | ---------------------------------------------------------------------- |
| Icon          | Red warning/alert icon                                                 |
| Title         | "Delete Entries"                                                       |
| Body text     | "Are you sure you want to permanently delete entries from Ops Portal?" |
| Cancel button | Secondary action — dismisses the dialog, no data is deleted.           |
| Delete button | Primary destructive action (red) — permanently deletes the entry.      |

- On confirming deletion, the dialog closes and the entry is removed from the calendar grid.

---

### FR-09: Duplicate a Time Entry

**Same-Day Duplication:**

- The user must be able to duplicate an entry to the same day via the context/overflow menu.
- After triggering the duplicate action, the user must be able to select the entry to duplicate.
- The user must be able to update the time stamp (start and end time) of the duplicate before saving.
- The duplicate entry must appear on the calendar on the same day.
- NEEDS CLARIFICATION: What is the behavior when the duplicate would overlap with an existing entry? Is the user warned, or is the entry placed without restriction?

**Other Days / Week View Duplication:**

- The user must be able to duplicate an entry to a different day or to multiple days within the week.
- After triggering the duplicate action, the user must be able to select the target date(s).
- The user must be able to update the time stamp for the duplicate.
- On confirmation, the duplicated entry must appear on each selected date.

---

### FR-10: Customise Calendar Display (Show/Hide Entry Layers)

- The user must be able to independently show or hide each of the three calendar entry layers via the "My Calendars" section in the Project Tasks panel:
  - Mentioned Entries
  - Integrated Calendar Entries
  - Logged Entries
- Hiding a layer must remove those entries from the calendar grid display without permanently deleting them.
- Re-enabling a hidden layer must restore those entries to the calendar grid.

---

### FR-11: Collapse and Expand Projects in the Project Tasks Panel

- Projects listed in the Project Tasks panel must be individually collapsible and expandable.
- By default, all projects are shown in a collapsed state (project name + chevron icon only, no tasks visible).
- Clicking a project name or chevron must expand it to reveal the list of tasks within that project.
- Clicking again must collapse it.
- Multiple projects can be expanded simultaneously.

---

### FR-12: Customise the Project List

- The user must be able to customise which projects appear in the Project Tasks panel via a Customise Project List interaction.
- NEEDS CLARIFICATION: What specific actions are supported in this flow? (e.g., hide/show individual projects, reorder projects, search for projects?)

---

### FR-13: @Mention a Fellow Employee in an Entry

- When creating or editing an entry (via the action card or the Add Entry panel), the user must be able to @mention a fellow employee by typing "@" followed by their name.
- Entries that include @mentions must appear in the "Mentioned Entries" layer under "My Calendars."
- NEEDS CLARIFICATION: When an employee is @mentioned, do they receive a notification? Does the entry also appear on their calendar?

---

### FR-14: Form Validation — Error State

- If the user attempts to submit the Add Entry form without selecting a Project : Task, the system must:
  - Display an inline error indicator (warning icon — triangle/alert, red or orange) on the Project : Task field.
  - Show a tooltip adjacent to the field: "Select a task to add an entry."
- All other fields must remain editable during the error state.
- NEEDS CLARIFICATION: Should the "Add" button be disabled until all required fields are filled, or should it be clickable and only surface validation errors on click?

---

### FR-15: Jump to Today's Date

- The system must provide a "Today" button in the calendar toolbar.
- Clicking "Today" must navigate the calendar to the current date, preserving the active view (Day or Week).
- The current day must be visually distinguished from past and future dates (e.g., a distinct column header highlight or underline).
- NEEDS CLARIFICATION: What is the exact visual treatment for the "today" column header vs. other dates?

---

### FR-16: Navigate to Past Dates

- The user must be able to navigate to past dates and past weeks using the left arrow button.
- The calendar must display historical time entries for past dates in the same grid format as current dates.
- NEEDS CLARIFICATION: Are time entries on past dates editable, or are they read-only?

---

## 6. UI Documentation — Screen by Screen

---

### Screen 1: Calendar — Default State (Day View)

**Visible elements:**

| Element                 | Detail                                                                                                                                                                                                                                                                                   |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Left navigation sidebar | Vertical, icon-only. ~5 icons visible: module navigation icons, notifications bell, settings gear, and user avatar at the bottom.                                                                                                                                                        |
| Page header             | "Time tracking" (bold label) — "Logged" tab — "Calendar" tab (active, underlined or highlighted) — "Week's log: 32:30 hrs" (total duration counter) — user avatar(s) top right.                                                                                                          |
| Action card bar         | Horizontal strip below the page header. Appears as a single input row.                                                                                                                                                                                                                   |
| Calendar toolbar        | "Today" button (left) → left arrow → right arrow → date + duration display (e.g., "Mon, Mar 17 \| 00:00 hours") → [space] → Day/Week toggle → vertical divider → "Add Entry" button (primary, rightmost).                                                                                |
| Calendar grid           | Left column: hourly time labels (09:00, 10:00, … 22:00). Main area: one wide column for the selected day. Entry blocks (colored rectangles) are placed at the correct hour rows. Vertical scrollbar on the right edge.                                                                   |
| Current time pointer    | A thin horizontal line spanning the full width of the calendar grid, positioned at the current clock time.                                                                                                                                                                               |
| Project Tasks panel     | Right side. Header row: "Project tasks" label + filter/customise icon. Below: list of project names, each collapsed (chevron to the right). Bottom: "My Calendars" section with three rows (Mentioned Entries, Integrated Calendar Entries, Logged Entries), each with a colored toggle. |

**User interactions:**

| Action                            | Result                                                                              |
| --------------------------------- | ----------------------------------------------------------------------------------- |
| Click "Today"                     | Navigates to the current date in the active view.                                   |
| Click left arrow                  | Navigates to the previous day (Day view) or previous week (Week view).              |
| Click right arrow                 | Navigates to the next day (Day view) or next week (Week view).                      |
| Click "Day" in toggle             | Switches to Day view.                                                               |
| Click "Week" in toggle            | Switches to Week view.                                                              |
| Click "Add Entry" button          | Opens the Add Entry panel on the right.                                             |
| Click an empty time slot          | Opens the Add Entry panel, pre-filled with the clicked time.                        |
| Hover over an entry card          | Shows entry details (project, task, time range). Overflow icon appears on the card. |
| Click an entry card               | Expands the entry to show full details inline.                                      |
| Click overflow icon on entry      | Opens the context menu (Edit, Duplicate, Delete Entry).                             |
| Click a project name in the panel | Expands or collapses that project's task list.                                      |
| Drag a task onto a time slot      | Opens the entry confirmation popup pre-filled with the task's details.              |
| Toggle a "My Calendars" item      | Shows or hides that entry layer on the calendar grid.                               |

---

### Screen 2: Calendar — Default State (Week View)

Identical to Day View but with the following differences:

**Visible elements:**

| Element              | Detail                                                                                                                                                               |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Calendar grid        | 7 columns (one per day: Sun through Sat). Column headers each show: day abbreviation, date number, and hours logged for that day (e.g., "Sun, Mar 16 \| 02:30 hrs"). |
| Active day indicator | The column for the current day is visually highlighted in the header.                                                                                                |
| Entry blocks         | Placed within the column corresponding to their day, at the correct hour row.                                                                                        |

---

### Screen 3: Add Entry Panel

**Trigger:** Clicking the "Add Entry" button in the toolbar, or clicking any empty time slot in the calendar grid.

**Panel position:** Right-side drawer that overlays the calendar grid.

| Element              | Detail                                                                                                                                                                                                                                               |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Panel header         | "Add Entry" (label) + Close (X) button on the right.                                                                                                                                                                                                 |
| Description field    | Single-line or multi-line text input. Placeholder text visible when empty.                                                                                                                                                                           |
| Project : Task field | Dropdown selector. First level selects a project; second level selects a task within that project. Marked as required. Displays a warning icon (red/orange triangle) + tooltip "Select a task to add an entry" if submitted without a task selected. |
| Feature field        | Dropdown selector. Optional.                                                                                                                                                                                                                         |
| Billable toggle      | Icon button with a "$" symbol. Green/active when billable is enabled.                                                                                                                                                                                |
| Time fields          | Two adjacent time inputs (start and end), formatted as HH:MM. A dash or hyphen separates them.                                                                                                                                                       |
| Select Date field    | Date picker input. Defaults to "Today."                                                                                                                                                                                                              |
| Reset button         | Secondary/ghost button. Clears all field values.                                                                                                                                                                                                     |
| Add button           | Primary button. Validates and submits the form.                                                                                                                                                                                                      |

**User interactions:**

| Action                       | Result                                                                                                               |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Type in Description          | Updates the description field.                                                                                       |
| Select project from dropdown | Opens the task list for that project within the same dropdown.                                                       |
| Select a task                | Fills the Project : Task field; clears any validation error.                                                         |
| Select a Feature             | Fills the Feature field.                                                                                             |
| Click Billable toggle        | Toggles billable state on/off.                                                                                       |
| Enter start time / end time  | Updates the time fields.                                                                                             |
| Select a date                | Updates the date field.                                                                                              |
| Click Reset                  | Clears all fields.                                                                                                   |
| Click Add                    | Validates the form. If valid, creates the entry and closes the panel. If invalid, shows error on the required field. |
| Click X                      | Closes the panel with no changes saved.                                                                              |

---

### Screen 4: Entry Card — States and Context Menu

**Default state:**

- Colored rectangular block on the calendar grid.
- Shows: entry title/description, duration (e.g., "01:00 hrs").
- Color reflects entry type or project (NEEDS CLARIFICATION).

**Hover state:**

- The card shows a slightly elevated or highlighted appearance.
- An overflow menu icon (three dots "…" or equivalent) appears on the card.
- A tooltip or expanded detail area shows: project name, task name, time range (e.g., "13:15 – 14:15"), feature (if any).

**Context menu (opened via overflow icon or right-click):**

| Option       | Action                                                               |
| ------------ | -------------------------------------------------------------------- |
| Edit         | Opens the Edit Entry panel pre-filled with the entry's current data. |
| Duplicate    | Initiates the Duplicate Entry flow.                                  |
| Delete Entry | Opens the Delete Entry confirmation dialog.                          |

**Selected / clicked state:**

- Entry card shows a distinct visual highlight (e.g., colored border, darker background).
- Full entry details are displayed inline on the card.

---

### Screen 5: Edit Entry Panel

**Trigger:** Clicking "Edit" from the entry's context menu or from the entry hover state.

**Visible elements:**

Same fields as the Add Entry panel (see Screen 3), pre-filled with the entry's existing values:

- Description (pre-filled)
- Project : Task (pre-filled)
- Feature (pre-filled if set)
- Billable (reflecting saved state)
- Time — start and end (pre-filled)
- Date (pre-filled)

**Additional elements:**

| Element        | Detail                                                                                                         |
| -------------- | -------------------------------------------------------------------------------------------------------------- |
| Panel title    | NEEDS CLARIFICATION: Is the panel title "Edit Entry" or another label?                                         |
| Save button    | Primary action. Saves changes and closes the panel.                                                            |
| Cancel button  | Secondary action. Dismisses the panel with no changes saved.                                                   |
| Success banner | After saving: a green banner or notification at the bottom of the screen reading "Entry Updated Successfully." |

---

### Screen 6: Delete Entry Confirmation Dialog

**Trigger:** Selecting "Delete Entry" from the entry context menu.

**Visible elements:**

| Element         | Detail                                                                 |
| --------------- | ---------------------------------------------------------------------- |
| Modal container | Centered on screen with a dimmed background overlay.                   |
| Warning icon    | Red circular icon at the top of the dialog.                            |
| Title           | "Delete Entries"                                                       |
| Body text       | "Are you sure you want to permanently delete entries from Ops Portal?" |
| Cancel button   | Secondary button. Closes the dialog. No data is deleted.               |
| Delete button   | Primary destructive button (red). Permanently deletes the entry.       |

**User interactions:**

| Action       | Result                                                                                |
| ------------ | ------------------------------------------------------------------------------------- |
| Click Cancel | Dialog closes; entry remains unchanged on the calendar.                               |
| Click Delete | Entry is permanently deleted; dialog closes; entry is removed from the calendar grid. |

---

### Screen 7: Duplicate Entry Flow

**Trigger:** Selecting "Duplicate" from the entry context menu.

#### Sub-flow A: Duplicate to the Same Day

| Step | What the user sees / does                                                                                                                        |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1    | The entry is shown in a "selected" state on the calendar.                                                                                        |
| 2    | A "Select duplicate entry" interface appears. NEEDS CLARIFICATION: Is this a side panel, a modal, or an inline selection on the calendar itself? |
| 3    | The user selects the target time slot or adjusts the time stamp for the duplicate.                                                               |
| 4    | The user confirms. The duplicate entry appears on the calendar on the same day.                                                                  |

#### Sub-flow B: Duplicate to Other Days / Week View

| Step | What the user sees / does                                           |
| ---- | ------------------------------------------------------------------- |
| 1    | The entry is shown in a "selected" state on the calendar.           |
| 2    | A date/day selector appears, showing days of the week.              |
| 3    | The user selects one or more target dates.                          |
| 4    | The user updates the time stamp for the duplicate(s).               |
| 5    | The user confirms. A duplicate entry appears on each selected date. |

**Overlapping entries:**

- NEEDS CLARIFICATION: If duplicating would cause a time overlap with an existing entry, is the user warned? Is the duplicate entry placed anyway, or is the action blocked?

---

### Screen 8: Add Entry by Dragging a Project Task

**Available in:** Both Day view and Week view.

| Step | What the user sees / does                                                                                                                                |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | The calendar is in its default state with the Project Tasks panel visible on the right.                                                                  |
| 2    | The user hovers over a task name in the Project Tasks panel. The task item shows a hover state (highlight, drag handle, or cursor change).               |
| 3    | The user clicks and drags the task toward the desired time slot on the calendar grid.                                                                    |
| 4    | During the drag: the task item shows a "dragging" visual; the calendar grid's drop target time slot shows an active drop indicator.                      |
| 5    | The user releases the task onto the time slot.                                                                                                           |
| 6    | A popup or confirmation panel appears, pre-filled with the dragged task's project and task details. The user can add a Description and select a Feature. |
| 7    | The user clicks Confirm (or equivalent primary button).                                                                                                  |
| 8    | The entry is created on the calendar at the dropped time slot.                                                                                           |

Alternatively, the user can click Cancel in the popup to abort without creating an entry.

---

### Screen 9: Customise Calendar — Entry Layer Visibility

**Trigger:** Clicking the toggle next to any entry layer in the "My Calendars" section of the Project Tasks panel.

**Available states:**

| State                              | What is visible on the grid                                                             |
| ---------------------------------- | --------------------------------------------------------------------------------------- |
| Default (all on)                   | All three layers shown: Mentioned Entries, Integrated Calendar Entries, Logged Entries. |
| Mentioned Entries hidden           | Mentioned Entries are removed from the grid; the other two layers remain.               |
| Integrated Calendar Entries hidden | Integrated Calendar Entries are removed from the grid; the other two layers remain.     |
| Logged Entries hidden              | Logged Entries are removed from the grid; the other two layers remain.                  |

- The grid structure, toolbar, and Project Tasks panel are unchanged in all states.
- Toggling a hidden layer back on restores those entries to the grid.

---

### Screen 10: Project Tasks Panel — Collapse and Expand

**Default state:**

- All projects are listed in a collapsed state.
- Each row shows: project name + a chevron/expand icon on the right.
- No tasks are visible in the default state.

**Expanded state (after clicking a project):**

- The project row expands to reveal a list of its tasks below it.
- Each task is shown as a list item (task name, possibly with a color swatch or indicator).
- Tasks in the expanded list are draggable onto the calendar grid.
- A filter or customise icon is visible in the "Project tasks" panel header. NEEDS CLARIFICATION: What action does this icon trigger specifically?

---

### Screen 11: Action Card — Quick Entry

**Location:** Horizontal bar directly below the page header, spanning the full width of the content area.

**Fields visible in the action card:**

| Field                   | Description                                                              |
| ----------------------- | ------------------------------------------------------------------------ |
| Description input       | Free-text field. User clicks or types to start a new entry.              |
| @mention input          | Allows the user to type "@" to search for and mention a fellow employee. |
| Project / Task selector | Allows the user to select a project and task.                            |
| Time duration selector  | Allows the user to specify the duration of the entry.                    |

**Flow:**

| Step | What the user does                                             |
| ---- | -------------------------------------------------------------- |
| 1    | User clicks on the action card or starts typing a description. |
| 2    | User adds a description.                                       |
| 3    | User optionally @mentions a fellow employee.                   |
| 4    | User selects a project and task.                               |
| 5    | User selects the time duration.                                |
| 6    | User submits. The entry appears on the calendar grid.          |

**Alternative path:** The user can begin by typing "@" directly in the action card to mention a colleague first.

NEEDS CLARIFICATION: Is there a Start/Stop timer button in the action card? The design suggests time duration input, but it is not clear whether real-time timer tracking is supported in this bar.

---

### Screen 12: Error State — Add Entry Validation

**Context:** Add Entry panel (Day view or Week view).

**Condition that triggers this state:** The user has selected a project from the Project : Task dropdown but has not selected a task within it (or has left the field entirely empty) and attempted to submit.

**Visible elements:**

| Element              | Detail                                                                                                                             |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Project : Task field | Shows a warning/alert icon (red or orange triangle) to the right of the field value.                                               |
| Tooltip              | Appears adjacent to the Project : Task field: "Select a task to add an entry."                                                     |
| All other fields     | Remain fully editable and functional.                                                                                              |
| Add button           | NEEDS CLARIFICATION: Is the Add button disabled or still clickable? If clickable, does it surface the error on each click attempt? |

---

## 7. Navigation and Information Architecture

```
Time Tracking (Module)
└── Calendar (Tab — active)
    │
    ├── Page Header
    │   ├── Module label: "Time tracking"
    │   ├── Tab switcher: Logged | Calendar
    │   └── Week total: "Week's log: HH:MM hrs"
    │
    ├── Action Card Bar (quick entry)
    │
    ├── Calendar Toolbar
    │   ├── Today button
    │   ├── ← Prev button
    │   ├── → Next button
    │   ├── Date / duration display
    │   ├── Day | Week toggle
    │   └── Add Entry button
    │
    ├── Calendar Grid
    │   ├── Time labels column (09:00 → 22:00)
    │   ├── Day columns
    │   │   ├── Day view: 1 column (selected day)
    │   │   └── Week view: 7 columns (Sun → Sat)
    │   │       └── Entry cards (at corresponding time slots)
    │   ├── Current time pointer (horizontal line)
    │   └── Vertical scrollbar
    │
    └── Right Panel
        ├── Project Tasks
        │   └── [Project name] ▸ (collapsible)
        │       └── [Task name] (draggable onto grid)
        └── My Calendars
            ├── ● Mentioned Entries [toggle]
            ├── ● Integrated Calendar Entries [toggle]
            └── ● Logged Entries [toggle]
```

---

## 8. User Flow Diagrams

### Flow 1: Create a Time Entry (Full Form)

```
User clicks "Add Entry" button
        │
        ▼
Add Entry panel opens (right side)
        │
        ▼
User fills in: Description → Project : Task → Feature → Billable → Time → Date
        │
        ├── [Project : Task NOT selected] ──► Error shown: "Select a task to add an entry"
        │                                           │
        │                                           └── User selects task → proceed
        │
        ▼
User clicks "Add"
        │
        ▼
Entry is created and appears on the calendar grid at the selected time slot
        │
        ▼
Success confirmation displayed
```

### Flow 2: Delete a Time Entry

```
User hovers over an entry card
        │
        ▼
Overflow menu icon appears on card
        │
        ▼
User clicks overflow icon → Context menu opens (Edit | Duplicate | Delete Entry)
        │
        ▼
User clicks "Delete Entry"
        │
        ▼
Confirmation dialog appears:
  "Delete Entries — Are you sure you want to permanently delete entries from Ops Portal?"
  [Cancel]   [Delete]
        │
        ├── [Cancel] → Dialog closes, no change
        │
        └── [Delete] → Entry permanently deleted, removed from calendar grid
```

### Flow 3: Drag a Task to Create an Entry

```
User hovers over a task in the Project Tasks panel
        │
        ▼
Drag handle / hover state appears on task item
        │
        ▼
User drags task to a time slot on the calendar grid
        │
        ▼
Drop indicator shown on target time slot during drag
        │
        ▼
User drops task onto the time slot
        │
        ▼
Entry confirmation popup opens (pre-filled: Project + Task)
        │
        ▼
User adds Description and/or Feature (optional)
        │
        ├── [Cancel] → No entry created
        │
        └── [Confirm] → Entry added to calendar at dropped time slot
```

### Flow 4: Duplicate an Entry (Same Day)

```
User opens context menu on entry → selects "Duplicate"
        │
        ▼
Entry enters "selected" state
        │
        ▼
"Select duplicate entry" interface appears
        │
        ▼
User selects target time / adjusts time stamp
        │
        ▼
Duplicate entry created on the same day
```

### Flow 5: Duplicate an Entry (Other Days)

```
User opens context menu on entry → selects "Duplicate"
        │
        ▼
Entry enters "selected" state
        │
        ▼
Day/date selector appears
        │
        ▼
User selects one or more target dates
        │
        ▼
User updates the time stamp
        │
        ▼
Duplicate entry/entries created on selected dates
```

---

## 9. Open Questions — NEEDS CLARIFICATION

| #   | Area                                 | Question                                                                                                                                                         |
| --- | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Entry Colors                         | Are entry colors driven by project assignment, entry type (logged / mentioned / integrated), billable status, or another attribute?                              |
| 2   | Overlapping Entries (3+)             | What is the exact visual treatment for 3 or more overlapping time entries in the same time slot?                                                                 |
| 3   | Duplicate — Overlap Behavior         | When duplicating an entry causes a time overlap with an existing entry, is the user warned? Is the duplicate placed anyway, or is the action blocked?            |
| 4   | Add Entry — Button State on Error    | Should the "Add" button be disabled until all required fields are filled, or remain clickable and surface validation errors only on click?                       |
| 5   | Action Card — Timer Support          | Does the action card support a real-time Start/Stop timer, or only manual time duration input?                                                                   |
| 6   | Past Date Entries — Editability      | Are time entries on past dates editable by the user, or are they read-only once the day has passed?                                                              |
| 7   | Edit Panel — Title Label             | What is the exact title shown in the Edit Entry panel: "Edit Entry" or a different label?                                                                        |
| 8   | @Mention — Side Effects              | When a fellow employee is @mentioned in an entry, do they receive a notification? Does a copy of the entry appear on their calendar?                             |
| 9   | Customise Project List — Scope       | What specific actions does the Customise Project List flow support? (e.g., hide/show individual projects, reorder, search?)                                      |
| 10  | Project Tasks Panel — Filter Icon    | What specific action does the filter/customise icon in the "Project tasks" panel header trigger?                                                                 |
| 11  | Today Column — Visual Style          | What is the exact visual treatment that distinguishes the "today" column header from past and future date column headers?                                        |
| 12  | Add Entry — Success Feedback         | How is successful entry creation communicated to the user: a toast notification, a banner, an inline indicator on the calendar, or something else?               |
| 13  | Billable Toggle — Default State      | What is the default state of the Billable toggle when the Add Entry panel first opens — on (billable) or off (non-billable)?                                     |
| 14  | "Add Entry from Action Card" Section | This section is marked ❌ in the Figma design. Is this feature removed from scope, deprecated, or still planned for a future version?                            |
| 15  | Components Section                   | The "Components" section in the Figma file is also marked ❌. Does this mean it is excluded from the current implementation scope?                               |
| 16  | Duplicate — Selection UI             | In the Duplicate to Same Day flow, does the "Select duplicate entry" interface appear as a side panel, a modal, or an inline selection directly on the calendar? |
| 17  | Week View — Day Hours Display        | In Week view, are the per-day hour totals shown in the column headers updated in real time as entries are added or edited?                                       |
