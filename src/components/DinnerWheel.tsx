/**
 * DinnerWheel Component
 * Animated spinning wheel for randomly selecting a dinner option
 */

import { memo } from 'react';
import type { DinnerOption } from '../types';
import { useWheelSpin } from '../hooks/useWheelSpin';

interface DinnerWheelProps {
  /** Array of dinner options to display on the wheel */
  options: DinnerOption[];
  /** Callback when spin starts */
  onSpinStart?: () => void;
  /** Callback when spin completes and winner is selected */
  onSpinComplete?: (option: DinnerOption) => void;
}

// Vibrant color palette for wheel segments
const SEGMENT_COLORS = [
  '#8B5CF6', // Purple
  '#EC4899', // Pink
  '#3B82F6', // Blue
  '#10B981', // Green
  '#F59E0B', // Amber
  '#EF4444', // Red
  '#06B6D4', // Cyan
  '#6366F1', // Indigo
  '#F97316', // Orange
  '#84CC16', // Lime
];

function DinnerWheelComponent({ options, onSpinStart, onSpinComplete }: DinnerWheelProps) {
  // Wheel state management (T037)
  const { spin, rotation, isSpinning, selectedOption } = useWheelSpin(
    options,
    onSpinComplete
  );

  // Handle spin button click
  const handleSpin = () => {
    onSpinStart?.();
    spin();
  };

  // Disabled state handling (T045)
  const isDisabled = isSpinning || options.length === 0;

  /**
   * Create SVG path for a wheel segment
   * @param index - Segment index
   * @param total - Total number of segments
   */
  const createSegmentPath = (index: number, total: number): string => {
    const angle = 360 / total;
    const startAngle = (index * angle - 90) * (Math.PI / 180);
    const endAngle = ((index + 1) * angle - 90) * (Math.PI / 180);
    const radius = 100;

    const x1 = 150 + radius * Math.cos(startAngle);
    const y1 = 150 + radius * Math.sin(startAngle);
    const x2 = 150 + radius * Math.cos(endAngle);
    const y2 = 150 + radius * Math.sin(endAngle);

    const largeArcFlag = angle > 180 ? 1 : 0;

    return `M 150 150 L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;
  };

  /**
   * Calculate text position for a segment
   * @param index - Segment index
   * @param total - Total number of segments
   */
  const getTextPosition = (index: number, total: number) => {
    const angle = 360 / total;
    const midAngle = (index * angle + angle / 2 - 90) * (Math.PI / 180);
    const radius = 70; // Position text at 70% of wheel radius

    return {
      x: 150 + radius * Math.cos(midAngle),
      y: 150 + radius * Math.sin(midAngle),
      rotation: index * angle + angle / 2,
    };
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        Spin the Wheel!
      </h2>

      {/* Wheel container with pointer (T044) */}
      <div className="relative mb-6">
        {/* Pointer/indicator at top (T044) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-10">
          <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[30px] border-t-red-500 drop-shadow-lg" />
        </div>

        {/* Wheel SVG (T039, T040, T041, T042) */}
        <div className="relative bg-white rounded-full p-4 shadow-2xl">
          <svg
            viewBox="0 0 300 300"
            className="w-full h-full transition-transform duration-[3000ms] ease-out"
            style={{ transform: `rotate(${rotation}deg)` }}
          >
            {/* Render wheel segments (T040) */}
            {options.length > 0 ? (
              options.map((option, index) => (
                <g key={option.id}>
                  {/* Segment path */}
                  <path
                    d={createSegmentPath(index, options.length)}
                    fill={SEGMENT_COLORS[index % SEGMENT_COLORS.length]}
                    stroke="white"
                    strokeWidth="2"
                  />

                  {/* Text label (T041) */}
                  <text
                    x={getTextPosition(index, options.length).x}
                    y={getTextPosition(index, options.length).y}
                    fill="white"
                    fontSize="12"
                    fontWeight="bold"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    transform={`rotate(${getTextPosition(index, options.length).rotation} ${getTextPosition(index, options.length).x} ${getTextPosition(index, options.length).y})`}
                  >
                    {option.name.length > 12
                      ? `${option.name.substring(0, 12)}...`
                      : option.name}
                  </text>
                </g>
              ))
            ) : (
              // Empty state - gray circle
              <circle cx="150" cy="150" r="100" fill="#E5E7EB" />
            )}

            {/* Center circle */}
            <circle cx="150" cy="150" r="20" fill="white" stroke="#6B7280" strokeWidth="2" />
          </svg>
        </div>
      </div>

      {/* Spin button (T043) */}
      <button
        onClick={handleSpin}
        disabled={isDisabled}
        className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xl font-bold rounded-xl hover:from-purple-600 hover:to-pink-600 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all transform hover:scale-105 active:scale-95 shadow-lg"
        aria-label="Spin the wheel"
      >
        {isSpinning ? 'Spinning...' : options.length === 0 ? 'Add options to spin' : 'Spin!'}
      </button>

      {/* Debug info (can be removed in production) */}
      {selectedOption && !isSpinning && (
        <p className="mt-4 text-center text-sm text-gray-500">
          Last result: {selectedOption.name}
        </p>
      )}
    </div>
  );
}

// Export memoized version for performance optimization (T073)
export const DinnerWheel = memo(DinnerWheelComponent);
