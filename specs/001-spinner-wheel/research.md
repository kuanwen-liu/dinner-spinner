# Research: Dinner Spinner Wheel

**Feature**: 001-spinner-wheel
**Date**: 2025-12-22
**Phase**: 0 - Technical Research

## Overview

This document consolidates research findings for implementing the Dinner Spinner Wheel feature. Each section addresses technical decisions, best practices, and implementation patterns required for the plan.

---

## 1. Tailwind CSS Installation & Configuration

### Decision: Install Tailwind CSS 3.x with PostCSS

**Installation Steps**:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

**Configuration** (`tailwind.config.js`):

```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Vibrant, playful palette
        primary: {
          50: '#fef2f2',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
        },
        // Additional vibrant colors for wheel segments
      },
      animation: {
        'spin-wheel': 'spin 3s cubic-bezier(0.17, 0.67, 0.12, 0.99)',
      },
    },
  },
  plugins: [],
}
```

**CSS Setup** (`src/index.css`):

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

**Rationale**:
- Tailwind CSS is mandated by the constitution (Principle I)
- PostCSS integration is standard for Vite projects
- Tailwind 3.x is the current stable version with excellent React support
- JIT (Just-In-Time) compiler ensures fast builds and small bundle sizes

**Alternatives Considered**:
- Inline styles: Rejected (violates constitution, no design system)
- CSS Modules: Rejected (less aligned with constitutional mandate for Tailwind utilities)

---

## 2. Animation Library: Framer Motion vs CSS Transitions

### Decision: Use CSS Transforms + Transitions (Primary) with canvas-confetti for celebration

**Rationale**:

**CSS Transforms/Transitions**:
- **Performance**: Hardware-accelerated, 60fps on modern browsers
- **Simplicity**: No external dependency for core wheel rotation
- **Control**: Precise control over cubic-bezier easing for natural deceleration
- **Bundle Size**: Zero additional JavaScript overhead
- **Implementation**: `transform: rotate(${degrees}deg)` with `transition: transform 3s cubic-bezier(...)`

**Framer Motion Consideration**:
- **Pros**: Declarative animations, spring physics, gesture support
- **Cons**: 50kb+ bundle size, overkill for single rotation animation
- **Decision**: NOT needed for MVP. CSS transitions are sufficient for wheel rotation.

**Recommended Easing**:
- `cubic-bezier(0.17, 0.67, 0.12, 0.99)` - Ease-out with deceleration
- Simulates physical wheel losing momentum
- 3-second duration per spec requirement

**Example Implementation**:

```tsx
const [rotation, setRotation] = useState(0);
const [isSpinning, setIsSpinning] = useState(false);

const spin = () => {
  const spins = 5; // Full rotations
  const randomDegrees = Math.random() * 360;
  const totalRotation = spins * 360 + randomDegrees;

  setRotation(prev => prev + totalRotation);
  setIsSpinning(true);

  setTimeout(() => setIsSpinning(false), 3000);
};

// CSS
<div
  style={{ transform: `rotate(${rotation}deg)` }}
  className="transition-transform duration-[3000ms] ease-[cubic-bezier(0.17,0.67,0.12,0.99)]"
/>
```

**Alternatives Considered**:
- Framer Motion: Rejected (unnecessary complexity and bundle size)
- React Spring: Rejected (similar overhead concerns)
- GSAP: Rejected (commercial licensing for some features, overkill)
- Canvas/WebGL animation: Rejected (overengineering for DOM-based wheel)

---

## 3. canvas-confetti Library Integration

### Decision: Use canvas-confetti 1.9.x for celebration effect

**Installation**:

```bash
npm install canvas-confetti
npm install -D @types/canvas-confetti
```

**Implementation Pattern**:

```tsx
import confetti from 'canvas-confetti';

const celebrateWinner = () => {
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6'],
  });
};
```

**Rationale**:
- Lightweight (8kb gzipped)
- Zero dependencies
- Canvas-based (hardware accelerated)
- Aligns with "vibrant & playful" UI principle
- TypeScript support via @types package

**Best Practices**:
- Trigger confetti AFTER result modal appears (visual hierarchy)
- Use vibrant Tailwind palette colors for consistency
- Consider reduced motion preferences (prefers-reduced-motion CSS)
- Clean up canvas element on component unmount

**Alternatives Considered**:
- react-confetti: Rejected (React wrapper adds unnecessary abstraction)
- Custom canvas implementation: Rejected (reinventing wheel, time-consuming)
- CSS-only animation: Rejected (insufficient for realistic confetti physics)

---

## 4. LocalStorage Error Handling Patterns

### Decision: Implement robust error handling with fallback strategies

**Error Scenarios**:

1. **QuotaExceededError**: Storage full (typically 5-10MB limit)
2. **SecurityError**: LocalStorage disabled (private browsing, security policies)
3. **Corrupted Data**: Invalid JSON in stored data
4. **Browser Incompatibility**: Older browsers without LocalStorage support

**Implementation Pattern**:

