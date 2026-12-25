import { useState, useEffect } from "react";

/**
 * Custom hook that persists state in Local Storage across page reloads.
 * Distinguishes between an uninitialized key (null) and an empty saved array ("[]").
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item === null) {
        return typeof initialValue === "function" ? initialValue() : initialValue;
      }
      return JSON.parse(item);
    } catch (error) {
      console.error(`Error reading Local Storage key "${key}":`, error);
      return typeof initialValue === "function" ? initialValue() : initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(`Error writing Local Storage key "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
