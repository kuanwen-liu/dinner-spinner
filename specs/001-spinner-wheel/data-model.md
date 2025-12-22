# Data Model: Dinner Spinner Wheel

**Feature**: 001-spinner-wheel
**Date**: 2025-12-22
**Phase**: 1 - Design

## Overview

This document defines the data structures, validation rules, and state transitions for the Dinner Spinner Wheel feature. The application is client-only with LocalStorage persistence, requiring clear entity definitions and state management patterns.

---

## Entities

### DinnerOption

Represents a single dinner choice in the user's list.

**TypeScript Interface**:

```typescript
interface DinnerOption {
  id: string;           // Unique identifier (UUID or timestamp-based)
  name: string;         // Display name (e.g., "Pizza", "Sushi")
  createdAt: number;    // Unix timestamp (milliseconds)
}
```

**Field Specifications**:

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| `id` | string | Required, unique, non-empty | Unique identifier for the option. Generated using `crypto.randomUUID()` or `Date.now()` + random suffix |
| `name` | string | Required, 1-100 characters, unique across list, trimmed | The dinner option name. Case-sensitive uniqueness check. |
| `createdAt` | number | Required, positive integer | Unix timestamp in milliseconds. Used for sorting (newest first or oldest first as needed) |

**Validation Rules**:

1. **Name validation**:
   - MUST NOT be empty after trimming whitespace
   - MUST be between 1-100 characters
   - MUST NOT be a duplicate (case-sensitive comparison)
   - MAY contain special characters and emojis (UTF-8 support)

2. **ID generation**:
   - MUST be unique within the user's list
   - Recommended: `crypto.randomUUID()` for modern browsers
   - Fallback: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

3. **Timestamp**:
   - Auto-generated on creation
   - Immutable after creation
   - Used for display ordering (optional UX enhancement)

**Example**:

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "Pizza",
  "createdAt": 1703260800000
}
```

---

### WheelState

Represents the current state of the spinning wheel animation and selection process.

**TypeScript Interface**:

```typescript
interface WheelState {
  isSpinning: boolean;        // Whether wheel is currently animating
  rotation: number;           // Current rotation in degrees (cumulative)
  selectedOption: DinnerOption | null;  // The winning option (null if not spun yet)
  showResult: boolean;        // Whether result modal is visible
}
```

**State Transitions**:

```
[Idle] → (User clicks "Spin") → [Spinning]
  ↓
  isSpinning: false → true
  rotation: current → current + (5 * 360 + random(0-360))
  selectedOption: previous → null (cleared during spin)
  showResult: false → false

[Spinning] → (3 seconds elapsed) → [ShowResult]
  ↓
  isSpinning: true → false
  rotation: unchanged (final value)
  selectedOption: null → calculated winner
  showResult: false → true

[ShowResult] → (User clicks "Close" or "Spin Again") → [Idle]
  ↓
  isSpinning: false → false
  rotation: unchanged (persistent for visual continuity)
  selectedOption: winner → (preserved for display)
  showResult: true → false
```

**Constraints**:
- `isSpinning` and `showResult` MUST NOT both be true
- `selectedOption` MUST be set before `showResult` becomes true
- `rotation` MUST only increase (never reset, for cumulative visual effect)

---

## Derived Data

### OptionsList

The complete list of dinner options is stored as an array in LocalStorage.

**TypeScript Type**:

```typescript
type DinnerOptionsList = DinnerOption[];
```

**Storage Format**:

```json
{
  "key": "dinnerSpinner:options",
  "value": [
    { "id": "...", "name": "Pizza", "createdAt": 1703260800000 },
    { "id": "...", "name": "Sushi", "createdAt": 1703261000000 }
  ]
}
```

**Constraints**:
- Maximum 50 options (constitutional constraint)
- Minimum 0 options (empty state is valid)
- Array order is preserved (insertion order)

**Operations**:

1. **Add**: Append new option to array, validate uniqueness, save to LocalStorage
2. **Delete**: Filter out option by ID, save to LocalStorage
3. **Load**: Parse from LocalStorage, validate structure, fallback to `[]` on error

---

## Validation Functions

### validateOptionName

```typescript
function validateOptionName(name: string, existingOptions: DinnerOption[]): ValidationResult {
  const trimmedName = name.trim();

  if (trimmedName.length === 0) {
    return { valid: false, error: 'Dinner option cannot be empty' };
  }

  if (trimmedName.length > 100) {
    return { valid: false, error: 'Dinner option must be 100 characters or less' };
  }

  const isDuplicate = existingOptions.some(
    option => option.name === trimmedName
  );

  if (isDuplicate) {
    return { valid: false, error: 'This dinner option already exists' };
  }

  return { valid: true, error: null };
}

