import { useEffect, useState } from "react";

export default function useDarkMode(defaultPref = "dark") {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme") || defaultPref;
    } catch {
      return defaultPref;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("theme-dark");
      root.classList.remove("theme-light");
    } else {
      root.classList.add("theme-light");
      root.classList.remove("theme-dark");
    }
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);

  return [theme, setTheme];
}
