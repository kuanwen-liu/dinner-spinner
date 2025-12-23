/**
 * ConfettiEffect Component
 * Triggers confetti animation when a winner is selected
 */

import { useEffect } from 'react';
import confetti from 'canvas-confetti';

interface ConfettiEffectProps {
  /** Trigger to fire confetti (set to true to trigger) */
  trigger: boolean;
}

/**
 * Component that triggers confetti animation
 * Uses canvas-confetti library with vibrant colors
 */
export function ConfettiEffect({ trigger }: ConfettiEffectProps) {
  useEffect(() => {
    if (!trigger) return;

    // Check for prefers-reduced-motion (T074)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      // Skip confetti animation for users who prefer reduced motion
      return;
    }

    // Configure confetti parameters (T058)
    const colors = [
      '#8B5CF6', // Purple
      '#EC4899', // Pink
      '#3B82F6', // Blue
      '#10B981', // Green
      '#F59E0B', // Amber
      '#EF4444', // Red
    ];

    // Fire confetti (T057)
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: colors,
      ticks: 200,
      gravity: 1,
      decay: 0.94,
      startVelocity: 30,
    });

    // Fire a second burst for extra celebration
    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
    }, 250);

    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });
    }, 400);
  }, [trigger]);

  // This component doesn't render anything visible
  return null;
}
