"use client"; // Error boundaries must be Client Components

import { container } from "@/components/sections/section";
import { Button, buttonVariants } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

/**
 * Error UI — catches runtime errors in this segment's page (the header and
 * footer from the root layout stay visible). `retry` re-renders the segment.
 */
export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    // Hook up an error-reporting service here if you add one.
    console.error(error);
  }, [error]);

  const digest =
    error instanceof Error && "digest" in error
      ? String((error as Error & { digest?: string }).digest ?? "")
      : "";

  return (
    <section className={`${container} py-24 text-center sm:py-32`}>
      <p className="text-sm font-medium text-muted-foreground">Error</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
        Something went wrong
      </h1>
      <p className="mx-auto mt-4 max-w-md text-muted-foreground">
        An unexpected error occurred while loading this page. Please try again.
      </p>
      {digest && (
        <p className="mt-2 font-mono text-xs text-muted-foreground">Ref: {digest}</p>
      )}
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Button size="xl" onClick={() => retry()}>
          <RotateCcw data-icon="inline-start" />
          Try again
        </Button>
        <Link
          href="/"
          className={buttonVariants({ variant: "secondary", size: "xl" })}
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
