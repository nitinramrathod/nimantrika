import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Converts any string into a URL-safe lowercase slug.
 */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Generates a 6-character lowercase alphanumeric code mixing letters and numbers.
 */
export function generateUniqueCode(length = 6): string {
  const letters = "abcdefghijklmnopqrstuvwxyz";
  const digits = "0123456789";
  const all = letters + digits;
  const chars: string[] = [];
  for (let i = 0; i < length; i++) {
    chars.push(all[Math.floor(Math.random() * all.length)]);
  }
  const hasLetter = chars.some((c) => letters.includes(c));
  const hasDigit = chars.some((c) => digits.includes(c));
  if (!hasLetter) {
    chars[0] = letters[Math.floor(Math.random() * letters.length)];
  }
  if (!hasDigit && length > 1) {
    chars[length - 1] = digits[Math.floor(Math.random() * digits.length)];
  }
  return chars.join("");
}

/**
 * Formats a date input as DD-MM-YYYY for URL slugs.
 */
export function formatDateForSlug(dateInput?: string | Date): string {
  if (!dateInput) return "";
  const d = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (Number.isNaN(d.getTime())) return "";
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

/**
 * Builds a shareable slug from Bride & Groom names + wedding date + a 6-char alphanumeric code.
 */
export function buildCoupleSlug(
  partnerOneName?: string,
  partnerTwoName?: string,
  hostNames?: string,
  title?: string,
  mainEventDate?: string | Date,
  code?: string
): string {
  const p1 = (partnerOneName || "").trim();
  const p2 = (partnerTwoName || "").trim();
  let base = "";
  if (p1 && p2) {
    base = slugify(`${p1}-weds-${p2}`);
  } else if (p1) {
    base = slugify(p1);
  } else if ((hostNames || "").trim()) {
    base = slugify(hostNames || "");
  } else {
    base = slugify(title || "invitation");
  }
  const safeBase = base || "invitation";
  const datePart = formatDateForSlug(mainEventDate);
  return datePart
    ? `${safeBase}-${datePart}-${code || generateUniqueCode(6)}`
    : `${safeBase}-${code || generateUniqueCode(6)}`;
}

/**
 * Returns the public base URL of the application.
 */
export function getAppUrl(): string {
  return (
    process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") ||
    "http://localhost:3000"
  );
}

/**
 * Builds the full public shareable invitation URL for a given slug.
 */
export function getInviteUrl(slug: string): string {
  return `${getAppUrl()}/invite/${slug}`;
}

/**
 * Formats an ISO date string into a warm, readable Indian event date.
 */
export function formatEventDate(dateInput: string | Date): string {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (Number.isNaN(date.getTime())) return "Date TBA";
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

/**
 * Sanitizes a phone number for tel: and WhatsApp links.
 */
export function formatPhoneForWhatsApp(phone: string): string {
  const digits = phone.replace(/[^\d]/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

/**
 * Builds an optimized Cloudinary delivery URL when given a URL.
 */
export function getOptimizedImageUrl(url: string, width = 1200): string {
  if (!url) return "";
  if (url.includes("res.cloudinary.com") && url.includes("/upload/")) {
    return url.replace("/upload/", `/upload/f_auto,q_auto,w_${width}/`);
  }
  return url;
}
