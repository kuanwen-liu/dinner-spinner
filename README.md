# 🎡 Dinner Spinner

**What's for dinner? Let the wheel decide!**

A vibrant, interactive web application that helps you decide what to eat by spinning a colorful wheel. Add your dinner options, spin the wheel, and let fate choose your meal with a celebratory confetti animation!

![Dinner Spinner](https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript)
![React](https://img.shields.io/badge/React-19.2-61dafb?logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-7.2-646cff?logo=vite)

## ✨ Features

### 🍕 Manage Dinner Options
- **Add options** - Enter your favorite meals
- **Delete options** - Remove options you don't want
- **Persistent storage** - Options saved automatically in browser LocalStorage
- **Validation** - Prevents empty strings and duplicate entries
- **Limit** - Up to 50 dinner options

### 🎡 Spin the Wheel
- **Smooth animation** - Beautiful 3-second rotation with easing
- **Random selection** - Fair random selection algorithm
- **Visual feedback** - Colorful wheel segments with option names
- **Disabled state** - Can't modify options during spin

### 🎉 Celebratory Results
- **Winner modal** - Beautiful modal displaying the selected dinner
- **Confetti animation** - Three bursts of colorful confetti
- **Spin again** - Quick button to spin again
- **Keyboard support** - ESC key to close modal

### ♿ Accessibility & Performance
- **ARIA attributes** - Screen reader friendly
- **Keyboard navigation** - Full keyboard support
- **Responsive design** - Works on mobile and desktop
- **Reduced motion** - Respects prefers-reduced-motion setting
- **Error boundary** - Graceful error handling
- **Performance optimized** - React.memo for optimal rendering

## 🚀 Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd dinner-spinner

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development

The app will be available at `http://localhost:5173/`

```bash
# Run linting
npm run lint

# Run type checking
npm run build
```

## 🏗️ Tech Stack

- **Framework**: React 19.2 with TypeScript 5.9
- **Build Tool**: Vite 7.2
- **Styling**: Tailwind CSS v4
- **Animations**: CSS Transitions + canvas-confetti
- **State Management**: React Hooks (useState, useEffect, custom hooks)
- **Storage**: Browser LocalStorage API
- **Linting**: ESLint with React rules

## 📁 Project Structure

```
dinner-spinner/
├── public/
│   └── favicon.svg           # App favicon
├── src/
│   ├── components/
│   │   ├── OptionList.tsx    # Dinner options management
│   │   ├── DinnerWheel.tsx   # Spinning wheel component
│   │   ├── ResultModal.tsx   # Winner announcement modal
│   │   ├── ConfettiEffect.tsx # Confetti animation
│   │   └── ErrorBoundary.tsx # Error boundary component
│   ├── hooks/
│   │   ├── useLocalStorage.ts # LocalStorage sync hook
│   │   └── useWheelSpin.ts    # Wheel rotation logic
│   ├── utils/
│   │   ├── storage.ts         # Storage utilities & validation
│   │   └── wheelCalculations.ts # Winner calculation
│   ├── types/
│   │   └── index.ts           # TypeScript type definitions
│   ├── App.tsx                # Main application component
│   ├── main.tsx               # Application entry point
│   └── index.css              # Global styles (Tailwind)
└── specs/
    └── 001-spinner-wheel/     # Feature specifications
```

## 🎨 Design Philosophy

- **Vibrant & Playful** - Bright colors, gradients, and smooth animations
- **User-Friendly** - Intuitive interface with clear visual feedback
- **Accessible** - WCAG compliant with keyboard navigation
- **Performant** - Optimized rendering and smooth 60fps animations
- **Reliable** - Error handling and data persistence

## 🧪 Testing

### Manual Testing

1. **Add Options** - Add several dinner options
2. **Validation** - Try adding empty or duplicate options
3. **Spin** - Click the spin button and watch the animation
4. **Result** - View the winner modal with confetti
5. **Persistence** - Refresh the page and verify options persist
6. **Responsive** - Test on different screen sizes
7. **Accessibility** - Navigate using keyboard only

### Browser Compatibility

Tested and working on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## 🤝 Contributing

This project was built using the SpecKit methodology with feature specifications in `/specs/001-spinner-wheel/`.

To add new features:
1. Create a specification in `/specs/`
2. Generate implementation plan
3. Implement following the task breakdown
4. Test and validate

## 📄 License

MIT License - feel free to use this project for your own dinner decisions!

## 🙏 Acknowledgments

- Built with [React](https://react.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Confetti by [canvas-confetti](https://github.com/catdad/canvas-confetti)
- Powered by [Vite](https://vitejs.dev/)

---

**Made with 🍕** - Never wonder what's for dinner again!
