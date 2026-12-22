import crypto from "crypto";
import fs from "fs";
import path from "path";

function normalizeEnvValue(val?: string): string {
  if (!val) return "";
  return val.trim().replace(/^["']|["']$/g, "").trim();
}

function readEnvFileVar(key: string): string {
  const files = [".env.local", ".env"];
  for (const file of files) {
    try {
      const fullPath = path.join(/*turbopackIgnore: true*/ process.cwd(), file);
      if (!fs.existsSync(fullPath)) continue;
      const content = fs.readFileSync(fullPath, "utf8");
      for (const rawLine of content.split(/\r?\n/)) {
        const line = rawLine.trim();
        if (!line || line.startsWith("#")) continue;
        const eqIdx = line.indexOf("=");
        if (eqIdx === -1) continue;
        const k = line.slice(0, eqIdx).trim();
        if (k === key) {
          return normalizeEnvValue(line.slice(eqIdx + 1));
        }
      }
    } catch {
      // Ignore file read errors in serverless/edge environments
    }
  }
  return "";
}

export function getEnvAdminCredentials(): {
  email: string;
  password: string;
} | null {
  const email = (
    readEnvFileVar("ADMIN_EMAIL") || normalizeEnvValue(process.env.ADMIN_EMAIL)
  ).toLowerCase();
  const password =
    readEnvFileVar("ADMIN_PASSWORD") ||
    normalizeEnvValue(process.env.ADMIN_PASSWORD);
  if (!email || !password) return null;
  return { email, password };
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const envCreds = getEnvAdminCredentials();
  if (!envCreds) return false;
  return (
    safeEqual(email.trim().toLowerCase(), envCreds.email) &&
    safeEqual(password.trim(), envCreds.password)
  );
}
