# Implementation Plan: Goal Reordering

**Branch**: `002-goal-reordering` | **Date**: 2026-07-16 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/002-goal-reordering/spec.md`

## Summary

Add drag-and-drop reordering for the active goals list only. The feature will preserve the user’s chosen order in the existing client-side goal state and persist it through the current localStorage helpers. The interaction will remain lightweight, use the app’s existing card-based UI, and avoid introducing any new dependencies.

## Technical Context

**Language/Version**: TypeScript with Next.js 16.2.10 and React 19.2.4

**Primary Dependencies**: Next.js, React, Tailwind CSS 4.x, date-fns, existing shadcn-style UI primitives

**Storage**: Browser localStorage for persistent goal order across refreshes and sessions

**Testing**: Prohibited by constitution; no unit, integration, or end-to-end tests. Manual verification only.

**Target Platform**: Modern web browsers on desktop and mobile

**Project Type**: Web application

**Performance Goals**: Immediate visual updates for a small local list of active goals

**Constraints**: Must stay within the current stack, avoid adding new packages, and keep the reordering flow focused on active goals only.

**Scale/Scope**: A single-page MVP that supports reordering a modest list of active goals without any backend or account layer.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- Pass: The design stays aligned with the constitution’s clean-code, simple-UX, responsive-design, and minimal-dependency principles.
- Pass: The solution uses the existing Next.js, React, and Tailwind stack without introducing testing infrastructure or unnecessary dependencies.
- Pass: The UI change will be implemented through a small, reviewable addition to the existing goal board and storage helpers.

## Project Structure

### Documentation (this feature)

```text
specs/002-goal-reordering/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
└── tasks.md
```

### Source Code (repository root)

```text
app/
├── page.tsx
└── globals.css

components/
├── goal-board.tsx
├── goal-form-modal.tsx
└── ui/

lib/
├── goals.ts
└── storage.ts

types/
└── goal.ts
```

**Structure Decision**: The reordering experience will be implemented in the existing client-side page and goal board component. Goal ordering will be handled by extending the current goal state helpers so the app can persist the new sequence without adding a new architecture layer.

## Complexity Tracking

No constitution violations require exceptions.
