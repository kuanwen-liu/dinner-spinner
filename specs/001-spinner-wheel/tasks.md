---

description: "Task list for Dinner Spinner Wheel implementation"
---

# Tasks: Dinner Spinner Wheel

**Input**: Design documents from `/specs/001-spinner-wheel/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are OPTIONAL and NOT included in this task list as they were not explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/` at repository root
- Paths shown below use absolute paths from project root

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and dependency installation

- [x] T001 Install Tailwind CSS dependencies via npm install -D tailwindcss postcss autoprefixer
- [x] T002 Initialize Tailwind configuration via npx tailwindcss init -p
- [x] T003 Configure Tailwind content paths in tailwind.config.js (update content array to include "./index.html" and "./src/**/*.{js,ts,jsx,tsx}")
- [x] T004 Add Tailwind theme extensions in tailwind.config.js (vibrant colors, rounded corners, wheel animation timing)
- [x] T005 Add Tailwind directives to src/index.css (@tailwind base, @tailwind components, @tailwind utilities)
- [x] T006 Install canvas-confetti library via npm install canvas-confetti
- [x] T007 Install canvas-confetti TypeScript types via npm install -D @types/canvas-confetti
- [x] T008 [P] Create src/types/ directory
- [x] T009 [P] Create src/hooks/ directory
- [x] T010 [P] Create src/utils/ directory
- [x] T011 [P] Create src/components/ directory

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T012 Define DinnerOption interface in src/types/index.ts (id: string, name: string, createdAt: number)
- [x] T013 [P] Define WheelState interface in src/types/index.ts (isSpinning: boolean, rotation: number, selectedOption: DinnerOption | null, showResult: boolean)
- [x] T014 [P] Define ValidationResult interface in src/types/index.ts (valid: boolean, error: string | null)
- [x] T015 Create storage constants in src/utils/storage.ts (STORAGE_KEYS.DINNER_OPTIONS, CONSTRAINTS.MAX_OPTIONS, CONSTRAINTS.MAX_NAME_LENGTH, CONSTRAINTS.SPIN_DURATION_MS)
- [x] T016 Implement validateOptionName function in src/utils/storage.ts (check empty, length, duplicates)
- [x] T017 [P] Implement validateOptionsArray function in src/utils/storage.ts (sanitize corrupted LocalStorage data)
- [x] T018 [P] Implement generateOptionId function in src/utils/storage.ts (use crypto.randomUUID or fallback)
- [x] T019 Implement useLocalStorage custom hook in src/hooks/useLocalStorage.ts (handle quota exceeded, security errors, JSON parse errors, return [value, setValue, error])
- [x] T020 Implement calculateWinningSlice function in src/utils/wheelCalculations.ts (modulo-based algorithm, normalize rotation, account for pointer position)

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Manage Dinner Options (Priority: P1) 🎯 MVP

**Goal**: Users can add, view, delete, and persist dinner options to build their list

**Independent Test**: Add options via input, delete them, refresh page to verify persistence. Validate empty string rejection and duplicate prevention.

### Implementation for User Story 1

- [x] T021 [P] [US1] Create OptionList component skeleton in src/components/OptionList.tsx (import React, define props interface, export component)
- [x] T022 [P] [US1] Create DinnerOption type exports in src/types/index.ts (export DinnerOption, ValidationResult)
- [x] T023 [US1] Implement state management in OptionList component (useState for input value, options array via useLocalStorage hook)
- [x] T024 [US1] Implement add option handler in OptionList component (validate name, check duplicates, generate ID and timestamp, update state, clear input)
- [x] T025 [US1] Implement delete option handler in OptionList component (filter by ID, update state)
- [x] T026 [US1] Implement input field UI in OptionList component (text input with Tailwind styling, rounded-lg border, vibrant focus colors)
- [x] T027 [US1] Implement add button UI in OptionList component (submit button with rounded-lg, vibrant background, hover state, disabled when input empty)
- [x] T028 [US1] Implement options list UI in OptionList component (map over options array, display each option with name and delete button)
- [x] T029 [US1] Implement delete button UI in OptionList component (small rounded button with hover effect, confirm deletion)
- [x] T030 [US1] Implement validation error display in OptionList component (show error messages for empty, duplicate, or invalid input)
- [x] T031 [US1] Implement empty state UI in OptionList component (friendly message when no options exist, prompt to add first option)
- [x] T032 [US1] Add form submission handler in OptionList component (handle Enter key press to add option)
- [x] T033 [US1] Integrate OptionList component into App.tsx (import, render with props, manage options state at app level)
- [x] T034 [US1] Apply Tailwind vibrant & playful styling to OptionList (bright colors, rounded corners, smooth transitions for add/delete)

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently. Users can manage their dinner list with persistence.

---

## Phase 4: User Story 2 - Spin the Wheel (Priority: P2)

**Goal**: Users can spin an animated wheel to randomly select a dinner option

**Independent Test**: Pre-populate dinner options, click spin button, verify 3-second animation plays, wheel selects random option, spin button disabled during animation.

### Implementation for User Story 2

