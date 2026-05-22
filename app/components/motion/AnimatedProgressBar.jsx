"use client";
/**
 * AnimatedProgressBar.jsx
 * ─────────────────────────────────────────────────────────────
 * A progress bar that animates from 0 → value when it enters the viewport.
 * Replaces all the scattered inline `initial={{ width: 0 }} animate={{ width: "X%" }}`
 * patterns across workers, dashboard, and valuations pages.
 *
 * Usage:
 *   <AnimatedProgressBar value={87} color={T.green} />
 *   <AnimatedProgressBar value={64} color={T.gold} height={5} delay={0.2} />
 *   <AnimatedProgressBar value={100} color={T.violet} height={3} rounded />
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ease } from "@/lib/animations/transitions";

export default function AnimatedProgressBar({
  value,
  color,
  height    = 3,
  delay     = 0,
  duration  = 1.1,
  rounded   = true,
  trackColor,
  style,
}) {
  const ref = useRef(null);
  const isVisible = useInView(ref, { once: true, amount: 0.5 });

  const radius = rounded ? 99 : 2;

  return (
    <div
      ref={ref}
      style={{
        height,
        background: trackColor ?? "rgba(255,255,255,0.06)",
        borderRadius: radius,
        overflow: "hidden",
        ...style,
      }}
    >
      <motion.div
        initial={{ width: 0 }}
        animate={isVisible ? { width: `${Math.min(Math.max(value, 0), 100)}%` } : { width: 0 }}
        transition={{ duration, delay, ease: ease.out }}
        style={{
          height: "100%",
          background: color,
          borderRadius: radius,
          boxShadow: `0 0 8px ${color}55`,
        }}
      />
    </div>
  );
}
