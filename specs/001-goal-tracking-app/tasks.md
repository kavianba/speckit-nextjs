# Tasks: Goal Tracking Web App

**Input**: Design documents from `/specs/001-goal-tracking-app/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Validation**: Manual and runtime-based, in line with the project constitution.

**Organization**: Tasks are grouped by user story to enable independent implementation and validation of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Prepare the existing Next.js app for the new feature and install any required dependencies.

- [X] T001 Create the feature-specific structure under app/, components/, lib/, and types/
- [X] T002 [P] Install and configure `date-fns` and any required shadcn-compatible UI dependencies
- [X] T003 [P] Add the pastel theme tokens in app/globals.css using Tailwind `@theme`
- [X] T003b Create shared UI primitives under components/ui/ for dialog, button, checkbox, and card usage

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Build the shared storage and data primitives that all stories depend on.

- [X] T004 Create the goal type definitions in types/goal.ts
- [X] T005 Create the localStorage helpers in lib/storage.ts
- [X] T006 Create the goal state helpers in lib/goals.ts
- [X] T007 Create the shared page shell and layout scaffolding in app/page.tsx

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - View and manage active goals (Priority: P1) 🎯 MVP

**Goal**: Deliver the core two-column goal board with days-left display and urgency highlighting.

**Independent Validation**: A user can open the app and immediately understand which goals are active, which are completed, and which are nearing their deadline.

### Validation for User Story 1 ⚠️

- [ ] T008 [P] [US1] Manually verify the active/completed layout and deadline highlighting in the local app

### Implementation for User Story 1

- [X] T009 [P] [US1] Implement the goal board UI in components/goal-board.tsx
- [X] T010 [US1] Implement days-left calculations and urgent highlight logic in components/goal-board.tsx
- [X] T011 [US1] Render the completed column and active column with responsive Tailwind layouts in components/goal-board.tsx

**Checkpoint**: At this point, User Story 1 should be fully functional and independently usable

---

## Phase 4: User Story 2 - Add a new goal (Priority: P2)

**Goal**: Allow users to create goals from a modal form with a required end date.

**Independent Validation**: A user can open the modal, add a goal, and see it appear in the active goals list without any other workflow.

### Validation for User Story 2 ⚠️

- [ ] T012 [P] [US2] Manually verify the add-goal modal flow and the new goal appearing in the active list

### Implementation for User Story 2

- [X] T013 [P] [US2] Implement the modal dialog UI in components/goal-form-modal.tsx
- [X] T014 [US2] Wire goal creation to the app state and localStorage helpers in app/page.tsx
- [X] T015 [US2] Enforce required end-date validation before saving a new goal and show inline or modal feedback for invalid input

**Checkpoint**: At this point, User Story 2 should be independently functional

---

## Phase 5: User Story 3 - Complete or remove goals (Priority: P2)

**Goal**: Let users complete or delete goals from the active list with clear feedback.

**Independent Validation**: A user can select a goal, move it to completion or delete it, and observe the change in the relevant column.

### Validation for User Story 3 ⚠️

- [ ] T016 [P] [US3] Manually verify completing and deleting goals from the UI

### Implementation for User Story 3

- [X] T017 [P] [US3] Add checkbox-based completion controls and action affordances in components/goal-board.tsx
- [X] T018 [US3] Implement complete-goal and delete-goal flows in app/page.tsx and lib/goals.ts
- [X] T019 [US3] Ensure completed goals move to the completed column, deleted goals are removed from state, and the UI shows clear success feedback

**Checkpoint**: At this point, User Story 3 should be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Refine the experience and confirm the feature is ready for manual review.

- [X] T020 [P] Refine the pastel visual styling and spacing in the shared UI components
- [X] T021 [P] Review the app for responsive behavior and compact interaction states
- [ ] T022 Run the quickstart validation steps in specs/001-goal-tracking-app/quickstart.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - blocks all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - no dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - no dependencies on other stories
- **User Story 3 (P2)**: Can start after Foundational (Phase 2) - no dependencies on other stories

### Parallel Opportunities

- Setup tasks T002 and T003 can run in parallel
- User Story 1 implementation tasks T009 and T011 are parallelizable if handled carefully
- User Story 2 implementation tasks T013 and T015 are parallelizable if the modal UI and validation logic are handled independently
- Polish tasks T020 and T021 can run in parallel

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. Stop and validate the board experience manually
5. Add User Story 2 and User Story 3 as incremental value

### Incremental Delivery

1. Complete Setup + Foundational → foundation ready
2. Add User Story 1 → validate manually
3. Add User Story 2 → validate manually
4. Add User Story 3 → validate manually
5. Polish the experience and confirm the app is ready
