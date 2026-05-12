import { useState, useEffect } from 'react';

/**
 * useDebounce — delays updating a value until the user stops typing.
 * Useful for live-search or auto-save without hammering the API.
 *
 * @param {*} value  — the value to debounce
 * @param {number} delay — milliseconds to wait (default 400ms)
 */
export const useDebounce = (value, delay = 400) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
};
