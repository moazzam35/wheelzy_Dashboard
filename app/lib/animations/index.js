/**
 * animations/index.js
 * ─────────────────────────────────────────────────────────────
 * Single barrel export for the entire animation system.
 * Import everything from "@/lib/animations" in your components.
 *
 * Example:
 *   import { fadeUp, scaleIn, useReveal, spring, ease } from "@/lib/animations";
 */

export * from "./variants";
export * from "./transitions";
export * from "./hooks";
