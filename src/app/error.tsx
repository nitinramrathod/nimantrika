"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
      <h2 className="font-display text-3xl font-bold text-[var(--text-primary)]">
        Something went wrong
      </h2>
      <p className="mt-2 max-w-md text-sm text-[var(--text-muted)]">
        We encountered an unexpected issue. Please try again or return home.
      </p>
      <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-full bg-[#8B1E24] px-6 py-2.5 text-sm font-semibold text-white"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-full border border-[var(--border-subtle)] px-6 py-2.5 text-sm font-semibold"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
