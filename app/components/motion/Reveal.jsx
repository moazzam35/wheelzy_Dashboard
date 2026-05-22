"use client";
/**
 * Reveal.jsx
 * ─────────────────────────────────────────────────────────────
 * Drop-in wrapper that animates any child when it enters the viewport.
 * Replaces all the scattered `{...fadeUp(delay)}` spread patterns.
 *
 * Usage:
 *   <Reveal>
 *     <MyCard />
 *   </Reveal>
 *
 *   <Reveal delay={0.1} variant="scale">
 *     <StatCard />
 *   </Reveal>
 *
 *   <Reveal as="section" className="my-section">
 *     <Content />
 *   </Reveal>
 */

import { motion } from "framer-motion";
import { useReveal, useReducedMotionVariants } from "@/lib/animations/hooks";
import { fadeUp, fadeUpSm, scaleIn, fadeIn } from "@/lib/animations/variants";

const VARIANT_MAP = {
  up:     fadeUp,
  upSm:   fadeUpSm,
  scale:  scaleIn,
  fade:   fadeIn,
};

export default function Reveal({
  children,
  variant  = "up",
  delay    = 0,
  duration,
  amount   = 0.12,
  once     = true,
  as       = "div",
  style,
  className,
}) {
  const [ref, isVisible] = useReveal({ amount, once });
  const baseVariants = VARIANT_MAP[variant] ?? fadeUp;

  // Respect OS reduce-motion preference
  const safeVariants = useReducedMotionVariants(baseVariants);

  // Allow per-instance delay override without mutating the shared variant object
  const variants = delay
    ? {
        ...safeVariants,
        visible: {
          ...safeVariants.visible,
          transition: {
            ...(safeVariants.visible?.transition ?? {}),
            delay,
            ...(duration ? { duration } : {}),
          },
        },
      }
    : safeVariants;

  const Tag = motion[as] ?? motion.div;

  return (
    <Tag
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
      style={style}
      className={className}
    >
      {children}
    </Tag>
  );
}
