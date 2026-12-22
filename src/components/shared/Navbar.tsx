"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Sparkles, LayoutDashboard, LogOut, Menu, X, ShieldCheck } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { SignOutConfirmModal } from "./SignOutConfirmModal";
import { useState } from "react";

export function Navbar() {
  const { data: session, status } = useSession();
  const [open, setOpen] = useState(false);
  const [signOutModalOpen, setSignOutModalOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B1E24] via-[#B83243] to-[#D4AF37] text-white shadow-md shadow-[#8B1E24]/20 transition-transform group-hover:scale-105">
            <Sparkles className="h-4 w-4" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-royal text-lg font-bold tracking-wider text-[var(--text-primary)]">
              NIMANTRIKA
            </span>
            <span className="text-[10px] tracking-[0.22em] text-[var(--accent-gold)] uppercase">
              निमंत्रिका • Royal Invites
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
          <Link
            href="/#templates"
            className="text-[var(--text-muted)] transition hover:text-[var(--text-primary)]"
          >
            Templates
          </Link>
          <Link
            href="/#how-it-works"
            className="text-[var(--text-muted)] transition hover:text-[var(--text-primary)]"
          >
            How It Works
          </Link>
          <Link
            href="/#features"
            className="text-[var(--text-muted)] transition hover:text-[var(--text-primary)]"
          >
            Features
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          {status === "authenticated" && session?.user ? (
            <>
              {session.user.role === "admin" ? (
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-gold)]"
                >
                  <ShieldCheck className="h-4 w-4 text-[var(--accent-gold)]" />
                  Admin Panel
                </Link>
              ) : (
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-gold)]"
                >
                  <LayoutDashboard className="h-4 w-4 text-[var(--accent-gold)]" />
                  Dashboard
                </Link>
              )}
              <button
                type="button"
                onClick={() => setSignOutModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-[var(--text-muted)] transition hover:text-[var(--accent-royal)]"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-full px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition hover:text-[var(--accent-royal)]"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-gradient-to-r from-[#8B1E24] to-[#B83243] px-5 py-2 text-sm font-semibold text-white shadow-md shadow-[#8B1E24]/25 transition hover:brightness-110"
              >
                Create Invite
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)]"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium">
            <Link href="/#templates" onClick={() => setOpen(false)}>
              Templates
            </Link>
            <Link href="/#how-it-works" onClick={() => setOpen(false)}>
              How It Works
            </Link>
            <Link href="/#features" onClick={() => setOpen(false)}>
              Features
            </Link>
            <hr className="border-[var(--border-subtle)]" />
            {status === "authenticated" ? (
              <>
                <Link
                  href={session?.user?.role === "admin" ? "/admin" : "/dashboard"}
                  onClick={() => setOpen(false)}
                  className="font-semibold text-[var(--accent-royal)]"
                >
                  {session?.user?.role === "admin"
                    ? "Go to Admin Panel"
                    : "Go to Dashboard"}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setSignOutModalOpen(true);
                  }}
                  className="text-left text-[var(--text-muted)]"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <div className="flex gap-3 pt-1">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-full border border-[var(--border-subtle)] py-2 text-center"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-full bg-[#8B1E24] py-2 text-center text-white"
                >
                  Create Invite
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
      <SignOutConfirmModal
        open={signOutModalOpen}
        onCancel={() => setSignOutModalOpen(false)}
        onConfirm={() => signOut({ callbackUrl: "/" })}
      />
    </header>
  );
}
