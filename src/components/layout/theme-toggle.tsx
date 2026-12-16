"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const THEME_TRANSITION_MS = 450;

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);

    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const isDark = !mounted || resolvedTheme === "dark";

  const handleToggle = () => {
    const root = document.documentElement;
    root.classList.add("theme-transitioning");

    setTheme(isDark ? "light" : "dark");

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = window.setTimeout(() => {
      root.classList.remove("theme-transitioning");
      timeoutRef.current = null;
    }, THEME_TRANSITION_MS);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "Ativar tema claro" : "Ativar tema escuro"}
      title={isDark ? "Mudar para tema claro" : "Mudar para tema escuro"}
      className="group relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-transparent transition-all duration-300 hover:border-[var(--accent-primary)] active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
    >
      <span className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-dashed border-[var(--text-tertiary)]/50 transition-colors duration-300 group-hover:border-[var(--accent-primary)]/70">
        <Sun
          data-theme-icon
          aria-hidden="true"
          className={cn(
            "absolute h-4 w-4 text-[var(--accent-primary)] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
            isDark
              ? "rotate-0 scale-100 opacity-100 group-hover:rotate-45"
              : "rotate-90 scale-0 opacity-0",
          )}
        />
        <Moon
          data-theme-icon
          aria-hidden="true"
          className={cn(
            "absolute h-4 w-4 fill-[var(--accent-primary)] text-[var(--accent-primary)] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
            isDark
              ? "-rotate-90 scale-0 opacity-0"
              : "rotate-0 scale-100 opacity-100 group-hover:-rotate-12",
          )}
        />
      </span>
    </button>
  );
}
