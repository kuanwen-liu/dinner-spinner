# Quickstart Guide: Dinner Spinner Wheel

**Feature**: 001-spinner-wheel
**Last Updated**: 2025-12-22

## Overview

This guide provides instructions for setting up the development environment, running the application locally, and building for production. Follow these steps to get the Dinner Spinner Wheel up and running.

---

## Prerequisites

### Required Software

- **Node.js**: 18.x or higher (20.x recommended)
- **npm**: 9.x or higher (comes with Node.js)
- **Git**: For version control

**Verify Installation**:

```bash
node --version  # Should show v18.x or higher
npm --version   # Should show 9.x or higher
git --version   # Should show 2.x or higher
```

### Recommended Tools

- **VS Code**: With TypeScript, ESLint, and Tailwind CSS IntelliSense extensions
- **Modern Browser**: Chrome, Firefox, Safari, or Edge (latest version)
- **React Developer Tools**: Browser extension for debugging

---

## Initial Setup

### 1. Clone Repository & Install Dependencies

```bash
# Navigate to project directory (if not already there)
cd dinner-spinner

# Checkout feature branch
git checkout 001-spinner-wheel

# Install dependencies
npm install
```

### 2. Install Additional Dependencies

The following packages are required for the Dinner Spinner Wheel feature:

```bash
# Install Tailwind CSS and PostCSS
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind configuration
npx tailwindcss init -p

# Install confetti library for celebration effect
npm install canvas-confetti
npm install -D @types/canvas-confetti
```

### 3. Configure Tailwind CSS

**Update `tailwind.config.js`**:

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Vibrant color palette for playful UI
        primary: {
          50: '#fef2f2',
          100: '#fee2e2',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
        },
        secondary: {
          500: '#f59e0b',
          600: '#d97706',
        },
        success: {
          500: '#10b981',
        },
        info: {
          500: '#3b82f6',
        },
        purple: {
          500: '#8b5cf6',
        },
      },
      animation: {
        'spin-wheel': 'spin 3s cubic-bezier(0.17, 0.67, 0.12, 0.99)',
      },
    },
  },
  plugins: [],
}
```

**Update `src/index.css`**:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Optional: Custom styles for wheel segments */
@layer utilities {
  .wheel-segment {
    @apply transition-transform duration-300 ease-in-out;
  }
}
```

---

## Development

### Running the Development Server

```bash
npm run dev
```

**Expected Output**:

```
  VITE v7.2.4  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

**Access the Application**:
- Open browser to `http://localhost:5173/`
- Changes will hot-reload automatically
- Errors appear in browser console and terminal

### Development Workflow

1. **Make changes** to source files in `src/`
2. **Save file** → Vite will auto-reload
3. **Check browser** for visual changes
4. **Check console** for errors or warnings
5. **Test functionality** manually in browser

### Common Development Tasks

**Linting**:

```bash
npm run lint
```

Fix auto-fixable issues:

```bash
npm run lint -- --fix
```

**Type Checking**:

```bash
# Build includes type checking
npm run build

# Or use tsc directly
npx tsc --noEmit
```

**Clear Cache** (if encountering issues):

```bash
rm -rf node_modules/.vite
npm run dev
```

---

## Building for Production

### Create Production Build

```bash
npm run build
```

**Expected Output**:

```
vite v7.2.4 building for production...
✓ 42 modules transformed.
dist/index.html                   0.45 kB │ gzip:  0.28 kB
dist/assets/index-a1b2c3d4.css   12.30 kB │ gzip:  3.45 kB
dist/assets/index-a1b2c3d4.js    145.67 kB │ gzip: 46.78 kB
✓ built in 2.34s
```

**Build Output**: `dist/` directory contains:
- `index.html` - Entry HTML file
- `assets/*.css` - Bundled and minified CSS
- `assets/*.js` - Bundled and minified JavaScript

### Preview Production Build Locally

```bash
npm run preview
```

**Access Preview**:
- Open browser to `http://localhost:4173/`
- Tests production build locally
- Simulates production environment

---

## Testing the Application

### Manual Testing Checklist

**User Story 1: Manage Dinner Options**

- [ ] Add a dinner option (e.g., "Pizza")
- [ ] Verify it appears in the list
- [ ] Try to add empty name → should show error
- [ ] Try to add duplicate → should show error
- [ ] Add multiple options (at least 5)
- [ ] Delete an option
- [ ] Refresh page → options should persist
- [ ] Open in private/incognito → should handle localStorage disabled

**User Story 2: Spin the Wheel**

- [ ] With 3+ options, click "Spin"
- [ ] Verify wheel animates for 3 seconds
- [ ] Verify "Spin" button is disabled during animation
- [ ] Try to add/delete during spin → should be disabled
- [ ] Verify wheel stops on a random option
- [ ] Spin multiple times → verify different results

**User Story 3: See the Result**

