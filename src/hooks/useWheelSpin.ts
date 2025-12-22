/**
 * Custom hook for managing wheel spin logic
 */

import { useState, useCallback, useRef } from 'react';
import type { DinnerOption } from '../types';
import { calculateWinningSlice } from '../utils/wheelCalculations';
import { CONSTRAINTS } from '../utils/storage';

interface UseWheelSpinReturn {
  /** Trigger a new spin */
  spin: () => void;
  /** Current rotation in degrees */
  rotation: number;
  /** Whether the wheel is currently spinning */
  isSpinning: boolean;
  /** The selected option after spin completes */
  selectedOption: DinnerOption | null;
  /** Reset the wheel state */
  reset: () => void;
}

/**
 * Hook for managing wheel spin state and animation
 * @param options - Array of dinner options to choose from
 * @param onSpinComplete - Callback when spin animation completes
 * @returns Wheel state and control functions
 */
export function useWheelSpin(
  options: DinnerOption[],
  onSpinComplete?: (option: DinnerOption) => void
): UseWheelSpinReturn {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedOption, setSelectedOption] = useState<DinnerOption | null>(null);
  const spinTimeoutRef = useRef<number | null>(null);

  // Clean up timeout on unmount
  const cleanupTimeout = useCallback(() => {
    if (spinTimeoutRef.current !== null) {
      clearTimeout(spinTimeoutRef.current);
      spinTimeoutRef.current = null;
    }
  }, []);

  const spin = useCallback(() => {
    if (isSpinning || options.length === 0) {
      return;
    }

    // Clean up any existing timeout
    cleanupTimeout();

    // Calculate random rotation
    // 5 full rotations (1800 degrees) + random angle (0-360)
    const baseRotation = 5 * 360;
    const randomAngle = Math.random() * 360;
    const newRotation = rotation + baseRotation + randomAngle;

    // Start spinning
    setIsSpinning(true);
    setSelectedOption(null);
    setRotation(newRotation);

    // Calculate winner and complete after animation duration
    spinTimeoutRef.current = window.setTimeout(() => {
      const winner = calculateWinningSlice(newRotation, options);

      if (winner) {
        setSelectedOption(winner);
        onSpinComplete?.(winner);
      }

      setIsSpinning(false);
      spinTimeoutRef.current = null;
    }, CONSTRAINTS.SPIN_DURATION_MS);
  }, [isSpinning, options, rotation, onSpinComplete, cleanupTimeout]);

  const reset = useCallback(() => {
    cleanupTimeout();
    setRotation(0);
    setIsSpinning(false);
    setSelectedOption(null);
  }, [cleanupTimeout]);

  return {
    spin,
    rotation,
    isSpinning,
    selectedOption,
    reset,
  };
}
