/**
 * Storage utilities for managing dinner options in LocalStorage
 */

import type { DinnerOption, ValidationResult } from '../types';

/**
 * LocalStorage keys for the application
 */
export const STORAGE_KEYS = {
  DINNER_OPTIONS: 'dinnerSpinner:options',
} as const;

/**
 * Application constraints
 */
export const CONSTRAINTS = {
  /** Maximum number of dinner options allowed */
  MAX_OPTIONS: 50,
  /** Maximum length for option name */
  MAX_NAME_LENGTH: 100,
  /** Spin duration in milliseconds */
  SPIN_DURATION_MS: 3000,
} as const;

/**
 * Validates a dinner option name
 * @param name - The option name to validate
 * @param existingOptions - Array of existing options to check for duplicates
 * @returns Validation result with error message if invalid
 */
export function validateOptionName(
  name: string,
  existingOptions: DinnerOption[]
): ValidationResult {
  const trimmedName = name.trim();

  if (trimmedName.length === 0) {
    return { valid: false, error: 'Dinner option cannot be empty' };
  }

  if (trimmedName.length > CONSTRAINTS.MAX_NAME_LENGTH) {
    return {
      valid: false,
      error: `Dinner option must be ${CONSTRAINTS.MAX_NAME_LENGTH} characters or less`,
    };
  }

  const isDuplicate = existingOptions.some(
    (option) => option.name === trimmedName
  );

  if (isDuplicate) {
    return { valid: false, error: 'This dinner option already exists' };
  }

  return { valid: true, error: null };
}

/**
 * Validates and sanitizes an options array from LocalStorage
 * @param data - Unknown data parsed from LocalStorage
 * @returns Sanitized array of valid DinnerOption objects
 */
export function validateOptionsArray(data: unknown): DinnerOption[] {
  if (!Array.isArray(data)) {
    return [];
  }

  return data.filter((item): item is DinnerOption => {
    return (
      typeof item === 'object' &&
      item !== null &&
      typeof item.id === 'string' &&
      typeof item.name === 'string' &&
      typeof item.createdAt === 'number' &&
      item.id.length > 0 &&
      item.name.length > 0 &&
      item.createdAt > 0
    );
  });
}

/**
 * Generates a unique ID for a dinner option
 * Uses crypto.randomUUID() if available, falls back to timestamp + random string
 * @returns Unique identifier string
 */
export function generateOptionId(): string {
  // Modern browsers support crypto.randomUUID()
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }

  // Fallback for older browsers
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