- [x] T035 [P] [US2] Create DinnerWheel component skeleton in src/components/DinnerWheel.tsx (import React, define props interface, export component)
- [x] T036 [US2] Implement useWheelSpin custom hook in src/hooks/useWheelSpin.ts (manage rotation state, isSpinning state, calculate winning slice, return { spin, rotation, isSpinning, selectedOption, reset })
- [x] T037 [US2] Implement wheel state management in DinnerWheel component (use useWheelSpin hook, pass options array)
- [x] T038 [US2] Implement spin trigger logic in DinnerWheel component (call spin function from hook, disable during animation)
- [x] T039 [US2] Create wheel SVG structure in DinnerWheel component (SVG circle divided into equal segments based on options count)
- [x] T040 [US2] Implement wheel segment rendering in DinnerWheel component (map options to SVG paths, calculate angles for each slice, apply vibrant colors)
- [x] T041 [US2] Implement wheel text labels in DinnerWheel component (render option names on each segment, rotate text to match segment angle)
- [x] T042 [US2] Implement rotation animation in DinnerWheel component (apply CSS transform rotate(${rotation}deg), transition-transform duration-[3000ms] with cubic-bezier easing)
- [x] T043 [US2] Implement spin button UI in DinnerWheel component (large rounded button, vibrant color, disabled state styling, hover effects)
- [x] T044 [US2] Implement pointer/indicator UI in DinnerWheel component (stationary arrow or triangle at top pointing to winning slice)
- [x] T045 [US2] Add disabled state handling in DinnerWheel component (disable spin button when isSpinning is true or options.length === 0)
- [x] T046 [US2] Implement callback on spin complete in DinnerWheel component (setTimeout for 3000ms, calculate winner, call onSpinComplete prop)
- [x] T047 [US2] Integrate DinnerWheel component into App.tsx (import, render below OptionList, pass options and callbacks)
- [x] T048 [US2] Disable OptionList modifications during spin in App.tsx (pass isSpinning prop to OptionList, disable add/delete buttons)
- [x] T049 [US2] Apply Tailwind vibrant & playful styling to DinnerWheel (bright segment colors, rounded wheel container, smooth rotation transition)

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently. Users can manage options and spin the wheel.

---

## Phase 5: User Story 3 - See the Result (Priority: P3)

**Goal**: Display celebratory modal with confetti announcing the winning dinner option

**Independent Test**: Trigger a spin, verify modal appears after 3 seconds with winning option name, confetti plays, modal can be dismissed, spin again functionality works.

### Implementation for User Story 3

- [ ] T050 [P] [US3] Create ResultModal component skeleton in src/components/ResultModal.tsx (import React, define props interface, export component)
- [ ] T051 [P] [US3] Create ConfettiEffect component skeleton in src/components/ConfettiEffect.tsx (import confetti library, define props interface, export component)
- [ ] T052 [US3] Implement modal visibility logic in ResultModal component (conditional rendering based on isOpen prop)
- [ ] T053 [US3] Implement modal overlay UI in ResultModal component (fixed full-screen overlay with semi-transparent background, click to close)
- [ ] T054 [US3] Implement modal content UI in ResultModal component (centered card with rounded-xl, vibrant background, large winning option name)
- [ ] T055 [US3] Implement close button UI in ResultModal component (X button in corner, rounded with hover effect)
- [ ] T056 [US3] Implement "Spin Again" button UI in ResultModal component (large vibrant button, rounded-lg, triggers new spin and closes modal)
- [ ] T057 [US3] Implement confetti trigger logic in ConfettiEffect component (useEffect watching trigger prop, call confetti() with vibrant colors)
- [ ] T058 [US3] Configure confetti parameters in ConfettiEffect component (particleCount: 100, spread: 70, colors from Tailwind palette)
- [ ] T059 [US3] Integrate ResultModal into App.tsx (import, render with showResult state, pass selectedOption and callbacks)
- [ ] T060 [US3] Integrate ConfettiEffect into ResultModal (render when modal opens, trigger confetti on mount)
- [ ] T061 [US3] Implement modal state management in App.tsx (manage showResult boolean, set to true when spin completes)
- [ ] T062 [US3] Implement close modal handler in App.tsx (reset showResult to false, allow spinning again)
- [ ] T063 [US3] Implement spin again handler in App.tsx (close modal, immediately trigger new spin)
- [ ] T064 [US3] Apply Tailwind vibrant & playful styling to ResultModal (bright colors, large text, celebratory feel, smooth fade-in animation)

**Checkpoint**: All user stories should now be independently functional. Complete dinner spinner experience with list management, spinning animation, and result celebration.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories and final refinements

