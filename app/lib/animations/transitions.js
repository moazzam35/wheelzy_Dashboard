/**
 * transitions.js
 * ─────────────────────────────────────────────────────────────
 * Shared timing curves and spring configs.
 * Import these everywhere instead of writing raw arrays inline.
 *
 * Philosophy: match Linear / Stripe / Vercel — fast in, slow out,
 * never bouncy on data-heavy UI.
 */

// ─── Cubic-bezier easing curves ──────────────────────────────
export const ease = {
  /** Default: fast acceleration, smooth deceleration. Use for most entrances. */
  out:    [0.16, 1, 0.3, 1],
  /** Snappy: for small UI elements (badges, chips, tooltips). */
  snappy: [0.22, 1, 0.36, 1],
  /** Smooth: for large panels, drawers, modals. */
  smooth: [0.4, 0, 0.2, 1],
  /** Linear: for continuous animations (spinners, progress). */
  linear: "linear",
  /** Standard CSS ease-in-out for simple hover transitions. */
  inOut:  "easeInOut",
};

// ─── Duration scale ───────────────────────────────────────────
export const duration = {
  instant:  0.1,   // micro-interactions (icon swap)
  fast:     0.16,  // dropdowns, tooltips
  normal:   0.24,  // modals, cards
  slow:     0.38,  // page sections, large panels
  verySlow: 0.6,   // hero entrances, first-load KPIs
};

// ─── Spring presets ───────────────────────────────────────────
export const spring = {
  /** Sidebar collapse / expand */
  sidebar:  { type: "spring", stiffness: 340, damping: 36 },
  /** Active nav indicator (layoutId) */
  navPill:  { type: "spring", stiffness: 420, damping: 34 },
  /** Toggle switch thumb */
  toggle:   { type: "spring", stiffness: 320, damping: 30 },
  /** Modal / drawer entrance */
  modal:    { type: "spring", stiffness: 280, damping: 28 },
  /** Gentle card lift */
  lift:     { type: "spring", stiffness: 260, damping: 24 },
  /** Snappy button press feedback */
  button:   { type: "spring", stiffness: 400, damping: 20 },
};

// ─── Stagger helpers ──────────────────────────────────────────
/**
 * Returns a staggerChildren config for a motion container.
 * @param {number} staggerMs  - delay between children in seconds (default 0.06)
 * @param {number} delayStart - initial delay before first child (default 0)
 */
export const staggerContainer = (staggerMs = 0.06, delayStart = 0) => ({
  hidden:  {},
  visible: {
    transition: {
      staggerChildren:  staggerMs,
      delayChildren:    delayStart,
    },
  },
});

/**
 * Cap stagger delay so the last item never feels laggy.
 * Use: delay = Math.min(index * STAGGER_STEP, MAX_STAGGER)
 */
export const STAGGER_STEP = 0.055;
export const MAX_STAGGER  = 0.18; // never more than 180ms total offset
