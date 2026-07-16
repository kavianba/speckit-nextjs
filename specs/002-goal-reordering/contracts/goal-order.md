# Goal Reordering Contract

## Overview

This feature is implemented entirely on the client side and does not require a remote API. The contract below describes the expected UI interaction and the persisted state update for reordering active goals.

## Reorder Payload

```ts
interface ReorderGoalPayload {
  draggedGoalId: string;
  targetGoalId: string;
  placement: "before" | "after";
}
```

## Expected Behavior

1. The UI MUST identify the dragged active goal and the target active goal.
2. The UI MUST compute a new active goals array order based on the drag action.
3. The updated array MUST be persisted through the existing storage helpers.
4. The UI MUST re-render the active goals list with the new order immediately.
5. Invalid actions such as reordering onto itself or onto a completed item MUST be ignored.

## State Shape

```ts
interface GoalOrderState {
  goals: Goal[];
}
```

The active goals list is derived from `goals` by filtering on `completed === false`, and the order of those active items is determined by the order in the array.
