/**
 * Custom hook for managing state synchronized with LocalStorage
 */

import { useState, useCallback, useRef } from 'react';

/**
 * Hook for syncing state with LocalStorage with error handling
 * @param key - LocalStorage key
 * @param initialValue - Initial value if key doesn't exist
 * @returns Tuple of [value, setValue, error]
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((val: T) => T)) => void, string | null] {
  const [error, setError] = useState<string | null>(null);

  // Initialize state from LocalStorage or use initial value
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (err) {
      console.error(`Error reading from LocalStorage key "${key}":`, err);
      return initialValue;
    }
  });

  // Track if this is the first render
  const isFirstRender = useRef(true);

  // Wrapper for setValue that handles both value and function updates
  const setValue = useCallback((value: T | ((val: T) => T)) => {
    setStoredValue((prevValue) => {
      try {
        const valueToStore = value instanceof Function ? value(prevValue) : value;

        // Only write to LocalStorage after the first render
        if (!isFirstRender.current) {
          try {
            window.localStorage.setItem(key, JSON.stringify(valueToStore));
            setError(null);
          } catch (storageErr) {
            console.error(`Error writing to LocalStorage key "${key}":`, storageErr);

            // Check if quota exceeded
            if (storageErr instanceof DOMException && storageErr.name === 'QuotaExceededError') {
              setError('Storage quota exceeded. Changes will not be saved.');
            } else if (storageErr instanceof DOMException && storageErr.name === 'SecurityError') {
              setError('Cannot save data in private browsing mode.');
            } else {
              setError('Failed to save data. Changes may not persist.');
            }
          }
        } else {
          isFirstRender.current = false;
        }

        return valueToStore;
      } catch (err) {
        console.error(`Error updating state for key "${key}":`, err);
        setError('Failed to update data.');
        return prevValue;
      }
    });
  }, [key]);

  return [storedValue, setValue, error];
}
