"use client"; // Error boundaries must be Client Components

import { themeScript } from "@/lib/theme";
import { Button } from "@/components/ui/button";
import "./globals.css";

/**
 * Global error UI — last-resort boundary for errors thrown in the root layout
 * or template. It replaces the whole document, so it renders its own
 * <html>/<body> and re-applies the theme itself.
 */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>Something went wrong</title>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="grid min-h-screen place-items-center bg-background p-6 text-center font-sans text-foreground">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">
            Something went wrong
          </h1>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            A critical error stopped the site from loading.
          </p>
          <Button size="xl" className="mt-8" onClick={() => retry()}>
            Try again
          </Button>
        </div>
      </body>
    </html>
  );
}
