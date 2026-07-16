# Implementation Plan: Goal Tracking Web App

**Branch**: `001-goal-tracking-app` | **Date**: 2026-07-16 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/001-goal-tracking-app/spec.md`

## Summary

Build a single-page “doit” experience in the existing Next.js app with a two-column goal board, a modal-based goal creation flow, deadline-based urgency highlighting, and local persistence in the browser. The UI will use Tailwind CSS with custom theme tokens via `@theme`, shadcn UI components for common primitives, and `date-fns` for date formatting and countdown display.

## Technical Context

**Language/Version**: TypeScript with Next.js 16.2.10 and React 19.2.4

**Primary Dependencies**: Next.js, React, Tailwind CSS 4.x, shadcn/ui-style components, date-fns, localStorage APIs

**Storage**: Browser localStorage for goal persistence across refreshes and sessions

**Testing**: Prohibited by constitution; no unit, integration, or end-to-end tests. Manual verification only.

**Target Platform**: Modern web browsers on desktop and mobile

**Project Type**: Web application

**Performance Goals**: Fast first render and responsive interactions for a small local dataset of goals

**Constraints**: Must remain aligned with the existing Next.js/React/Tailwind versions, keep dependencies minimal, and avoid test scaffolding

**Scale/Scope**: Single-page MVP with a modest number of goals and no backend or authentication layer

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- Pass: The design stays aligned with the constitution’s clean-code, simple-UX, responsive-design, and minimal-dependency principles.
- Pass: The solution uses the existing Next.js, React, and Tailwind stack without introducing testing infrastructure.
- Pass: UI changes will be implemented with lightweight, reviewable components and manual validation instead of automated tests.

## Project Structure

### Documentation (this feature)

```text
specs/001-goal-tracking-app/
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
├── globals.css
└── layout.tsx

components/
├── goal-board.tsx
├── goal-form-modal.tsx
├── ui/

lib/
├── goals.ts
└── storage.ts

types/
└── goal.ts
```

**Structure Decision**: A single Next.js app-router page will host the goal board, with dedicated UI components for the modal and board layout. Goal state will live in lightweight client-side module helpers and be stored through a small localStorage wrapper.

## Complexity Tracking

No constitution violations require exceptions.