```tsx
const STORAGE_KEY = 'dinnerSpinner:options';

function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error('Failed to load from localStorage:', error);
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        // Quota exceeded - notify user
        console.error('LocalStorage quota exceeded');
        // Optionally: attempt cleanup or show user error
      } else if (error instanceof DOMException && error.name === 'SecurityError') {
        // LocalStorage disabled
        console.warn('LocalStorage unavailable - data will not persist');
      } else {
        console.error('Failed to save to localStorage:', error);
      }
      // Fallback: keep in-memory state only
    }
  };

  return [storedValue, setValue] as const;
}
```

**Key Constants** (`src/utils/storage.ts`):

```tsx
export const STORAGE_KEYS = {
  DINNER_OPTIONS: 'dinnerSpinner:options',
} as const;

export const MAX_OPTIONS = 50; // Constitutional constraint
```

**Validation Strategy**:
- Parse JSON with try-catch
- Validate array structure and content types
- Sanitize data (remove invalid entries)
- Reset to default on unrecoverable corruption

**User Communication**:
- Toast notification for storage errors
- Graceful degradation (session-only mode)
- Clear messaging about data persistence status

**Rationale**:
- Constitution mandates graceful error handling (Principle III)
- LocalStorage is synchronous - must handle blocking operations carefully
- User experience priority: never crash, always provide feedback

---

## 5. Wheel Rotation Mathematics

### Decision: Calculate winning slice using normalized rotation angles

**Problem**:
- Wheel rotates multiple times + random degrees
- Need to map final rotation angle → which slice "wins"
- Account for rotation direction and pointer position

**Algorithm**:

```tsx
function calculateWinningSlice(
  finalRotationDegrees: number,
  numberOfOptions: number,
  pointerPositionDegrees: number = 0 // Pointer at top = 0°
): number {
  // Normalize rotation to 0-360 range
  const normalizedRotation = finalRotationDegrees % 360;

  // Calculate degrees per slice
  const degreesPerSlice = 360 / numberOfOptions;

  // Adjust for pointer position (typically at top, 0° or 270°)
  const adjustedRotation = (360 - normalizedRotation + pointerPositionDegrees) % 360;

  // Find which slice the pointer is on
  const winningIndex = Math.floor(adjustedRotation / degreesPerSlice);

  return winningIndex;
}
```

**Visual Explanation**:
- Wheel rotates clockwise
- Pointer is stationary (e.g., arrow at top)
- After rotation stops, calculate which slice is under the pointer
- Slice 0 starts at 0°, Slice 1 at (360/n)°, etc.

**Edge Cases**:
- Single option: Always returns index 0
- Boundary alignment: Use `Math.floor` for consistent rounding
- Negative rotations: Modulo handles wrapping

**Testing Strategy**:
- Unit tests with known rotations and expected winners
- Visual validation: manual testing with visible pointer and indices

**Rationale**:
- Mathematical correctness ensures fair random selection
- Predictable algorithm enables testing and debugging
- Clear separation of concerns (rotation logic vs UI rendering)

---

## 6. React 19.2 Compatibility

### Decision: React 19.2 is compatible with all chosen libraries

**Verification**:

**canvas-confetti**: ✅ Compatible
- Framework-agnostic (pure JS)
- No React-specific APIs
- Tested with React 18+ and 19

**Tailwind CSS**: ✅ Compatible
- Build-time utility generation
- No runtime React dependencies
- JIT compiler works with any React version

**TypeScript 5.9**: ✅ Compatible
- React 19.2 includes official TypeScript definitions
- Full type safety for hooks and components
- No conflicts with chosen dependencies

**LocalStorage API**: ✅ Browser-native
- No framework dependency
- Standard Web API
- Full support in all target browsers

**CSS Transitions**: ✅ Compatible
- Browser-native feature
- React manages className changes
- No React version constraints

**Conclusion**: All chosen technologies are compatible with React 19.2. No migration or compatibility issues expected.

---

## Summary of Technical Decisions

| Aspect | Decision | Rationale |
|--------|----------|-----------|
| **Styling** | Tailwind CSS 3.x | Constitutional mandate, utility-first, JIT compilation |
| **Wheel Animation** | CSS Transforms + Transitions | Performant, zero dependencies, simple implementation |
| **Confetti** | canvas-confetti 1.9.x | Lightweight, hardware-accelerated, playful aesthetic |
| **Storage Hook** | Custom useLocalStorage | Robust error handling, type-safe, reusable |
| **Rotation Math** | Modulo-based calculation | Accurate, testable, handles edge cases |
| **Animation Library** | NOT using Framer Motion | Unnecessary complexity for single rotation use case |

---

## Dependencies to Install

```bash
# Styling
npm install -D tailwindcss postcss autoprefixer

# Confetti effect
npm install canvas-confetti
npm install -D @types/canvas-confetti
```

**Total Additional Bundle Size** (production, gzipped):
- Tailwind CSS: ~10kb (purged, with custom utilities)
- canvas-confetti: ~8kb
- **Total**: ~18kb additional (acceptable for feature value)

---

## Open Questions Resolved

1. **Animation library choice**: CSS Transitions (no external library needed)
2. **Tailwind configuration**: Standard Vite + PostCSS setup
3. **LocalStorage errors**: Comprehensive try-catch with fallback strategies
4. **Rotation calculations**: Modulo-based algorithm with pointer adjustment
5. **React 19 compatibility**: All libraries verified compatible

**Status**: All technical clarifications resolved. Ready for Phase 1 design.
