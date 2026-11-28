"use client";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import { Moon, Sun } from "lucide-react";

/**
 * Toggles the `dark` class on <html> and remembers the choice.
 * Icons switch via CSS (`dark:` variant), so there is no hydration mismatch.
 */
export function ThemeToggle() {
  const toggle = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
    } catch {
      // Storage unavailable (private mode) — theme still switches for this visit.
    }
  };

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="outline"
            size="icon-xl"
            onClick={toggle}
            aria-label="Toggle dark mode"
          />
        }
      >
        <Moon className="dark:hidden" />
        <Sun className="hidden dark:block" />
      </TooltipTrigger>
      <TooltipContent side="bottom">Toggle theme</TooltipContent>
    </Tooltip>
  );
}
