"use client";

export function ThemeControl() {
  function toggleTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("sky-theme", next);
    } catch {
      // Private browsing may disallow persistent storage.
    }
  }

  return (
    <button className="theme-control" type="button" onClick={toggleTheme}>
      <span className="day-label">切换到白天模式</span>
      <span className="night-label">切换到夜间模式</span>
      <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <g className="day-icon">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3" />
        </g>
        <path className="night-icon" d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z" />
      </svg>
    </button>
  );
}
