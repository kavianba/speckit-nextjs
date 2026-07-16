# Data Model: Goal Reordering

## Goal

| Field | Type | Notes |
|---|---|---|
| id | string | Unique identifier for each goal |
| title | string | Required goal title |
| description | string | Optional descriptive text shown in the card |
| dueDate | string | Required ISO date string for the deadline |
| createdAt | string | ISO timestamp generated when the goal is created |
| completed | boolean | Tracks whether the goal appears in the completed column |
| completedAt | string | Optional ISO timestamp when the goal was completed |

## Goal Order

| Field | Type | Notes |
|---|---|---|
| activeGoals | Goal[] | The rendered order of active goals is determined by the array order in persisted state |
| completedGoals | Goal[] | Derived from goals where `completed` is `true`; not part of reordering |

## Validation Rules

- A goal title MUST be non-empty.
- A goal due date MUST be provided and MUST parse as a valid date.
- Reordering MUST only affect the active goals list.
- Reordering MUST preserve the full set of goals and MUST NOT duplicate or remove items.
- Reordering MUST ignore invalid targets such as dropping onto itself or onto a completed goal.

## State Transitions

- New active goal created -> appended to the end of the active goals list.
- Active goal reordered -> the active goals array order changes and the updated order is persisted.
- Active goal completed -> the goal leaves the active goals list and appears in the completed section.
- Active goal deleted -> the goal is removed from persisted state and UI.