- [ ] T065 [P] Add TypeScript strict mode enforcement (verify all components and hooks have proper types, no any types)
- [ ] T066 [P] Add accessibility attributes to OptionList (aria-labels for input, buttons, list items, keyboard navigation support)
- [ ] T067 [P] Add accessibility attributes to DinnerWheel (aria-label for spin button, aria-live for status announcements)
- [ ] T068 [P] Add accessibility attributes to ResultModal (aria-modal, aria-labelledby, focus trap, ESC key to close)
- [ ] T069 Implement responsive design for mobile in App.tsx (adjust layout for small screens, stack components vertically)
- [ ] T070 [P] Add loading states to OptionList (visual feedback when saving to LocalStorage)
- [ ] T071 [P] Add error boundary component in src/components/ErrorBoundary.tsx (catch React errors, display friendly message)
- [ ] T072 Wrap App in ErrorBoundary in src/main.tsx (render ErrorBoundary component around App)
- [ ] T073 [P] Optimize wheel rendering performance (use React.memo for DinnerWheel if re-renders are expensive)
- [ ] T074 [P] Add prefers-reduced-motion support (detect system preference, use simpler animations or disable confetti)
- [ ] T075 Run npm run lint and fix all linting errors
- [ ] T076 Run npm run build and verify TypeScript type checking passes with no errors
- [ ] T077 Test application in Chrome, Firefox, Safari (verify cross-browser compatibility)
- [ ] T078 Verify LocalStorage quota handling (test with large option lists, verify error message on quota exceeded)
- [ ] T079 Verify application works in private/incognito mode (test LocalStorage disabled fallback)
- [ ] T080 Manual testing: Complete all acceptance scenarios from spec.md for all three user stories

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-5)**: All depend on Foundational phase completion
  - User Story 1 (Phase 3): Can start after Foundational - No dependencies on other stories
  - User Story 2 (Phase 4): Can start after Foundational - May reference US1 components but independently testable
  - User Story 3 (Phase 5): Can start after Foundational - Integrates with US2 but independently testable
- **Polish (Phase 6)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Reads options from US1 state but independently testable with mock data
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - Displays results from US2 but independently testable with mock spin

### Within Each User Story

- Types and utilities first (can be parallel)
- Hooks before components that use them
- Component skeletons before implementation
- UI structure before styling
- Integration into App.tsx after component is functional
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel (T008-T011)
- All Foundational tasks marked [P] can run in parallel (T013-T014, T017-T018)
- Once Foundational phase completes, user stories CAN be worked on in parallel by different developers
- Within User Story 1: T021-T022 can run in parallel
- Within User Story 2: T035-T036 can run in parallel
- Within User Story 3: T050-T051 can run in parallel
- All Polish tasks marked [P] can run in parallel (T065-T068, T070-T071, T073-T074)

---

## Parallel Example: User Story 1

```bash
# Launch skeleton and types together:
Task T021: Create OptionList component skeleton in src/components/OptionList.tsx
Task T022: Create DinnerOption type exports in src/types/index.ts

# After skeleton complete, implement handlers sequentially:
Task T023: Implement state management in OptionList component
Task T024: Implement add option handler in OptionList component
Task T025: Implement delete option handler in OptionList component

# Then UI elements can be built in sequence or in parallel if different team members:
Task T026-T031: Implement all UI elements (can be divided among developers)
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001-T011)
2. Complete Phase 2: Foundational (T012-T020) - CRITICAL blocking phase
3. Complete Phase 3: User Story 1 (T021-T034)
4. **STOP and VALIDATE**: Test User Story 1 independently
   - Add dinner options
   - Delete dinner options
   - Refresh page to verify persistence
   - Test validation (empty, duplicates)
5. Deploy/demo if ready - delivers value as a dinner list tracker

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP! ✅)
3. Add User Story 2 → Test independently → Deploy/Demo (Now has spinner! 🎡)
4. Add User Story 3 → Test independently → Deploy/Demo (Full experience with celebration! 🎉)
5. Add Polish → Final production-ready version
6. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together (T001-T020)
2. Once Foundational is done:
   - Developer A: User Story 1 (T021-T034)
   - Developer B: User Story 2 (T035-T049) - can use mock data initially
   - Developer C: User Story 3 (T050-T064) - can use mock spin initially
3. Stories complete and integrate independently
4. Team collaborates on Polish (T065-T080)

---

## Notes

- [P] tasks = different files, no dependencies, can run in parallel
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Tests are OPTIONAL and not included (not requested in spec)
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- TypeScript type checking required at build time (constitution requirement)
- ESLint validation required (constitution requirement)
- All UI must use Tailwind utility classes (constitution requirement)
- LocalStorage must handle errors gracefully (constitution requirement)
- All animations must be smooth 200-300ms (constitution requirement)

---

## Task Count Summary

**Total Tasks**: 80

**By Phase**:
- Phase 1 (Setup): 11 tasks
- Phase 2 (Foundational): 9 tasks (BLOCKING)
- Phase 3 (User Story 1 - P1): 14 tasks
- Phase 4 (User Story 2 - P2): 15 tasks
- Phase 5 (User Story 3 - P3): 15 tasks
- Phase 6 (Polish): 16 tasks

**Parallel Opportunities**: 20 tasks marked [P] can run in parallel within their phase

**MVP Scope**: Phases 1-3 (34 tasks) delivers independently testable dinner list manager

**Full Feature**: Phases 1-5 (64 tasks) delivers complete spinner experience

**Production Ready**: All phases (80 tasks) with polish and accessibility

---

**Status**: ✅ Task list complete and ready for execution via `/speckit.implement`
