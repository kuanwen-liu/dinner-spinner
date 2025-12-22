<!--
  Sync Impact Report
  ==================
  Version: 0.0.0 → 1.0.0
  Bump Rationale: MAJOR - Initial constitution ratification establishing core principles

  Modified Principles:
  - NEW: I. React + Vite Framework
  - NEW: II. State Management with Hooks
  - NEW: III. LocalStorage Persistence
  - NEW: IV. Vibrant & Playful UI

  Added Sections:
  - Core Principles (4 principles)
  - Development Workflow
  - Governance

  Templates Status:
  ✅ plan-template.md - Aligned (constitution check section compatible)
  ✅ spec-template.md - Aligned (no conflicts with principles)
  ✅ tasks-template.md - Aligned (task structure supports all principles)

  Follow-up TODOs: None
-->

# Dinner Spinner Constitution

## Core Principles

### I. React + Vite Framework

The Dinner Spinner application MUST be built using React as the UI library and Vite as the build tool. Tailwind CSS MUST be used for all styling to ensure consistent, utility-first design patterns.

**Rationale**: React provides a component-based architecture ideal for interactive UIs. Vite offers fast development with Hot Module Replacement (HMR). Tailwind CSS ensures rapid UI development with consistent design tokens and responsive utilities.

**Rules**:
- All UI components MUST be React functional components
- Styling MUST use Tailwind utility classes (no inline styles or separate CSS files unless absolutely necessary)
- Vite configuration MUST be used for build and development tooling
- TypeScript MUST be used for type safety across all components

### II. State Management with Hooks

State management MUST be handled using React Hooks (useState, useEffect, and custom hooks as needed). No external state management libraries (Redux, MobX, Zustand, etc.) should be introduced unless the application complexity demonstrates clear need.

**Rationale**: React Hooks provide sufficient state management capabilities for the Dinner Spinner's scope. This keeps the dependency footprint small, reduces complexity, and maintains code that is easier to understand and maintain.

**Rules**:
- Component state MUST use useState for local state
- Side effects MUST use useEffect (data fetching, subscriptions, manual DOM changes)
- Complex state logic MAY be extracted into custom hooks for reusability
- Prop drilling beyond 2 levels MUST trigger consideration of Context API or custom hooks
- State updates MUST follow React's immutability principles

### III. LocalStorage Persistence

User data (restaurant lists, preferences, etc.) MUST be persisted to browser LocalStorage to ensure data survives page refreshes and browser sessions. The application MUST handle LocalStorage read/write operations gracefully with appropriate error handling.

**Rationale**: LocalStorage provides simple, synchronous client-side storage without requiring backend infrastructure. This keeps the application self-contained and immediately functional for users.

**Rules**:
- All persistent user data MUST be stored in LocalStorage
- LocalStorage operations MUST include try-catch blocks to handle quota exceeded errors
- Data MUST be serialized/deserialized using JSON.stringify/JSON.parse
- LocalStorage keys MUST follow a consistent naming convention (e.g., `dinnerSpinner:restaurants`)
- Application MUST handle missing or corrupted LocalStorage data gracefully (reset to defaults)
- Sensitive data MUST NOT be stored in LocalStorage (if authentication is added later, use secure alternatives)

### IV. Vibrant & Playful UI

The user interface MUST be vibrant and playful, using bright colors, rounded corners, and smooth CSS transitions to create an engaging, fun experience. The design should feel modern and approachable.

**Rationale**: The Dinner Spinner is a casual, decision-making tool meant to make choosing dinner fun and easy. A vibrant, playful UI reinforces the lighthearted nature of the application and improves user engagement.

**Rules**:
- Colors MUST use vibrant, high-saturation palette (leverage Tailwind's color system)
- UI elements (buttons, cards, containers) MUST use rounded corners (Tailwind: `rounded-lg`, `rounded-xl`, etc.)
- Interactive elements MUST include smooth transitions (Tailwind: `transition-all`, `duration-300`, etc.)
- Hover states MUST be visually distinct with color/scale changes
- Animations MUST feel snappy but not jarring (prefer 200-300ms durations)
- Typography MUST be clear and readable while maintaining playful character
- Empty states and loading states MUST maintain the playful aesthetic

## Development Workflow

### Code Quality Standards

- All code MUST pass TypeScript type checking (`npm run build` with no errors)
- All code MUST pass ESLint validation (`npm run lint` with no errors)
- Components SHOULD be small, focused, and reusable where appropriate (avoid premature abstraction)
- File and folder naming MUST follow React conventions (PascalCase for components, camelCase for utilities)

### Testing Philosophy

- Testing is OPTIONAL unless explicitly requested in feature specifications
- When tests are required, they MUST be written BEFORE implementation (TDD approach)
- Tests MUST focus on user-facing behavior, not implementation details
- Integration tests are preferred over unit tests for UI components

### Commit Standards

- Commits MUST be atomic and focused on a single concern
- Commit messages SHOULD follow conventional commits format when possible (feat:, fix:, docs:, etc.)
- Breaking changes MUST be clearly documented in commit messages

## Governance

### Amendment Process

This constitution supersedes all other development practices for the Dinner Spinner project. Amendments to this constitution require:

1. Clear documentation of the reason for the amendment
2. Version bump following semantic versioning:
   - **MAJOR**: Removal or fundamental redefinition of a core principle
   - **MINOR**: Addition of new principle or significant expansion of existing guidance
   - **PATCH**: Clarifications, wording improvements, non-semantic refinements
3. Update to the Sync Impact Report at the top of this document
4. Propagation of changes to dependent templates (plan-template.md, spec-template.md, tasks-template.md)

### Compliance

- All feature specifications MUST reference this constitution
- All implementation plans MUST include a "Constitution Check" section verifying alignment with these principles
- Deviations from constitutional principles MUST be explicitly justified in the "Complexity Tracking" section of plan.md
- Code reviews MUST verify constitutional compliance

### Simplicity Principle

Complexity MUST be justified. Before introducing new patterns, abstractions, or dependencies:

1. Document the specific problem being solved
2. Explain why simpler alternatives are insufficient
3. Record the decision in the appropriate design document

**Version**: 1.0.0 | **Ratified**: 2025-12-22 | **Last Amended**: 2025-12-22
