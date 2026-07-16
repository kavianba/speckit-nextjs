# Research: Goal Tracking Web App

## Decision: Theme and styling approach

**Decision**: Use Tailwind CSS with custom theme tokens defined through `@theme` in the global stylesheet for the pastel light palette.

**Rationale**: This keeps styling aligned with the existing Tailwind setup, avoids extra styling dependencies, and supports a polished but lightweight visual system.

**Alternatives considered**: Plain CSS modules or a separate design system package. Tailwind with `@theme` was preferred because it fits the project’s existing stack and keeps styling concise.

## Decision: Data persistence

**Decision**: Persist goals in browser `localStorage` through a small helper module.

**Rationale**: The feature is a single-user MVP, and localStorage provides simple persistence without introducing a backend or extra dependency.

**Alternatives considered**: Server-side persistence or a database. These were rejected because the requirement is local and lightweight and the constitution favors minimal dependencies.

## Decision: UI component approach

**Decision**: Use shadcn-style UI primitives where appropriate for the modal, button, checkbox, and card surfaces, while keeping the overall layout simple.

**Rationale**: This satisfies the requested UI component approach without overcomplicating the app.

**Alternatives considered**: Building all controls from scratch. The chosen approach reduces boilerplate and keeps the UI consistent.

## Decision: Date handling

**Decision**: Use `date-fns` for date formatting and countdown calculations.

**Rationale**: `date-fns` is a lightweight library that fits the requested dependency and makes date handling more explicit than manual string logic.

**Alternatives considered**: Native `Date` formatting only. The selected approach is clearer and less error-prone.
