"use client";
/**
 * AnimatedNumber.jsx
 * ─────────────────────────────────────────────────────────────
 * Counts up from 0 to a target value when it enters the viewport.
 * Used in KPI cards for the metric display value.
 *
 * Usage:
 *   <AnimatedNumber value={4820000} format="currency" />
 *   <AnimatedNumber value={247} />
 *   <AnimatedNumber value={18.4} format="percent" decimals={1} />
 *   <AnimatedNumber value={198000} prefix="$" suffix="K" divisor={1000} />
 */

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

function formatValue(raw, format, decimals, prefix, suffix, divisor) {
  const n = raw / (divisor ?? 1);
  if (format === "currency") {
    if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`;
    if (n >= 1_000)     return `$${(n / 1_000).toFixed(0)}K`;
    return `$${n.toFixed(decimals ?? 0)}`;
  }
  if (format === "percent") return `${n.toFixed(decimals ?? 1)}%`;
  return `${prefix ?? ""}${n.toFixed(decimals ?? 0)}${suffix ?? ""}`;
}

export default function AnimatedNumber({
  value,
  format,
  decimals,
  prefix,
  suffix,
  divisor,
  duration = 1.4,
  delay    = 0,
  style,
  className,
}) {
  const ref = useRef(null);
  const isVisible = useInView(ref, { once: true, amount: 0.5 });
  const shouldReduce = useReducedMotion();

  const [display, setDisplay] = useState(
    formatValue(0, format, decimals, prefix, suffix, divisor)
  );

  useEffect(() => {
    if (!isVisible) return;
    if (shouldReduce) {
      setDisplay(formatValue(value, format, decimals, prefix, suffix, divisor));
      return;
    }

    let startTime = null;
    const totalDuration = (duration + delay) * 1000;
    const delayMs = delay * 1000;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;

      if (elapsed < delayMs) {
        requestAnimationFrame(step);
        return;
      }

      const progress = Math.min((elapsed - delayMs) / (totalDuration - delayMs), 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * value;

      setDisplay(formatValue(current, format, decimals, prefix, suffix, divisor));

      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }, [isVisible, value, format, decimals, prefix, suffix, divisor, duration, delay, shouldReduce]);

  return (
    <span ref={ref} style={style} className={className}>
      {display}
    </span>
  );
}
