"use client";

import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function getSnapshot(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getServerSnapshot(): Theme {
  return "light";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const selectTheme = (next: Theme) => {
    if (next === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Ignore storage errors in restricted environments
    }
    listeners.forEach((listener) => listener());
  };

  return (
    <div
      role="group"
      aria-label="Theme switcher"
      className="inline-flex items-center rounded-full border border-black/[.08] bg-zinc-100/80 p-0.5 dark:border-white/[.12] dark:bg-zinc-900"
    >
      <button
        type="button"
        onClick={() => selectTheme("light")}
        aria-label="Light theme"
        aria-pressed={theme === "light"}
        className={`inline-flex h-6 w-7 items-center justify-center rounded-full transition-colors ${
          theme === "light"
            ? "bg-white text-black shadow-xs dark:bg-zinc-800 dark:text-white"
            : "text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white"
        }`}
      >
        <svg
          className="h-3.5 w-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
      </button>
      <button
        type="button"
        onClick={() => selectTheme("dark")}
        aria-label="Dark theme"
        aria-pressed={theme === "dark"}
        className={`inline-flex h-6 w-7 items-center justify-center rounded-full transition-colors ${
          theme === "dark"
            ? "bg-white text-black shadow-xs dark:bg-zinc-800 dark:text-white"
            : "text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white"
        }`}
      >
        <svg
          className="h-3.5 w-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      </button>
    </div>
  );
}
