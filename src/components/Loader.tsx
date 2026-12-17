"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { resume } from "@/content/resume";

const SESSION_KEY = "ts-loader-seen";
const RING_RADIUS = 54;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function Loader() {
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(0);
  const [folded, setFolded] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === "1";

    if (prefersReduced || alreadySeen) {
      setVisible(false);
      return;
    }

    const proxy = { value: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        window.sessionStorage.setItem(SESSION_KEY, "1");
        setVisible(false);
      },
    });

    tl.to(proxy, {
      value: 100,
      duration: 1.05,
      ease: "power2.inOut",
      onUpdate: () => {
        setCount(Math.round(proxy.value));
      },
    })
      .call(() => setFolded(true))
      .to({}, { duration: 0.42 })
      .call(() => setExiting(true))
      .to({}, { duration: 0.35 });

    return () => {
      tl.kill();
    };
  }, []);

  if (!visible) return null;

  const dashOffset = RING_CIRCUMFERENCE * (1 - count / 100);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio: ${count} percent`}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-background transition-all duration-300 ${
        exiting ? "pointer-events-none opacity-0 blur-md" : "opacity-100 blur-0"
      }`}
    >
      <div className="relative flex h-36 w-36 items-center justify-center">
        <svg
          viewBox="0 0 128 128"
          className={`h-36 w-36 transition-transform duration-500 ease-out ${
            folded ? "scale-75 opacity-85" : "scale-100 opacity-100"
          }`}
          aria-hidden="true"
        >
          {/* Subtle track */}
          <circle
            cx="64"
            cy="64"
            r={RING_RADIUS}
            fill="none"
            stroke="rgba(242, 238, 232, 0.08)"
            strokeWidth="1.25"
          />
          {/* Luminous lavender progress ring */}
          <circle
            cx="64"
            cy="64"
            r={RING_RADIUS}
            fill="none"
            stroke="#C9A0F0"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            transform="rotate(-90 64 64)"
            style={{
              filter: "drop-shadow(0 0 8px rgba(201, 160, 240, 0.45))",
            }}
          />
        </svg>

        {/* Counter morphs into TS monogram at 100 */}
        <span
          className={`absolute font-mono text-sm tracking-[0.18em] text-foreground tabular-nums transition-all duration-300 ${
            folded ? "scale-75 opacity-0 blur-xs" : "scale-100 opacity-100"
          }`}
        >
          {String(count).padStart(2, "0")}
        </span>

        <span
          className={`absolute font-serif text-4xl tracking-tight text-accent transition-all duration-400 ${
            folded
              ? "scale-100 opacity-100 blur-0"
              : "scale-110 opacity-0 blur-sm"
          }`}
        >
          {resume.profile.monogram}
        </span>
      </div>
    </div>
  );
}