- [ ] After spin completes, modal appears
- [ ] Verify winning option is displayed
- [ ] Verify confetti animation plays
- [ ] Click "Close" or outside modal → modal dismisses
- [ ] Click "Spin Again" → new spin starts immediately

**Edge Cases**:

- [ ] Zero options → "Spin" button disabled
- [ ] One option → always selects that option
- [ ] 20+ options → wheel remains readable
- [ ] Very long option name (80+ chars) → displays correctly
- [ ] Special characters and emojis → display correctly
- [ ] LocalStorage full → error message shown

---

## Troubleshooting

### Common Issues

**Issue**: Tailwind classes not applying

**Solution**:
1. Verify `tailwind.config.js` has correct `content` paths
2. Ensure `@tailwind` directives are in `src/index.css`
3. Restart dev server
4. Clear browser cache

---

**Issue**: TypeScript errors for canvas-confetti

**Solution**:

```bash
npm install -D @types/canvas-confetti
```

---

**Issue**: LocalStorage not persisting in Safari

**Solution**:
- Safari private mode disables LocalStorage
- Check browser settings: Preferences → Privacy → Cookies and website data
- Test in normal (non-private) Safari window

---

**Issue**: Build fails with type errors

**Solution**:

```bash
# Check for type errors
npx tsc --noEmit

# Fix errors in reported files
# Re-run build
npm run build
```

---

**Issue**: Wheel animation stuttering

**Solution**:
- Check for console errors
- Verify CSS transition is applied (inspect element)
- Test in different browser
- Reduce browser extensions (some can interfere with performance)

---

## File Structure Reference

```
dinner-spinner/
├── src/
│   ├── components/
│   │   ├── OptionList.tsx        # List management UI
│   │   ├── DinnerWheel.tsx       # Spinning wheel component
│   │   ├── ResultModal.tsx       # Winner announcement
│   │   └── ConfettiEffect.tsx    # Confetti wrapper
│   ├── hooks/
│   │   ├── useLocalStorage.ts    # Storage synchronization
│   │   └── useWheelSpin.ts       # Wheel rotation logic
│   ├── utils/
│   │   ├── wheelCalculations.ts  # Math utilities
│   │   └── storage.ts            # Storage constants
│   ├── types/
│   │   └── index.ts              # TypeScript types
│   ├── App.tsx                   # Main app component
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Tailwind directives
├── public/                       # Static assets
├── dist/                         # Production build output
├── specs/001-spinner-wheel/      # Feature documentation
│   ├── spec.md                   # Feature specification
│   ├── plan.md                   # Implementation plan
│   ├── research.md               # Technical research
│   ├── data-model.md             # Data structures
│   ├── quickstart.md             # This file
│   └── contracts/                # TypeScript contracts
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
├── vite.config.ts                # Vite config
└── tailwind.config.js            # Tailwind config
```

---

## Environment Variables

**Not Required**: This application has no environment-specific configuration. It runs entirely in the browser with no API keys or backend URLs.

**Optional** (future enhancement):

```env
# Example for analytics or feature flags
VITE_ENABLE_ANALYTICS=false
VITE_MAX_OPTIONS=50
```

Usage in code:

```typescript
const maxOptions = import.meta.env.VITE_MAX_OPTIONS ?? 50;
```

---

## Browser Compatibility

**Supported Browsers** (latest versions):

| Browser | Version | Notes |
|---------|---------|-------|
| Chrome | 90+ | ✅ Fully supported |
| Firefox | 88+ | ✅ Fully supported |
| Safari | 14+ | ✅ Fully supported (test private mode) |
| Edge | 90+ | ✅ Fully supported |

**Features Required**:
- ES6+ JavaScript
- CSS Transitions and Transforms
- LocalStorage API
- Canvas API (for confetti)

**Not Supported**:
- IE 11 (lacks ES6 support)
- Older mobile browsers (iOS Safari < 14, Chrome < 90)

---

## Performance Benchmarks

**Expected Metrics**:

| Metric | Target | Measurement |
|--------|--------|-------------|
| Add option | < 100ms | Time from click to UI update |
| Delete option | < 100ms | Time from click to UI update |
| Wheel spin | 3000ms ±50ms | Animation duration |
| Result display | < 200ms | Time from spin end to modal |
| LocalStorage write | < 50ms | Sync to storage |
| Bundle size (gzip) | < 60kb | Total JS + CSS |

**How to Measure**:

1. Open browser DevTools → Performance tab
2. Start recording
3. Perform action (add, delete, spin)
4. Stop recording
5. Analyze timeline

---

## Next Steps

After setup:

1. ✅ Development server running
2. → Implement components per `plan.md`
3. → Test against acceptance criteria in `spec.md`
4. → Build for production
5. → Deploy (to Netlify, Vercel, GitHub Pages, etc.)

**Ready to implement!** Refer to `plan.md` for implementation details and `data-model.md` for data structures.
