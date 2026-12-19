"use client";

import { useState } from "react";
import { toast } from "sonner";
import { HeartHandshake, Loader2, CheckCircle2 } from "lucide-react";

interface RsvpSectionProps {
  slug: string;
  isPreview?: boolean;
  cardClass?: string;
  buttonClass?: string;
}

export function RsvpSection({
  slug,
  isPreview = false,
  cardClass = "border border-current/20 bg-white/80 dark:bg-black/30 backdrop-blur-md",
  buttonClass = "bg-[#8B1E24] text-white",
}: RsvpSectionProps) {
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [attending, setAttending] = useState<"yes" | "no" | "maybe">("yes");
  const [guestCount, setGuestCount] = useState(2);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isPreview) {
      toast.info("RSVP submission is active on the published public link.");
      return;
    }
    if (!guestName.trim()) {
      toast.error("Please enter your name");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`/api/public/invite/${slug}/rsvp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guestName,
          phone,
          attending,
          guestCount,
          message,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not submit RSVP");

      setSubmitted(true);
      toast.success("Thank you! Your RSVP & blessings have been recorded.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to submit RSVP");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className={`mx-auto max-w-lg rounded-3xl p-8 text-center ${cardClass}`}>
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
        <h3 className="mt-3 font-display text-2xl font-bold">
          Dhanyavaad, {guestName}!
        </h3>
        <p className="mt-2 text-sm opacity-80">
          Your response and warm blessings have been shared with the hosts.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`mx-auto max-w-lg rounded-3xl p-6 sm:p-8 shadow-xl ${cardClass}`}
    >
      <div className="flex items-center justify-center gap-2 text-center">
        <HeartHandshake className="h-5 w-5 opacity-80" />
        <h3 className="font-display text-2xl font-bold sm:text-3xl">
          Best Wishes &amp; RSVP
        </h3>
      </div>
      <p className="mt-1 text-center text-xs opacity-75">
        Send your warm wishes &amp; blessings and confirm your presence
      </p>

      <div className="mt-6 space-y-4 text-left">
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider opacity-75">
            Your Name *
          </label>
          <input
            type="text"
            required
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="e.g. Mr. & Mrs. Kulkarni"
            className="w-full rounded-xl border border-current/20 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-current"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider opacity-75">
              Attending?
            </label>
            <select
              value={attending}
              onChange={(e) =>
                setAttending(e.target.value as "yes" | "no" | "maybe")
              }
              className="w-full rounded-xl border border-current/20 bg-transparent px-3 py-2.5 text-sm outline-none"
            >
              <option value="yes" className="text-black">
                Joyfully Attending
              </option>
              <option value="maybe" className="text-black">
                May Attend
              </option>
              <option value="no" className="text-black">
                Sending Blessings
              </option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider opacity-75">
              Guests
            </label>
            <input
              type="number"
              min={1}
              max={20}
              value={guestCount}
              onChange={(e) => setGuestCount(Number(e.target.value) || 1)}
              className="w-full rounded-xl border border-current/20 bg-transparent px-3 py-2.5 text-sm outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider opacity-75">
            Phone (Optional)
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98..."
            className="w-full rounded-xl border border-current/20 bg-transparent px-4 py-2.5 text-sm outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider opacity-75">
            Blessings or Note
          </label>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Wishing you a lifetime of happiness..."
            className="w-full rounded-xl border border-current/20 bg-transparent px-4 py-2.5 text-sm outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className={`inline-flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold shadow-md transition hover:brightness-110 disabled:opacity-60 ${buttonClass}`}
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          Send RSVP &amp; Blessings
        </button>
      </div>
    </form>
  );
}
