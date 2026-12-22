"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { LogOut, X, Loader2 } from "lucide-react";

interface SignOutConfirmModalProps {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => Promise<void> | void;
}

export function SignOutConfirmModal({
  open,
  onCancel,
  onConfirm,
}: SignOutConfirmModalProps) {
  const [mounted, setMounted] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !signingOut) onCancel();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, signingOut, onCancel]);

  if (!mounted) return null;

  const handleConfirm = async () => {
    setSigningOut(true);
    try {
      await onConfirm();
    } finally {
      setSigningOut(false);
    }
  };

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => !signingOut && onCancel()}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 12 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="relative w-full max-w-sm rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              disabled={signingOut}
              onClick={onCancel}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--bg-secondary)]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8B1E24]/15 text-[#8B1E24] dark:text-[#E5C178]">
              <LogOut className="h-5 w-5" />
            </div>

            <h2 className="mt-4 font-display text-2xl font-bold text-[var(--text-primary)]">
              Sign Out of Nimantrika?
            </h2>
            <p className="mt-1.5 text-sm text-[var(--text-muted)]">
              You will need to sign in again to access your dashboard and manage your invitations.
            </p>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                disabled={signingOut}
                onClick={onCancel}
                className="rounded-full border border-[var(--border-subtle)] px-5 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-secondary)] disabled:opacity-50"
              >
                Stay Signed In
              </button>
              <button
                type="button"
                disabled={signingOut}
                onClick={handleConfirm}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#8B1E24] to-[#B83243] px-5 py-2 text-xs font-semibold text-white shadow-md transition hover:brightness-110 disabled:opacity-60"
              >
                {signingOut && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                Yes, Sign Out
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
