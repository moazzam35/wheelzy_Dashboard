"use client";
/**
 * StaggerList.jsx
 * ─────────────────────────────────────────────────────────────
 * Viewport-triggered stagger container.
 * Wrap any list of items — children animate in sequence when
 * the container enters the viewport.
 *
 * Usage:
 *   <StaggerList>
 *     {workers.map(w => (
 *       <StaggerItem key={w.id}>
 *         <WorkerCard worker={w} />
 *       </StaggerItem>
 *     ))}
 *   </StaggerList>
 *
 *   // Custom stagger speed and delay
 *   <StaggerList stagger={0.04} delayStart={0.1}>
 *     ...
 *   </StaggerList>
 */

import { motion } from "framer-motion";
import { useStaggerReveal } from "@/lib/animations/hooks";
import { fadeUpSm } from "@/lib/animations/variants";
import { MAX_STAGGER } from "@/lib/animations/transitions";

// ─── Container ────────────────────────────────────────────────
export default function StaggerList({
  children,
  stagger     = 0.055,
  delayStart  = 0,
  amount      = 0.1,
  as          = "div",
  style,
  className,
}) {
  const [ref, isVisible] = useStaggerReveal({ amount });

  const containerVariants = {
    hidden:  {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren:   delayStart,
      },
    },
  };

  const Tag = motion[as] ?? motion.div;

  return (
    <Tag
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
      style={style}
      className={className}
    >
      {children}
    </Tag>
  );
}

// ─── Item ─────────────────────────────────────────────────────
// Use inside StaggerList. Inherits stagger timing from parent.
export function StaggerItem({ children, style, className }) {
  return (
    <motion.div
      variants={fadeUpSm}
      style={style}
      className={className}
    >
      {children}
    </motion.div>
  );
}
