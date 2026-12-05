import { useEffect, useState } from "react";
import { ThemeContext } from "./themeContextValue";

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("lecturemind_theme");
    if (saved) return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  const [accentColor, setAccentColor] = useState(() => {
    return localStorage.getItem("lecturemind_accent") || "#7C3AED";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("lecturemind_theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.style.setProperty("--primary", accentColor);
    localStorage.setItem("lecturemind_accent", accentColor);
  }, [accentColor]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, accentColor, setAccentColor }}>
      {children}
    </ThemeContext.Provider>
  );
}
