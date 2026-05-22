"use client";
/**
 * hooks.js
 * ─────────────────────────────────────────────────────────────
 * Custom hooks for viewport-based and performance-aware animations.
 */

import { useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";

/**
 * useReveal
 * Returns a ref and a boolean `isVisible`.
 * Triggers once when the element enters the viewport.
 *
 * @param {object} options
 * @param {number}  options.amount  - 0–1, fraction of element visible before triggering (default 0.15)
 * @param {boolean} options.once    - only trigger once (default true)
 * @param {string}  options.margin  - rootMargin equivalent, e.g. "0px 0px -60px 0px"
 *
 * Usage:
 *   const [ref, isVisible] = useReveal();
 *   <motion.div ref={ref} animate={isVisible ? "visible" : "hidden"} variants={fadeUp} />
 */
export function useReveal({ amount = 0.15, once = true, margin = "0px 0px -40px 0px" } = {}) {
  const ref = useRef(null);
  const isVisible = useInView(ref, { amount, once, margin });
  return [ref, isVisible];
}

/**
 * useStaggerReveal
 * Returns a ref and a boolean for a container that stagger-animates its children.
 * Pair with staggerList / staggerKpi variants on the container,
 * and fadeUpSm / fadeUp variants on each child.
 *
 * Usage:
 *   const [ref, isVisible] = useStaggerReveal();
 *   <motion.ul ref={ref} variants={staggerList} initial="hidden" animate={isVisible ? "visible" : "hidden"}>
 *     {items.map(i => <motion.li variants={fadeUpSm} key={i.id} />)}
 *   </motion.ul>
 */
export function useStaggerReveal({ amount = 0.1, once = true } = {}) {
  const ref = useRef(null);
  const isVisible = useInView(ref, { amount, once });
  return [ref, isVisible];
}

/**
 * useReducedMotionVariants
 * Returns safe variants that respect the user's OS "reduce motion" preference.
 * Pass your normal variants; if reduced motion is on, all transitions become instant fades.
 *
 * Usage:
 *   const safeVariants = useReducedMotionVariants(fadeUp);
 *   <motion.div variants={safeVariants} initial="hidden" animate="visible" />
 */
export function useReducedMotionVariants(variants) {
  const shouldReduce = useReducedMotion();
  if (!shouldReduce) return variants;

  // Strip all y/x/scale transforms, keep only opacity
  return {
    hidden:  { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.01 } },
    exit:    { opacity: 0, transition: { duration: 0.01 } },
  };
}

/**
 * useChartReveal
 * Specialized hook for charts — triggers when 20% of the chart is visible.
 * Returns [ref, hasRevealed] where hasRevealed stays true permanently.
 *
 * Usage:
 *   const [chartRef, revealed] = useChartReveal();
 *   // Pass revealed as a prop to your chart component to start animations
 */
export function useChartReveal() {
  const ref = useRef(null);
  const isVisible = useInView(ref, { amount: 0.2, once: true });
  return [ref, isVisible];
}
