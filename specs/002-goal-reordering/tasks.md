# Tasks: Goal Reordering

**Input**: Design documents from `/specs/002-goal-reordering/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Validation**: Manual and runtime-based, in line with the project constitution.

**Organization**: Tasks are grouped by user story to enable independent implementation and validation of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Review the existing board state flow before implementing the reorder interaction.

- [ ] T001 Review the existing active-goal rendering and persistence flow in app/page.tsx, components/goal-board.tsx, and lib/goals.ts
- [ ] T002 [P] Add a small reorder helper in lib/goals.ts that moves a goal to a new position within the active goals array and persists the updated order

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Wire the shared reorder logic into the app so user story work can build on a stable state flow.

- [ ] T003 Connect the page-level goal state in app/page.tsx to the reorder helper so active-goal order changes are saved and reflected immediately
- [ ] T004 [P] Add a basic drag-state and drop-target visual affordance in components/goal-board.tsx so the reorder action is clear during interaction

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Reorder active goals by drag and drop (Priority: P1) 🎯 MVP

**Goal**: Let users reorder active goals by dragging and dropping them above or below other active goals.

**Independent Validation**: A user can drag an active goal to a new position and immediately see the list re-render in that new order.

### Validation for User Story 1 ⚠️

- [ ] T005 [P] [US1] Manually verify the drag-and-drop interaction in the local app and confirm the active goal order updates correctly

### Implementation for User Story 1

- [ ] T006 [P] [US1] Add drag handlers to each active goal card in components/goal-board.tsx so a goal can be picked up and moved
- [ ] T007 [US1] Add drop handling in components/goal-board.tsx so a dragged goal can be inserted above or below another active goal
- [ ] T008 [US1] Update the active-goal list rendering in components/goal-board.tsx to reflect the new array order immediately after a successful drop

**Checkpoint**: At this point, User Story 1 should be fully functional and independently usable

---

## Phase 4: User Story 2 - Keep the chosen order clear and consistent (Priority: P2)

**Goal**: Preserve the new order reliably and prevent invalid reorder actions from changing the list unexpectedly.

**Independent Validation**: A user can reorder the active list, refresh the app, and still see the same arrangement without accidental duplicates or misplaced goals.

### Validation for User Story 2 ⚠️

- [ ] T009 [P] [US2] Manually verify that a refreshed app preserves the reordered list and invalid drops do not cause unintended changes

### Implementation for User Story 2

- [ ] T010 [US2] Prevent invalid reorder actions in components/goal-board.tsx so dropping onto itself or onto an invalid target does not change the order
- [ ] T011 [US2] Ensure the reordered active-goal array is persisted through the existing storage flow in lib/goals.ts and app/page.tsx so the order survives refreshes
- [ ] T012 [US2] Add subtle feedback for the current drag target in components/goal-board.tsx so the reorder action feels intentional and predictable

**Checkpoint**: At this point, User Stories 1 and 2 should both work independently

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Refine the interaction and confirm the feature is ready for manual review.

- [ ] T013 [P] Refine spacing and drag affordances in components/goal-board.tsx and app/globals.css for a polished interaction
- [ ] T014 Run the quickstart validation steps in specs/002-goal-reordering/quickstart.md and confirm the reordering experience works end to end

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - blocks the user stories
- **User Stories (Phase 3+)**: Depend on Foundational completion
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - no dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - no dependencies on other stories

### Parallel Opportunities

- Setup tasks T002 and T003 can be handled in parallel once the review task is complete
- User Story 1 implementation tasks T006 and T008 can be handled in parallel if the UI and state updates are coordinated carefully
- Validation tasks T005 and T009 can be run independently after their implementation is complete

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. Stop and validate the reorder interaction manually
5. Add User Story 2 as incremental value

### Incremental Delivery

1. Complete Setup + Foundational → reorder infrastructure ready
2. Add User Story 1 → validate the drag-and-drop flow
3. Add User Story 2 → validate persistence and invalid-drop handling
4. Polish the experience and confirm the app is ready
