/**
 * Utility functions for wheel rotation calculations
 */

import type { DinnerOption } from '../types';

/**
 * Calculates which dinner option was selected based on the final rotation angle
 *
 * The wheel is divided into equal slices, with the pointer at the top (0 degrees).
 * This function normalizes the rotation and maps it to the correct slice.
 *
 * @param rotation - Final rotation angle in degrees (can be > 360 for multiple spins)
 * @param options - Array of dinner options
 * @returns The winning DinnerOption, or null if options array is empty
 */
export function calculateWinningSlice(
  rotation: number,
  options: DinnerOption[]
): DinnerOption | null {
  if (options.length === 0) {
    return null;
  }

  if (options.length === 1) {
    return options[0];
  }

  // Normalize rotation to 0-360 range
  const normalizedRotation = ((rotation % 360) + 360) % 360;

  // Calculate degrees per slice
  const degreesPerSlice = 360 / options.length;

  // Calculate which slice the pointer is pointing at
  // The pointer is at the top (0 degrees), and the wheel rotates clockwise
  // We need to account for the offset so the pointer aligns with slice boundaries
  const sliceIndex = Math.floor(
    ((360 - normalizedRotation + degreesPerSlice / 2) % 360) / degreesPerSlice
  );

  // Return the winning option
  return options[sliceIndex % options.length];
}
