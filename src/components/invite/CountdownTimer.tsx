"use client";

import { useEffect, useState } from "react";

interface CountdownTimerProps {
  targetDate: string;
  accentClass?: string;
  boxClass?: string;
  labelClass?: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateTimeLeft(targetDate: string): TimeLeft {
  const target = new Date(targetDate).getTime();
  if (Number.isNaN(target)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false };
  }
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

export function CountdownTimer({
  targetDate,
  accentClass = "text-[#D4AF37]",
  boxClass = "border border-current/20 bg-black/15 backdrop-blur-sm",
  labelClass = "opacity-75",
}: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(targetDate)
  );

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(targetDate));
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  if (timeLeft.isPast) {
    return (
      <div
        className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wider uppercase ${boxClass}`}
      >
        <span className={accentClass}>✦</span>
        Event Celebrated! Thank You for Your Blessings
        <span className={accentClass}>✦</span>
      </div>
    );
  }

  const units = [
    { label: "Days", value: String(timeLeft.days).padStart(2, "0") },
    { label: "Hours", value: String(timeLeft.hours).padStart(2, "0") },
    { label: "Mins", value: String(timeLeft.minutes).padStart(2, "0") },
    { label: "Secs", value: String(timeLeft.seconds).padStart(2, "0") },
  ];

  return (
    <div className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-md mx-auto">
      {units.map((u) => (
        <div
          key={u.label}
          className={`flex flex-col items-center justify-center rounded-2xl px-2 py-3 sm:px-4 sm:py-4 ${boxClass}`}
        >
          <span
            className={`font-royal text-2xl font-bold tabular-nums sm:text-4xl ${accentClass}`}
          >
            {u.value}
          </span>
          <span
            className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] ${labelClass}`}
          >
            {u.label}
          </span>
        </div>
      ))}
    </div>
  );
}
