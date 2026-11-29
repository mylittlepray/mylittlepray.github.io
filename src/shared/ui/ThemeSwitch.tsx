import { useState } from "react";

export function ThemeSwitch() {
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === "light");
  function toggleTheme() {
    const theme = light ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    setLight(!light);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* Тема действует до обновления страницы. */
    }
  }
  return (
    <button
      className="theme-switch"
      role="switch"
      aria-checked={light}
      aria-label="Светлая тема"
      title={light ? "Включить тёмную тему" : "Включить светлую тему"}
      onClick={toggleTheme}
    >
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="M15.7 12.4A6.7 6.7 0 0 1 7.6 4.3a6.5 6.5 0 1 0 8.1 8.1Z" />
      </svg>
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <circle cx="10" cy="10" r="3" />
        <path d="M10 2v2m0 12v2M2 10h2m12 0h2M4.3 4.3l1.5 1.5m8.4 8.4 1.5 1.5m0-11.4-1.5 1.5m-8.4 8.4-1.5 1.5" />
      </svg>
    </button>
  );
}
