import Link from "next/link";
import { Sparkles, Shield } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B1E24] via-[#B83243] to-[#D4AF37] text-white shadow-md">
                <Sparkles className="h-4 w-4" />
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-royal text-lg font-bold tracking-wider">
                  NIMANTRIKA
                </span>
                <span className="text-[10px] tracking-[0.22em] text-[var(--accent-gold)] uppercase">
                  निमंत्रिका • Royal Invites
                </span>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[var(--text-muted)]">
              Create richly animated Indian digital invitations for Weddings,
              Engagements, Haldi, Mehendi, Housewarmings &amp; Celebrations with
              instant shareable links and QR codes.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 text-xs md:col-span-7 md:grid-cols-3">
            <div className="space-y-2.5">
              <p className="font-royal font-bold uppercase tracking-wider text-[var(--accent-gold)]">
                Explore
              </p>
              <ul className="space-y-2 text-[var(--text-muted)]">
                <li>
                  <Link href="/#templates" className="hover:text-[var(--text-primary)]">
                    Templates
                  </Link>
                </li>
                <li>
                  <Link href="/templates" className="hover:text-[var(--text-primary)]">
                    Template Heroes
                  </Link>
                </li>
                <li>
                  <Link href="/#how-it-works" className="hover:text-[var(--text-primary)]">
                    How It Works
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="font-royal font-bold uppercase tracking-wider text-[var(--accent-gold)]">
                Studio
              </p>
              <ul className="space-y-2 text-[var(--text-muted)]">
                <li>
                  <Link href="/dashboard" className="hover:text-[var(--text-primary)]">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard/create" className="hover:text-[var(--text-primary)]">
                    Create Invitation
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-[var(--text-primary)]">
                    Sign In
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="font-royal font-bold uppercase tracking-wider text-[var(--accent-gold)]">
                Legal
              </p>
              <ul className="space-y-2 text-[var(--text-muted)]">
                <li>
                  <Link
                    href="/privacy-policy"
                    className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
                  >
                    <Shield className="h-3 w-3 text-[var(--accent-gold)]" />
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)]">
          <p>© 2026 Nimantrika (निमंत्रिका). Crafted with love for Indian celebrations.</p>
          <Link href="/privacy-policy" className="hover:text-[var(--text-primary)]">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
