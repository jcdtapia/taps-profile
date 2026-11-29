/** localStorage key that remembers the visitor's theme choice. */
export const THEME_STORAGE_KEY = "theme";

/**
 * Inline script that runs before first paint so the saved (or system) theme
 * is applied with no flash. Used by app/layout.tsx and app/global-error.tsx.
 */
export const themeScript = `
  (() => {
    try {
      var stored = localStorage.getItem("${THEME_STORAGE_KEY}}");
      var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      var theme = stored === "light" || stored === "dark" ? stored : (prefersDark ? "dark" : "light");
      document.documentElement.classList.toggle("dark", theme === "dark");
      document.documentElement.dataset.theme = theme;
    } catch (e) {}
  })();
`;
