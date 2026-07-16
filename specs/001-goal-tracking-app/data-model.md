# Data Model: Goal Tracking Web App

## Goal

| Field | Type | Notes |
|---|---|---|
| id | string | Unique identifier generated for each goal |
| title | string | Required goal title |
| endDate | string | Required ISO date string for the deadline |
| completed | boolean | Tracks whether the goal is in the completed column |
| createdAt | string | ISO timestamp for ordering |

## Validation Rules

- A goal title MUST be non-empty.
- A goal end date MUST be provided and MUST parse as a valid date.
- Completed goals MUST remain visible in the completed column and MUST not appear in the active list.

## State Transitions

- New goal created -> appears in the active goals list.
- Active goal checked -> user chooses to complete or delete it.
- Completed goal -> appears only in the completed column.
- Deleted goal -> removed from persisted state and UI.
