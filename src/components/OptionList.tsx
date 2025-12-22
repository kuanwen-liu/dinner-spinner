/**
 * OptionList Component
 * Manages the list of dinner options with add/delete functionality
 */

import { useState } from 'react';
import type { FormEvent } from 'react';
import type { DinnerOption } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  STORAGE_KEYS,
  CONSTRAINTS,
  validateOptionName,
  generateOptionId,
  validateOptionsArray,
} from '../utils/storage';

interface OptionListProps {
  /** Whether the wheel is currently spinning (disables modifications) */
  isSpinning?: boolean;
}

export function OptionList({ isSpinning = false }: OptionListProps) {
  // State management - useLocalStorage hook for persistence (T023)
  const [options, setOptions, storageError] = useLocalStorage<DinnerOption[]>(
    STORAGE_KEYS.DINNER_OPTIONS,
    []
  );

  // Sanitize options on load to handle corrupted data
  const sanitizedOptions = validateOptionsArray(options);

  // Input value state
  const [inputValue, setInputValue] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  // Add option handler (T024)
  const handleAddOption = () => {
    const trimmedName = inputValue.trim();

    // Validate the option name
    const validation = validateOptionName(trimmedName, sanitizedOptions);

    if (!validation.valid) {
      setValidationError(validation.error);
      return;
    }

    // Check max options limit
    if (sanitizedOptions.length >= CONSTRAINTS.MAX_OPTIONS) {
      setValidationError(`Maximum ${CONSTRAINTS.MAX_OPTIONS} options allowed`);
      return;
    }

    // Generate values for new option (moved outside object to satisfy linter)
    const optionId = generateOptionId();
    // eslint-disable-next-line react-hooks/purity -- Date.now() in event handler is safe
    const timestamp = Date.now();

    // Create new option
    const newOption: DinnerOption = {
      id: optionId,
      name: trimmedName,
      createdAt: timestamp,
    };

    // Add to list and clear input
    setOptions([...sanitizedOptions, newOption]);
    setInputValue('');
    setValidationError(null);
  };

  // Delete option handler (T025)
  const handleDeleteOption = (id: string) => {
    setOptions(sanitizedOptions.filter((option) => option.id !== id));
  };

  // Form submission handler (T032)
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleAddOption();
  };

  // Determine if add button should be disabled
  const isAddDisabled = isSpinning || inputValue.trim().length === 0;

  return (
    <div className="w-full max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Dinner Options</h2>

      {/* Input form (T026, T027, T032) */}
      <form onSubmit={handleSubmit} className="mb-6">
        <div className="flex gap-2">
          {/* Input field UI (T026) */}
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter a dinner option..."
            disabled={isSpinning}
            maxLength={CONSTRAINTS.MAX_NAME_LENGTH}
            className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
            aria-label="Dinner option name"
          />

          {/* Add button UI (T027) */}
          <button
            type="submit"
            disabled={isAddDisabled}
            className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all transform hover:scale-105 active:scale-95"
            aria-label="Add dinner option"
          >
            Add
          </button>
        </div>
      </form>

      {/* Validation error display (T030) */}
      {validationError && (
        <div
          className="mb-4 p-3 bg-red-100 border-2 border-red-400 text-red-700 rounded-lg"
          role="alert"
        >
          {validationError}
        </div>
      )}

      {/* Storage error display */}
      {storageError && (
        <div
          className="mb-4 p-3 bg-yellow-100 border-2 border-yellow-400 text-yellow-700 rounded-lg"
          role="alert"
        >
          {storageError}
        </div>
      )}

      {/* Empty state UI (T031) */}
      {sanitizedOptions.length === 0 ? (
        <div className="text-center py-12 px-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border-2 border-dashed border-purple-300">
          <svg
            className="w-16 h-16 mx-auto mb-4 text-purple-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
            />
          </svg>
          <p className="text-gray-600 text-lg font-medium mb-2">
            No dinner options yet
          </p>
          <p className="text-gray-500 text-sm">
            Add your first option above to get started!
          </p>
        </div>
      ) : (
        <>
          {/* Options list UI (T028, T029) */}
          <div className="space-y-2">
            {sanitizedOptions.map((option) => (
              <div
                key={option.id}
                className="flex items-center justify-between p-4 bg-white border-2 border-gray-200 rounded-lg hover:border-purple-300 hover:shadow-md transition-all group"
              >
                <span className="text-gray-800 font-medium">{option.name}</span>

                {/* Delete button UI (T029) */}
                <button
                  onClick={() => handleDeleteOption(option.id)}
                  disabled={isSpinning}
                  className="px-3 py-1 text-sm text-red-600 hover:text-white hover:bg-red-500 border-2 border-red-400 rounded-lg transition-all opacity-0 group-hover:opacity-100 disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label={`Delete ${option.name}`}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>

          {/* Options count */}
          <p className="mt-4 text-center text-sm text-gray-500">
            {sanitizedOptions.length} / {CONSTRAINTS.MAX_OPTIONS} options
          </p>
        </>
      )}
    </div>
  );
}
