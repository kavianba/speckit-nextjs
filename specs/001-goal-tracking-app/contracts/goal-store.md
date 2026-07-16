# Goal Store Contract

## Client-side Goal Storage

The app uses client-side storage for goal data and exposes the following behavior through local module helpers:

- `loadGoals()`: Returns all persisted goals for the current browser.
- `saveGoals(goals)`: Persists the full list of goals.
- `addGoal(goal)`: Appends a new goal and saves it.
- `completeGoal(id)`: Marks a goal as completed and saves the updated list.
- `deleteGoal(id)`: Removes a goal and saves the updated list.

## Data Shape

Each goal object contains:
- `id`
- `title`
- `endDate`
- `completed`
- `createdAt`

## Validation Rules

- A goal must include a non-empty title.
- A goal must include a valid end date.
- The storage layer must preserve the active/completed state for each goal.
