/**
 * variants.js
 * ─────────────────────────────────────────────────────────────
 * Reusable Framer Motion variant objects.
 * Every component in the project should pull from here instead
 * of writing inline initial/animate/exit objects.
 *
 * Usage:
 *   import { fadeUp, scaleIn, slideRight } from "@/lib/animations/variants";
 *   <motion.div variants={fadeUp} initial="hidden" animate="visible" />
 */

import { ease, duration } from "./transitions";

// ─── FADE UP ──────────────────────────────────────────────────
// Primary entrance for cards, sections, list items.
export const fadeUp = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0,  transition: { duration: duration.slow,   ease: ease.out    } },
  exit:    { opacity: 0, y: 8,              transition: { duration: duration.fast,   ease: ease.smooth } },
};

// Tighter version for small elements (badges, chips, table rows)
export const fadeUpSm = {
  hidden:  { opacity: 0, y: 8  },
  visible: { opacity: 1, y: 0, transition: { duration: duration.normal, ease: ease.snappy } },
  exit:    { opacity: 0, y: 4,             transition: { duration: duration.fast,   ease: ease.smooth } },
};

// ─── FADE IN ──────────────────────────────────────────────────
// For overlays, backdrops, tooltips — no Y movement.
export const fadeIn = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: duration.normal, ease: ease.smooth } },
  exit:    { opacity: 0,             transition: { duration: duration.fast,   ease: ease.smooth } },
};

// ─── SCALE IN ─────────────────────────────────────────────────
// Dropdowns, popovers, quick-add menus.
export const scaleIn = {
  hidden:  { opacity: 0, scale: 0.95, y: 6  },
  visible: { opacity: 1, scale: 1,    y: 0,  transition: { duration: duration.fast,   ease: ease.snappy } },
  exit:    { opacity: 0, scale: 0.96, y: 4,              transition: { duration: duration.fast,   ease: ease.smooth } },
};

// ─── MODAL ────────────────────────────────────────────────────
// Center-screen modals (scale + fade).
export const modalVariant = {
  hidden:  { opacity: 0, scale: 0.96, y: 12 },
  visible: { opacity: 1, scale: 1,    y: 0,  transition: { duration: duration.normal, ease: ease.snappy } },
  exit:    { opacity: 0, scale: 0.96, y: 12,             transition: { duration: duration.normal, ease: ease.smooth } },
};

// ─── DRAWER ───────────────────────────────────────────────────
// Right-side detail panels.
export const drawerRight = {
  hidden:  { x: "100%", opacity: 0 },
  visible: { x: 0,      opacity: 1, transition: { duration: duration.slow,   ease: ease.out    } },
  exit:    { x: "100%", opacity: 0,             transition: { duration: duration.normal, ease: ease.smooth } },
};

// Bottom sheet (mobile).
export const drawerBottom = {
  hidden:  { y: "100%", opacity: 0 },
  visible: { y: 0,      opacity: 1, transition: { duration: duration.slow,   ease: ease.out    } },
  exit:    { y: "100%", opacity: 0,             transition: { duration: duration.normal, ease: ease.smooth } },
};

// ─── SLIDE ────────────────────────────────────────────────────
// Multi-step form step transitions.
export const slideLeft = {
  hidden:  { opacity: 0, x: 20  },
  visible: { opacity: 1, x: 0,  transition: { duration: duration.normal, ease: ease.snappy } },
  exit:    { opacity: 0, x: -20,             transition: { duration: duration.fast,   ease: ease.smooth } },
};

export const slideRight = {
  hidden:  { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0,  transition: { duration: duration.normal, ease: ease.snappy } },
  exit:    { opacity: 0, x: 20,             transition: { duration: duration.fast,   ease: ease.smooth } },
};

// ─── STAGGER CONTAINER ────────────────────────────────────────
// Wrap a list with this; children use fadeUpSm or fadeUp.
export const staggerList = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.055, delayChildren: 0 } },
};

// Slower stagger for KPI cards (more dramatic first-load feel)
export const staggerKpi = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

// ─── TOAST / NOTIFICATION ─────────────────────────────────────
export const toastVariant = {
  hidden:  { opacity: 0, x: 48,  scale: 0.92 },
  visible: { opacity: 1, x: 0,   scale: 1,   transition: { duration: duration.normal, ease: ease.snappy } },
  exit:    { opacity: 0, x: 48,  scale: 0.92,             transition: { duration: duration.fast,   ease: ease.smooth } },
};

// ─── ICON SWAP (theme toggle, etc.) ──────────────────────────
export const iconSwapIn = {
  hidden:  { rotate: -20, opacity: 0, scale: 0.8 },
  visible: { rotate: 0,   opacity: 1, scale: 1,   transition: { duration: duration.instant, ease: ease.snappy } },
  exit:    { rotate: 20,  opacity: 0, scale: 0.8,             transition: { duration: duration.instant, ease: ease.smooth } },
};

// ─── PROGRESS BAR ─────────────────────────────────────────────
// Use as animate prop directly (not a variant object).
// Example: <motion.div animate={progressBar(75)} />
export const progressBar = (pct, delay = 0) => ({
  width: `${pct}%`,
  transition: { duration: 1.1, delay, ease: ease.out },
});

// ─── HOVER PRESETS ────────────────────────────────────────────
// Use as whileHover prop. Keep subtle — no more than 2px lift.
export const hoverLift = { y: -2, transition: { duration: 0.2, ease: ease.out } };
export const hoverLiftSm = { y: -1, transition: { duration: 0.15, ease: ease.out } };
export const hoverScale = { scale: 1.03, transition: { duration: 0.18, ease: ease.out } };
export const hoverScaleSm = { scale: 1.015, transition: { duration: 0.15, ease: ease.out } };

// ─── TAP PRESETS ──────────────────────────────────────────────
export const tapScale = { scale: 0.97 };
export const tapScaleSm = { scale: 0.98 };