interface ValidationResult {
  valid: boolean;
  error: string | null;
}
```

### validateOptionsArray

```typescript
function validateOptionsArray(data: unknown): DinnerOption[] {
  if (!Array.isArray(data)) {
    return [];
  }

  return data.filter((item): item is DinnerOption => {
    return (
      typeof item === 'object' &&
      item !== null &&
      typeof item.id === 'string' &&
      typeof item.name === 'string' &&
      typeof item.createdAt === 'number' &&
      item.id.length > 0 &&
      item.name.length > 0 &&
      item.createdAt > 0
    );
  });
}
```

**Usage**: Called when loading from LocalStorage to sanitize corrupted data.

---

## State Management

### React State Structure

```typescript
// App-level state
const [options, setOptions] = useState<DinnerOption[]>([]);
const [wheelState, setWheelState] = useState<WheelState>({
  isSpinning: false,
  rotation: 0,
  selectedOption: null,
  showResult: false,
});
```

### Custom Hooks

**useLocalStorage**:
- Manages synchronization between React state and LocalStorage
- Handles errors gracefully (quota exceeded, security errors)
- Returns `[value, setValue]` tuple similar to `useState`

**useWheelSpin**:
- Encapsulates wheel rotation logic
- Calculates final rotation and winning option
- Manages timing for 3-second animation
- Returns `{ spin, isSpinning, selectedOption }` interface

---

## Storage Schema

### LocalStorage Keys

```typescript
const STORAGE_KEYS = {
  DINNER_OPTIONS: 'dinnerSpinner:options',
} as const;
```

**Naming Convention**: `dinnerSpinner:{entityName}` for namespacing and avoiding conflicts with other apps.

### Persistence Strategy

**On Add**:
1. Validate new option name
2. Generate unique ID and timestamp
3. Append to options array
4. Save entire array to LocalStorage

**On Delete**:
1. Filter options array by ID
2. Save updated array to LocalStorage

**On Load** (app initialization):
1. Read from LocalStorage
2. Parse JSON
3. Validate array structure
4. Sanitize invalid entries
5. Use fallback `[]` if parsing fails

**Error Handling**:
- Quota exceeded: Notify user, keep in-memory state
- Security error: Warn about no persistence, continue with session-only mode
- Corrupted data: Log error, reset to empty array

---

## Constraints Summary

| Constraint | Value | Source |
|------------|-------|--------|
| Max options | 50 | Constitution + Spec (wheel readability) |
| Name length | 1-100 characters | Data model (UI + validation) |
| Uniqueness | Case-sensitive | FR-003 (prevent duplicates) |
| Storage key | `dinnerSpinner:options` | Constitution III (naming convention) |
| ID format | UUID or timestamp-based | Data model (uniqueness guarantee) |

---

## Migration & Versioning

**Current Version**: 1.0 (initial implementation)

**Future Considerations**:
- If data structure changes, implement version field in storage
- Provide migration functions for upgrading old data
- Example: `{ version: 1, data: [...] }`

**Not Needed for MVP**: Schema versioning deferred until data structure changes are required.

---

## Component Data Flow

```
┌─────────────────┐
│  LocalStorage   │
│  (persistence)  │
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│ useLocalStorage │ ← Load on mount, save on change
│     (hook)      │
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│   App State     │ ← options: DinnerOption[]
│  (React state)  │   wheelState: WheelState
└────┬─────┬──────┘
     │     │
     │     ↓
     │  ┌──────────────┐
     │  │ DinnerWheel  │ ← Read options for display
     │  │ (component)  │   Read wheelState for rotation
     │  └──────────────┘
     │
     ↓
  ┌──────────────┐
  │ OptionList   │ ← Add/delete options
  │ (component)  │   Update options state
  └──────────────┘
```

---

## Testing Considerations

**Unit Tests** (if implemented):
- `validateOptionName`: Test empty, too long, duplicate cases
- `validateOptionsArray`: Test corrupted data, valid data, edge cases
- ID generation: Test uniqueness across many generations

**Integration Tests**:
- Add option → verify in LocalStorage
- Delete option → verify removed from LocalStorage
- Reload page → verify options persist

**Manual Testing**:
- Add 50 options → verify max limit enforced
- Add duplicate → verify error message
- Spin with 1 option → verify always selects that option
- Spin with 20 options → verify random distribution over multiple spins

---

**Status**: Data model complete. Ready for contract definition.
