# Feature Specification: Goal Tracking Web App

**Feature Branch**: `001-goal-tracking-app`

**Created**: 2026-07-16

**Status**: Draft

**Input**: User description: "initial page setup - this application should be a goal tracking web app called 'doit'. There should be two columns - a left one where current goals are shown, along with how many days left the user has to achieve the goal, and a right one where completed goals are. Eash goal can be 'checked` using a checkbox and then either moved to the completed column or permanently deleted. To add new goals, a user can click on a button to open a new goal form in a modal (title and end date fields). Goals reaching their end date within 3 days are highlighted. Let's use a modern light theme with fun pastel colours."

## User Scenarios & Validation *(mandatory)*

### User Story 1 - View and manage active goals (Priority: P1)

A user opens the app and immediately sees the two-column layout with current goals on the left and completed goals on the right. The user can understand what remains to be done, how much time is left, and what has already been completed.

**Why this priority**: This is the core value of the app and the main experience the user will return to repeatedly.

**Independent Validation**: A user can open the app, review the goal lists, and understand their current progress without needing any other workflow.

**Acceptance Scenarios**:

1. **Given** the app is loaded, **When** the user views the page, **Then** they see a left column for active goals and a right column for completed goals.
2. **Given** a goal has an end date, **When** the page is displayed, **Then** the number of days remaining is shown for that goal.
3. **Given** a goal is near its deadline, **When** the page is displayed, **Then** the goal is visually highlighted if the deadline is within 3 days.

---

### User Story 2 - Add a new goal (Priority: P2)

A user can create a new goal from a button that opens a modal form with a title and end date. Every new goal must include an end date so the countdown and urgency highlighting remain meaningful. Once submitted, the new goal appears in the active goals column.

**Why this priority**: Goal creation is essential to the app's usefulness, but it builds on the core view experience.

**Independent Validation**: A user can open the modal, add a goal, and see it appear in the active goals list without needing any other action.

**Acceptance Scenarios**:

1. **Given** the user wants to add a new goal, **When** they click the add button, **Then** a modal opens with fields for title and end date.
2. **Given** the user submits a valid goal form, **When** the form is accepted, **Then** the new goal appears in the active goals column.
3. **Given** the user cancels the modal, **When** they close it, **Then** no new goal is created.

---

### User Story 3 - Complete or remove goals (Priority: P2)

A user can mark a goal as checked and then either move it to the completed goals column or permanently delete it. This allows the user to keep the list accurate as goals are completed or abandoned.

**Why this priority**: This gives the user control over how they track progress and helps the app feel practical and lightweight.

**Independent Validation**: A user can select a goal, move it to completion or delete it, and observe the change in the relevant column.

**Acceptance Scenarios**:

1. **Given** a goal is active, **When** the user checks it, **Then** they can choose to move it to completed goals or delete it permanently.
2. **Given** a goal is moved to completed, **When** the action is confirmed, **Then** it appears in the completed goals column and no longer appears in active goals.
3. **Given** a goal is deleted, **When** the action is confirmed, **Then** it is removed from the interface entirely.

---

### Edge Cases

- What happens when a user tries to submit a goal without an end date?
- How should the app handle a goal that is already past its end date?
- What happens when a user submits an incomplete goal form?
- How should the app communicate success or validation feedback after a goal is added, completed, or deleted?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST present a two-column layout with active goals on the left and completed goals on the right.
- **FR-002**: The system MUST show the number of days remaining for each active goal based on its end date.
- **FR-003**: The system MUST visually highlight active goals when their end date is within 3 days.
- **FR-004**: The system MUST allow a user to add a new goal through a modal form with a title and end date, and every new goal MUST include an end date.
- **FR-005**: The system MUST allow a user to mark an active goal as checked and then either move it to completed goals or permanently delete it.
- **FR-006**: The system MUST display completed goals in a separate section without duplicating them in the active goals list.
- **FR-007**: The system MUST use a modern light theme with approachable pastel colours throughout the interface.
- **FR-008**: The system MUST provide clear feedback when a goal is added, completed, or deleted, including visible validation or success messaging for the action taken.

### Key Entities

- **Goal**: Represents a user-defined objective with a title, a required end date, a status of active or completed, and a reminder state based on its proximity to the deadline.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can add, review, complete, and remove a goal in under 2 minutes on first use.
- **SC-002**: At least 90% of first-time users can complete the primary goal-management flow without assistance.
- **SC-003**: Users can identify urgent goals within 3 seconds of viewing the page.
- **SC-004**: The interface is considered clear and pleasant by users during a short usability review.

## Assumptions

- Users are interacting with the app on a modern browser and expect quick, intuitive feedback.
- The initial version focuses on a single-user experience rather than multi-user collaboration.
- Goal data is expected to be available during the session and can be managed without complex account features.
