"use client";
/**
 * MotionButton.jsx
 * ─────────────────────────────────────────────────────────────
 * Standardized interactive button with consistent hover/tap feedback.
 * Replaces the 30+ scattered `whileHover={{ scale: 1.08, y: -1 }} whileTap={{ scale: 0.93 }}`
 * patterns across the project.
 *
 * Variants:
 *   "icon"    — small square icon button (34×34), subtle scale
 *   "primary" — gold CTA button, scale + brightness
 *   "ghost"   — bordered ghost button, scale only
 *   "nav"     — sidebar nav item, x-slide only (no scale)
 *   "card"    — card hover, lift only (no scale)
 *
 * Usage:
 *   <MotionButton variant="icon" onClick={...} aria-label="Refresh">
 *     <RefreshCw size={14} />
 *   </MotionButton>
 *
 *   <MotionButton variant="primary" onClick={...}>
 *     Save Changes
 *   </MotionButton>
 */

import { motion } from "framer-motion";

const HOVER = {
  icon:    { scale: 1.06, y: -1 },
  primary: { scale: 1.02, filter: "brightness(1.08)" },
  ghost:   { scale: 1.015 },
  nav:     { x: 2 },
  card:    { y: -2 },
  subtle:  { opacity: 0.85 },
};

const TAP = {
  icon:    { scale: 0.93 },
  primary: { scale: 0.97 },
  ghost:   { scale: 0.97 },
  nav:     { scale: 0.98 },
  card:    { y: 0 },
  subtle:  { opacity: 0.7 },
};

const TRANSITION = {
  icon:    { duration: 0.15 },
  primary: { duration: 0.18 },
  ghost:   { duration: 0.15 },
  nav:     { duration: 0.12 },
  card:    { duration: 0.2 },
  subtle:  { duration: 0.12 },
};

export default function MotionButton({
  children,
  variant   = "ghost",
  onClick,
  disabled,
  style,
  className,
  title,
  type      = "button",
  "aria-label": ariaLabel,
}) {
  const hover = disabled ? {} : HOVER[variant] ?? HOVER.ghost;
  const tap   = disabled ? {} : TAP[variant]   ?? TAP.ghost;

  return (
    <motion.button
      type={type}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      whileHover={hover}
      whileTap={tap}
      transition={TRANSITION[variant]}
      style={{
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.45 : 1,
        ...style,
      }}
      className={className}
      title={title}
      aria-label={ariaLabel}
    >
      {children}
    </motion.button>
  );
}
