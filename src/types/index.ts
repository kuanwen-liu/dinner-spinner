/**
 * Core data types for the Dinner Spinner Wheel application
 */

/**
 * Represents a single dinner option in the user's list
 */
export interface DinnerOption {
  /** Unique identifier (UUID or timestamp-based) */
  id: string;
  /** Display name (e.g., "Pizza", "Sushi") */
  name: string;
  /** Unix timestamp in milliseconds */
  createdAt: number;
}

/**
 * Represents the current state of the spinning wheel animation
 */
export interface WheelState {
  /** Whether wheel is currently animating */
  isSpinning: boolean;
  /** Current rotation in degrees (cumulative) */
  rotation: number;
  /** The winning option (null if not spun yet) */
  selectedOption: DinnerOption | null;
  /** Whether result modal is visible */
  showResult: boolean;
}

/**
 * Validation result for option names
 */
export interface ValidationResult {
  /** Whether the validation passed */
  valid: boolean;
  /** Error message if validation failed, null if valid */
  error: string | null;
}
