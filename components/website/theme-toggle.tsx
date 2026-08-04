"use client";

import { useSiteTheme } from "./use-site-theme";

const THEME_KEY = "atomiq:site-theme";

export default function ThemeToggle() {
  const theme = useSiteTheme();

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;

    // Suppress transitions across the swap — anything transitioning `color`
    // otherwise stays painted in the outgoing theme's colour. The forced
    // reflow commits the new palette while transitions are still off, so this
    // works synchronously instead of depending on a frame callback (rAF is
    // paused in a hidden tab, which would strand the attribute and kill every
    // transition on the site).
    root.setAttribute("data-theme-switching", "");
    root.setAttribute("data-theme", next);
    void root.offsetHeight;
    root.removeAttribute("data-theme-switching");

    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* private mode — apply for this session only */
    }
  }

  return (
    <button
      className="icon-btn"
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      title="Toggle theme"
    >
      <svg
        className="icon-sun"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4" />
      </svg>
      <svg
        className="icon-moon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    </button>
  );
}
