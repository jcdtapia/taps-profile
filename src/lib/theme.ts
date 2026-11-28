/** localStorage key that remembers the visitor's theme choice. */
export const THEME_STORAGE_KEY = "theme";

/**
 * Inline script that runs before first paint so the saved (or system) theme
 * is applied with no flash. Used by app/layout.tsx and app/global-error.tsx.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.classList.toggle("dark",t==="dark")}catch(e){}})();`;
