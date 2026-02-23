# Epic: Time Tracker — Calendar

## Goal

The Calendar module is a view within the Time Tracker product (Nexus). It allows users to see, add, edit, duplicate, and delete time entries directly on a calendar grid. The calendar can be displayed in **Day view** or **Week view**. A Project Tasks panel on the right side lets users browse tasks organised by project. Time entries from external calendars (mentioned entries, integrated calendar entries, and logged entries) are visible on the same grid and can be individually shown or hidden.

---

## In Scope

- **Page structure (per doc):** Global shell with left nav, top page header (module name, tab switcher Logged/Calendar, week’s log total), action card bar, calendar toolbar, calendar grid, Project Tasks panel, My Calendars section, current time pointer.
- **Views:** Day view (single day, 09:00–22:00+), Week view (7 columns Sun–Sat), Day/Week toggle; only one view active at a time.
- **Entry display:** Default, Hover, Selected/Clicked, Overlap (2 entries side-by-side); entry card shows title, duration, project/task on hover or when large enough.
- **FR-01:** View calendar in Day or Week view; show week total in header; show current time pointer on grid.
- **FR-02:** Navigate prev/next period (day or week), Today button, show active date/range in toolbar.
- **FR-03:** Create time entry via Add Entry panel (toolbar button or click on empty time slot). Fields: Description (optional), Project : Task (required), Feature (optional), Billable (optional), Time start/end, Select Date (default Today). Panel actions: Close, Reset, Add with validation.
- **FR-04:** Create time entry via action card (quick entry): description, @mention, project/task, time duration.
- **FR-05:** Add entry by dragging a task from Project Tasks panel onto a time slot; drag/drop states; confirmation popup pre-filled with task; optional Description and Feature; cancel or confirm.
- **FR-06:** View entry details on hover (project, task, time range); full details in expanded inline state on click.
- **FR-07:** Edit time entry via hover edit affordance or context menu; edit form pre-filled; all Add Entry fields editable; save updates grid; success message "Entry Updated Successfully."
- **FR-08:** Delete via context menu (Edit, Duplicate, Delete Entry); confirmation dialog (title "Delete Entries", body text per doc, Cancel/Delete).
- **FR-09:** Duplicate entry: same-day (select entry, set time, save) and to other days (select date(s), set time, save).
- **FR-10:** Show/hide entry layers in My Calendars: Mentioned Entries, Integrated Calendar Entries, Logged Entries (toggle; no deletion).
- **FR-11:** Collapse/expand projects in Project Tasks panel; default collapsed; multiple can be expanded.
- **FR-12:** Customise which projects appear in Project Tasks panel (Customise Project List).
- **FR-13:** @mention fellow employee in entry (action card or Add Entry); mentioned entries in "Mentioned Entries" layer.
- **FR-14:** Add Entry validation: if Project : Task not selected, show inline error (warning icon) and tooltip "Select a task to add an entry."
- **FR-15:** Today button in toolbar; navigate to current date; current day visually distinguished.
- **FR-16:** Navigate to past dates/weeks; show historical entries in same grid format.
- **Screens/flows per doc:** Default Day/Week, Add Entry panel, Entry card states and context menu, Edit Entry panel, Delete confirmation dialog, Duplicate flow (same day + other days), Drag task to create entry, My Calendars toggles, Project Tasks collapse/expand, Action card quick entry, Add Entry validation error state.
- **Use existing UI components only** (per rules).

---

## Out of Scope

- Behaviour, UI, or features not described in the Requirement Document.
- Backend/API design, data model, or integration behaviour not specified in the doc.
- Other Time Tracker tabs or modules (e.g. "Logged" tab functionality) except as referenced in the doc (e.g. tab switcher presence).
- New features or logic not stated in the doc.
- Custom UI components not already in the design system / existing components.

---

## NEEDS CLARIFICATION

1. **Entry overlap (3+):** Exact visual treatment for 3 or more overlapping entries in the same time slot.
2. **Entry card colors:** Whether color is driven by project, entry type (logged/mentioned/integrated), billable status, or other attribute.
3. **Billable default:** Default state of Billable toggle when Add Entry panel opens — on or off?
4. **Add Entry success feedback:** How success is communicated (toast, banner, inline indicator, or other).
5. **Edit panel title:** Exact label for Edit Entry panel ("Edit Entry" or other).
6. **Action card timer:** Does action card support real-time Start/Stop timer or only manual time duration input?
7. **Duplicate — overlap:** When duplicate would overlap an existing entry: warn user, place anyway, or block?
8. **Duplicate — same-day UI:** Is "Select duplicate entry" a side panel, modal, or inline on calendar?
9. **Past date entries:** Are entries on past dates editable or read-only?
10. **Today column style:** Exact visual treatment for "today" column header vs other dates.
11. **Add Entry — button on error:** Is Add button disabled until required fields filled, or clickable and show validation on click?
12. **@Mention side effects:** Does @mentioned employee get a notification? Does entry appear on their calendar?
13. **Customise Project List:** Specific actions (e.g. hide/show projects, reorder, search).
14. **Project Tasks panel — filter/customise icon:** What exact action does the header filter/customise icon trigger?
15. **Week view — day hours:** Are per-day hour totals in column headers updated in real time as entries are added/edited?
16. **Add Entry from Action Card (Figma):** Section marked ❌ in Figma — removed from scope, deprecated, or planned later?
17. **Components section (Figma):** Section marked ❌ — excluded from current implementation scope?
