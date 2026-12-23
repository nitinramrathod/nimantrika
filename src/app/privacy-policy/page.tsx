import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";

export const metadata = {
  title: "Privacy Policy | Nimantrika",
  description:
    "How Nimantrika collects, stores, and protects your account, invitation details, photos, and guest RSVPs.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-royal)] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>

        <div className="mt-4 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#8B1E24]/15 text-[#8B1E24] dark:text-[#E5C178]">
            <Shield className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-gold)]">
              Legal &amp; Trust
            </p>
            <h1 className="font-display text-4xl font-bold text-[var(--text-primary)]">
              Privacy Policy
            </h1>
          </div>
        </div>

        <p className="mt-3 text-xs text-[var(--text-muted)]">
          Last updated: December 2026
        </p>

        <div className="mt-8 space-y-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 text-sm leading-relaxed text-[var(--text-muted)] shadow-sm sm:p-9">
          <section className="space-y-2">
            <h2 className="font-royal text-base font-bold text-[var(--text-primary)]">
              1. Information We Collect
            </h2>
            <p>
              When you register or sign in to Nimantrika, we collect your name,
              email address, and optional profile avatar. When you create an
              invitation, we store the event details, venue information, family
              contacts, and photos you choose to provide.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-royal text-base font-bold text-[var(--text-primary)]">
              2. Public Invitation Links &amp; Guest RSVPs
            </h2>
            <p>
              Published invitations are accessible via their unique shareable URL
              (`/invite/your-slug`) and QR code. Guest RSVPs, attendance counts,
              and blessings submitted on an invitation are visible only to the
              invitation owner in their private dashboard.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-royal text-base font-bold text-[var(--text-primary)]">
              3. Media Storage (Cloudinary)
            </h2>
            <p>
              Uploaded couple portraits, gallery photos, and user avatars are
              stored securely using signed Cloudinary uploads. When you delete an
              invitation from your dashboard, its associated uploaded media assets
              are automatically cleaned up.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-royal text-base font-bold text-[var(--text-primary)]">
              4. Authentication, Sessions &amp; Cookies
            </h2>
            <p>
              We use HTTP-only session cookies for authentication and a short-lived
              view deduplication cookie to ensure accurate invitation view counts.
              Passwords are hashed using industry-standard bcrypt encryption and
              are never stored in plain text.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-royal text-base font-bold text-[var(--text-primary)]">
              5. Your Control &amp; Data Deletion
            </h2>
            <p>
              You can edit your profile, change your password, switch any
              invitation between Draft and Published, or permanently delete your
              invitations at any time from your Nimantrika Dashboard.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
