import { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "weatherwise-temperature-unit";
const PreferencesContext = createContext(null);

function getInitialUnit() {
  if (typeof window === "undefined") return "metric";
  try {
    const savedUnit = window.localStorage.getItem(STORAGE_KEY);
    return savedUnit === "imperial" ? "imperial" : "metric";
  } catch {
    return "metric";
  }
}

export function PreferencesProvider({ children }) {
  const [unit, setUnit] = useState(getInitialUnit);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, unit);
    } catch (error) {
      console.warn("Could not save the temperature preference.", error);
    }
  }, [unit]);

  return (
    <PreferencesContext.Provider value={{ unit, setUnit }}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const preferences = useContext(PreferencesContext);
  if (!preferences) {
    throw new Error("usePreferences must be used within PreferencesProvider");
  }
  return preferences;
}
