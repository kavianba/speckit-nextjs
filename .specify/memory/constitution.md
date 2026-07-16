<!--
Sync Impact Report
- Version change: 0.0.0 → 1.0.0
- Modified principles: Added four new principles for Clean Code, Simple UX, Responsive Design, and Minimal Dependencies
- Added sections: Project Constraints, Development Workflow
- Removed sections: None
- Templates requiring updates: ✅ .specify/templates/plan-template.md, ✅ .specify/templates/spec-template.md, ✅ .specify/templates/tasks-template.md
- Follow-up TODOs: None
-->

# Speckit Next.js Constitution

## Core Principles

### I. Clean Code
All implementation MUST prioritize readable, maintainable, and well-structured code. Components, functions, and data flow MUST be understandable without unnecessary abstraction, and naming MUST be explicit enough for another contributor to follow the intent quickly. Complexity MUST be justified by product need and avoided when a simpler approach is sufficient.

### II. Simple UX
User experience MUST be straightforward, intuitive, and focused on the primary task. Interfaces MUST use clear labels, visible feedback, and minimal steps to complete common actions. Feature additions MUST NOT introduce unnecessary friction, hidden states, or confusing navigation.

### III. Responsive Design
Every user-facing experience MUST work effectively across mobile, tablet, and desktop sizes. Layouts MUST adapt gracefully to available space, content MUST remain legible, and interactive targets MUST remain usable at smaller viewports. Responsive behavior MUST be handled in the UI layer rather than by adding brittle workarounds.

### IV. Minimal Dependencies
The project MUST use the smallest set of dependencies that satisfies the requirement. New packages MUST be introduced only when they provide clear value, and existing dependencies MUST be preferred over adding alternatives. Dependency changes MUST preserve the current stack and avoid unnecessary package churn.

## Project Constraints

This project MUST remain aligned with the stack declared in package.json:
- Next.js MUST remain at the version pinned in package.json (currently 16.2.10).
- React MUST remain at the version pinned in package.json (currently 19.2.4).
- Tailwind CSS MUST remain at the version declared in package.json (currently 4.x as installed).

No unit tests, integration tests, or end-to-end tests are permitted for any feature, fix, or refactor. This prohibition overrides any default testing guidance in other templates, workflows, or implementation instructions. Validation MUST be done through direct inspection, local runtime checks, and manual review.

## Development Workflow

Implementation MUST prefer direct, small, and reviewable changes over speculative architecture. Changes MUST be made incrementally, with each step leaving the app in a working state. When a requirement cannot be satisfied within these principles, the team MUST either simplify the requirement or document the exception explicitly before proceeding.

## Governance

This constitution supersedes conflicting project practices. Any amendment MUST be documented here, dated, and reviewed before implementation proceeds. Changes that alter the stack constraints, the no-testing rule, or the core principles MUST be approved before they are applied. Compliance review MUST confirm that work remains aligned with the stated principles, stack constraints, and the no-testing rule.

**Version**: 1.0.0 | **Ratified**: 2026-07-16 | **Last Amended**: 2026-07-16
