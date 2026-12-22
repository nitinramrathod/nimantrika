"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface InvitationLoaderProps {
  message?: string;
  subtext?: string;
}

export function InvitationLoader({
  message = "Unfolding your royal invitation...",
  subtext = "Preparing animations, music & moments",
}: InvitationLoaderProps) {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFF9EF] via-[#FAF0DD] to-[#F3E2C7] px-6 text-center dark:from-[#120A0D] dark:via-[#1D0F14] dark:to-[#0D0709]">
      {/* Ambient Glowing Aura */}
      <motion.div
        animate={{ scale: [1, 1.18, 1], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#D4AF37]/25 blur-[90px]"
      />

      {/* Floating Joyful Sparkles */}
      {[
        { x: -72, y: -54, delay: 0 },
        { x: 78, y: -42, delay: 0.5 },
        { x: -58, y: 64, delay: 0.9 },
        { x: 68, y: 58, delay: 1.3 },
      ].map((dot, idx) => (
        <motion.span
          key={idx}
          initial={{ opacity: 0.2, y: dot.y }}
          animate={{
            opacity: [0.2, 1, 0.2],
            y: [dot.y, dot.y - 16, dot.y],
            scale: [0.8, 1.25, 0.8],
          }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            delay: dot.delay,
            ease: "easeInOut",
          }}
          style={{ x: dot.x }}
          className="pointer-events-none absolute h-2 w-2 rounded-full bg-[#D4AF37] shadow-[0_0_12px_#D4AF37]"
        />
      ))}

      {/* Rotating Mandala & Central Crest */}
      <div className="relative flex h-32 w-32 items-center justify-center">
        <motion.svg
          viewBox="0 0 120 120"
          animate={{ rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 h-full w-full text-[#C9A45C]"
          fill="none"
        >
          <circle
            cx="60"
            cy="60"
            r="54"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <circle
            cx="60"
            cy="60"
            r="44"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.6"
          />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <circle
              key={deg}
              cx={60 + 54 * Math.cos((deg * Math.PI) / 180)}
              cy={60 + 54 * Math.sin((deg * Math.PI) / 180)}
              r="2.8"
              fill="#D4AF37"
            />
          ))}
        </motion.svg>

        <motion.svg
          viewBox="0 0 100 100"
          animate={{ rotate: -360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute h-22 w-22 text-[#8B1E24] dark:text-[#E5C178]"
          fill="none"
        >
          <polygon
            points="50,6 62,38 94,50 62,62 50,94 38,62 6,50 38,38"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeOpacity="0.55"
          />
        </motion.svg>

        <motion.div
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8B1E24] via-[#B83243] to-[#D4AF37] text-white shadow-xl shadow-[#8B1E24]/30"
        >
          <Sparkles className="h-6 w-6" />
        </motion.div>
      </div>

      {/* Animated Text & Progress Shimmer */}
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mt-7 font-display text-2xl font-bold text-[#641E32] dark:text-[#F6E5C0] sm:text-3xl"
      >
        {message}
      </motion.p>
      <p className="mt-1.5 text-xs font-medium tracking-wider text-[#641E32]/70 uppercase dark:text-[#F6E5C0]/70">
        {subtext}
      </p>

      <div className="mt-6 h-1.5 w-48 overflow-hidden rounded-full bg-[#C9A45C]/25">
        <motion.div
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 1.35, repeat: Infinity, ease: "easeInOut" }}
          className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#8B1E24] via-[#D4AF37] to-[#8B1E24]"
        />
      </div>
    </div>
  );
}
