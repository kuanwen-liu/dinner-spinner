/**
 * Component Interfaces: Dinner Spinner Wheel
 *
 * This file defines TypeScript interfaces for component props and internal contracts.
 * Since this is a client-only application (no backend API), contracts focus on
 * component interfaces, hooks, and utility function signatures.
 */

// ============================================================================
// Core Data Types
// ============================================================================

export interface DinnerOption {
  id: string;
  name: string;
  createdAt: number;
}

export interface WheelState {
  isSpinning: boolean;
  rotation: number;
  selectedOption: DinnerOption | null;
  showResult: boolean;
}

export interface ValidationResult {
  valid: boolean;
  error: string | null;
}

// ============================================================================
// Component Props
// ============================================================================

export interface OptionListProps {
  /** Current list of dinner options */
  options: DinnerOption[];

  /** Callback when user adds a new option */
  onAddOption: (name: string) => void;

  /** Callback when user deletes an option */
  onDeleteOption: (id: string) => void;

  /** Whether the wheel is currently spinning (disables modifications) */
  isSpinning: boolean;

  /** Optional CSS class name for styling */
  className?: string;
}

export interface DinnerWheelProps {
  /** List of options to display on the wheel */
  options: DinnerOption[];

  /** Current rotation angle in degrees */
  rotation: number;

  /** Whether the wheel is currently spinning */
  isSpinning: boolean;

  /** Callback when spin animation completes */
  onSpinComplete: (selectedOption: DinnerOption) => void;

  /** Callback to trigger a spin */
  onSpin: () => void;

  /** Optional CSS class name for styling */
  className?: string;
}

export interface ResultModalProps {
  /** The selected dinner option to display */
  selectedOption: DinnerOption;

  /** Whether the modal is visible */
  isOpen: boolean;

  /** Callback when user closes the modal */
  onClose: () => void;

  /** Callback when user clicks "Spin Again" */
  onSpinAgain: () => void;

  /** Whether to show confetti animation */
  showConfetti?: boolean;
}

export interface ConfettiEffectProps {
  /** Whether to trigger the confetti animation */
  trigger: boolean;

  /** Confetti color palette (default: Tailwind vibrant colors) */
  colors?: string[];

  /** Number of confetti particles (default: 100) */
  particleCount?: number;
}

// ============================================================================
// Hook Interfaces
// ============================================================================

export interface UseLocalStorageReturn<T> {
  /** Current value from state/storage */
  value: T;

  /** Function to update value (syncs to storage) */
  setValue: (value: T | ((prev: T) => T)) => void;

  /** Error from last storage operation (if any) */
  error: Error | null;
}

export interface UseWheelSpinReturn {
  /** Trigger a spin with the current options */
  spin: () => void;

  /** Current rotation angle in degrees */
  rotation: number;

  /** Whether a spin is in progress */
  isSpinning: boolean;

  /** The selected option (null until spin completes) */
  selectedOption: DinnerOption | null;

  /** Reset the wheel state */
  reset: () => void;
}

export interface UseWheelSpinOptions {
  /** List of options to spin through */
  options: DinnerOption[];

  /** Spin duration in milliseconds (default: 3000) */
  duration?: number;

  /** Callback when spin completes */
  onSpinComplete?: (selectedOption: DinnerOption) => void;
}

// ============================================================================
// Utility Function Signatures
// ============================================================================

/**
 * Validates a dinner option name against business rules
 */
export type ValidateOptionName = (
  name: string,
  existingOptions: DinnerOption[]
) => ValidationResult;

/**
 * Validates an array loaded from LocalStorage
 */
export type ValidateOptionsArray = (
  data: unknown
) => DinnerOption[];

/**
 * Calculates which dinner option won based on final rotation
 */
export type CalculateWinningSlice = (
  finalRotationDegrees: number,
  numberOfOptions: number,
  pointerPositionDegrees?: number
) => number;

/**
 * Generates a unique ID for a new dinner option
 */
export type GenerateOptionId = () => string;

/**
 * Creates a new DinnerOption with generated ID and timestamp
 */
export type CreateDinnerOption = (name: string) => DinnerOption;

// ============================================================================
// Storage Constants
// ============================================================================

export const STORAGE_KEYS = {
  DINNER_OPTIONS: 'dinnerSpinner:options',
} as const;

export const CONSTRAINTS = {
  MAX_OPTIONS: 50,
  MAX_NAME_LENGTH: 100,
  MIN_NAME_LENGTH: 1,
  SPIN_DURATION_MS: 3000,
  FULL_ROTATIONS: 5,  // Number of complete spins before landing
} as const;

// ============================================================================
// Error Types
// ============================================================================

export class StorageError extends Error {
  constructor(
    message: string,
    public readonly code: 'QUOTA_EXCEEDED' | 'SECURITY_ERROR' | 'PARSE_ERROR' | 'UNKNOWN'
  ) {
    super(message);
    this.name = 'StorageError';
  }
}

export class ValidationError extends Error {
  constructor(
    message: string,
    public readonly field: string
  ) {
    super(message);
    this.name = 'ValidationError';
  }
}

// ============================================================================
// Type Guards
// ============================================================================

export function isDinnerOption(value: unknown): value is DinnerOption {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    'name' in value &&
    'createdAt' in value &&
    typeof (value as DinnerOption).id === 'string' &&
    typeof (value as DinnerOption).name === 'string' &&
    typeof (value as DinnerOption).createdAt === 'number'
  );
}

export function isValidOptionsArray(value: unknown): value is DinnerOption[] {
  return Array.isArray(value) && value.every(isDinnerOption);
}
