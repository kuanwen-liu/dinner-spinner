# dinner-spinner Development Guidelines

Auto-generated from all feature plans. Last updated: 2025-12-22

## Active Technologies

- **TypeScript 5.9** - Strict mode enabled, no `any` types
- **React 19.2** - Functional components with hooks
- **Vite 7.2** - Fast development and build tool
- **Tailwind CSS v4** - Utility-first CSS with custom theme
- **canvas-confetti** - Celebration animations
- **ESLint** - Code quality and linting
- **PostCSS** - CSS processing with Tailwind

## Project Structure

```text
dinner-spinner/
├── public/              # Static assets
│   └── favicon.svg      # App favicon
├── src/
│   ├── components/      # React components
│   │   ├── OptionList.tsx
│   │   ├── DinnerWheel.tsx
│   │   ├── ResultModal.tsx
│   │   ├── ConfettiEffect.tsx
│   │   └── ErrorBoundary.tsx
│   ├── hooks/           # Custom React hooks
│   │   ├── useLocalStorage.ts
│   │   └── useWheelSpin.ts
│   ├── utils/           # Utility functions
│   │   ├── storage.ts
│   │   └── wheelCalculations.ts
│   ├── types/           # TypeScript types
│   │   └── index.ts
│   ├── App.tsx          # Main app component
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── specs/               # Feature specifications
│   └── 001-spinner-wheel/
└── dist/                # Build output (generated)
```

## Development Commands

```bash
# Development
npm run dev              # Start dev server (localhost:5173)

# Quality Checks
npm run lint             # Run ESLint
npm run build            # Type check + build for production
npm run preview          # Preview production build

# Note: No tests configured (optional per spec)
```

## Code Style Guidelines

### TypeScript
- **Strict mode enabled** - All types must be explicit
- **No `any` types** - Use proper type definitions
- **Use type imports** - Import types with `import type { ... }`
- **Interface over type** - Prefer interfaces for object shapes

### React
- **Functional components only** - Use hooks, no class components (except ErrorBoundary)
- **Custom hooks** - Extract reusable logic into hooks (useLocalStorage, useWheelSpin)
- **Props interfaces** - All props must have TypeScript interfaces
- **Memo for performance** - Use React.memo for expensive components (DinnerWheel)

### Styling
- **Tailwind CSS v4** - Use `@import "tailwindcss"` in CSS
- **Utility classes only** - No custom CSS classes
- **Responsive design** - Use md: breakpoints for desktop
- **Vibrant colors** - Purple/pink gradients, bright colors
- **Smooth transitions** - 200-300ms for interactions

### State Management
- **React hooks** - useState, useEffect, useCallback, useRef
- **Custom hooks** - For complex logic (wheel spinning, localStorage)
- **LocalStorage** - Persist data with error handling
- **No external state libs** - No Redux/MobX/Zustand needed

### Accessibility
- **ARIA attributes** - aria-label, aria-modal, aria-labelledby
- **Keyboard navigation** - Tab, Enter, ESC support
- **Focus management** - Proper focus trapping in modals
- **Reduced motion** - Respect prefers-reduced-motion

### Error Handling
- **Error boundaries** - Catch React errors gracefully
- **LocalStorage errors** - Handle quota exceeded, security errors
- **Validation** - Clear error messages for user input
- **Graceful degradation** - Work in private/incognito mode

## Recent Changes

- **2025-12-22**: Implemented 001-spinner-wheel feature (all 6 phases complete)
  - Phase 1: Setup and dependencies
  - Phase 2: Core types and utilities
  - Phase 3: Manage dinner options (LocalStorage, validation)
  - Phase 4: Spinning wheel animation
  - Phase 5: Result modal with confetti
  - Phase 6: Polish (accessibility, performance, error handling)

## Component Guidelines

### OptionList
- Manages dinner options with add/delete
- LocalStorage persistence with error handling
- Input validation (empty, duplicate, max length)
- Disabled state during wheel spin

### DinnerWheel
- SVG-based wheel with dynamic segments
- Memoized with React.memo for performance
- 3-second rotation animation
- Calculates winner using modulo algorithm

### ResultModal
- Displays winner with confetti animation
- ESC key and overlay click to close
- Gradient text for winner name
- "Spin Again" functionality

### ErrorBoundary
- Catches and displays React errors
- Provides reload functionality
- Shows error details in collapsible section
- Matches app's visual style

## Performance Considerations

- React.memo on DinnerWheel to prevent unnecessary re-renders
- useCallback for event handlers to maintain referential equality
- Efficient state updates (functional updates when depending on prev state)
- Lazy loading not needed (small app size)

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES2022+ JavaScript features
- CSS Grid and Flexbox
- LocalStorage API
- crypto.randomUUID() with fallback

<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->
