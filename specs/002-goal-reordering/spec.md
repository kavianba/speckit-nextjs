# Feature Specification: Goal Reordering

**Feature Branch**: `002-goal-reordering`

**Created**: 2026-07-16

**Status**: Draft

**Input**: User description: "drag and drop - lets make it so that users can reorder goals by dragging and dropping them above or below other goals in the list."

## User Scenarios & Validation *(mandatory)*

### User Story 1 - Reorder active goals by drag and drop (Priority: P1)

A user can change the order of active goals by dragging one goal and dropping it above or below another active goal. This makes it easy to reflect changing priorities without creating or deleting goals.

**Why this priority**: Reordering goals is the core value of this feature because it directly supports priority management in the app.

**Independent Validation**: A user can select a goal, move it to a new position in the list, and immediately see the updated order without needing any other workflow.

**Acceptance Scenarios**:

1. **Given** the user is viewing the active goals list, **When** they drag a goal and drop it above another goal, **Then** the goal appears in the new position and the surrounding goals shift accordingly.
2. **Given** the user is viewing the active goals list, **When** they drag a goal and drop it below another goal, **Then** the goal appears in the lower position and the list order updates immediately.
3. **Given** a user begins a drag action, **When** they cancel or release outside a valid drop target, **Then** the goal remains in its original position and no unintended reorder occurs.

---

### User Story 2 - Keep the chosen order clear and consistent (Priority: P2)

A user can see their preferred order reflected consistently whenever they return to the list, so the app feels predictable and aligned with their planning choices.

**Why this priority**: Clear and persistent ordering makes the feature practical for repeated use, even though the initial interaction is already valuable.

**Independent Validation**: A user can reorder goals, refresh or revisit the list, and still see the same arrangement.

**Acceptance Scenarios**:

1. **Given** a user has reordered the active goals list, **When** they leave and return to the view, **Then** the new order is preserved.
2. **Given** the user changes the order of goals, **When** the list is updated, **Then** the visual arrangement matches the saved order without duplicates or missing items.

---

### Edge Cases

- What happens when a user tries to drop a goal onto itself or onto the same position?
- How should the app behave if a goal is reordered while the list is being updated or refreshed?
- What happens when a goal is completed or removed after it has been moved to a new position?
- How should the app communicate that a reorder has been applied successfully?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST allow a user to reorder active goals by dragging one goal and dropping it above or below another goal in the list.
- **FR-002**: The system MUST update the visible list order immediately whenever a reorder action is completed.
- **FR-003**: The system MUST preserve the user's chosen goal order so it remains consistent across visits to the app.
- **FR-004**: The system MUST prevent invalid reorder actions from creating unintended changes, including dropping a goal onto itself or into an invalid location.
- **FR-005**: The system MUST ensure that goal reordering does not duplicate, remove, or otherwise alter the goal data beyond its position in the list.
- **FR-006**: The system MUST continue to support existing goal management actions, including viewing deadlines, marking goals complete, and deleting goals, while the new order is available.
- **FR-007**: The system MUST provide clear feedback when a reorder is completed so the user can confirm the action.

### Key Entities *(include if feature involves data)*

- **Goal**: Represents a user-defined objective with a title, deadline, completion state, and a position in the active goals list.
- **Goal Order**: Represents the sequence in which active goals are displayed and the user preference that determines that sequence.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can reorder a goal and see the change reflected in under 10 seconds.
- **SC-002**: At least 90% of users can complete a reorder successfully on first try during a short usability review.
- **SC-003**: Users can identify their preferred priority order without confusion within 3 seconds of viewing the updated list.
- **SC-004**: The reordered list is considered clear and intuitive by users during a short review.

## Assumptions

- Users are interacting with the app in a modern browser that supports pointer-based drag and drop interactions.
- This feature applies to the active goals list, while completed goals remain managed separately.
- Goal order is expected to remain available after the current session and across subsequent visits.
- The existing goal management experience remains intact and is not replaced by this feature.
