import React, { createContext, useContext, useState, useEffect } from "react";
import { useColorScheme } from "react-native";
import * as FileSystem from "expo-file-system";
import { LIGHT_COLORS, DARK_COLORS, ThemeColors } from "../constants/theme";

interface ThemeContextType {
  colors: ThemeColors;
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  colors: LIGHT_COLORS,
  isDark: false,
  toggleTheme: () => {},
});

const THEME_FILE = FileSystem.documentDirectory + "theme_pref.json";

async function readThemePref(): Promise<string | null> {
  try {
    const info = await FileSystem.getInfoAsync(THEME_FILE);
    if (!info.exists) return null;
    const content = await FileSystem.readAsStringAsync(THEME_FILE);
    const data = JSON.parse(content);
    return data.theme || null;
  } catch {
    return null;
  }
}

async function saveThemePref(theme: string) {
  try {
    await FileSystem.writeAsStringAsync(THEME_FILE, JSON.stringify({ theme }));
  } catch {}
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [isDark, setIsDark] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    readThemePref().then((val) => {
      if (val === "dark") setIsDark(true);
      else if (val === "light") setIsDark(false);
      else setIsDark(systemScheme === "dark");
      setLoaded(true);
    });
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    saveThemePref(next ? "dark" : "light");
  };

  const colors = isDark ? DARK_COLORS : LIGHT_COLORS;

  if (!loaded) return null;

  return (
    <ThemeContext.Provider value={{ colors, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
