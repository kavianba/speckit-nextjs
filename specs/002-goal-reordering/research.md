# Research: Goal Reordering

## Decision: Use native drag-and-drop interactions

**Decision**: Implement reordering with native HTML5 drag-and-drop behavior rather than adding a third-party library.

**Rationale**: The requirement is straightforward, the app already uses a lightweight client-side structure, and native drag-and-drop avoids unnecessary dependency overhead while keeping the interaction intuitive.

**Alternatives considered**: Adding a drag-and-drop package such as `dnd-kit` or `react-beautiful-dnd`. The native approach was preferred because it is simpler and fits the project’s minimal-dependency principle.

## Decision: Persist order through the existing goal array

**Decision**: Preserve the user’s preferred order by storing the active goals in the same array order that is rendered, and persist that order through the existing localStorage helpers.

**Rationale**: The current app already manages goals as an array and saves them to storage. Reordering can be implemented by reordering that array, which keeps the solution small and consistent with the existing code.

**Alternatives considered**: Adding a separate sort-order field per goal. The array-based approach was chosen because it avoids extra data shape complexity and directly reflects the list order.

## Decision: Limit the feature to active goals only

**Decision**: Reordering applies only to the active goals list; completed goals stay in the completed section and are not part of the reordering interaction.

**Rationale**: This matches the clarified scope and keeps the interaction focused on the user’s current priorities.

**Alternatives considered**: Reordering both active and completed goals. The chosen scope keeps the feature simpler and avoids mixing two different user states.

## Decision: Provide clear visual feedback during dragging

**Decision**: Add a simple drag state and drop-target feedback so the user can see where a goal will be inserted.

**Rationale**: A visible interaction state improves clarity and makes the reorder action feel deliberate and predictable.

**Alternatives considered**: Silent reordering with no feedback. The chosen approach supports a smoother and more intuitive experience.
