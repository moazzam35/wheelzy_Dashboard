# Animation System Migration Guide

## Folder Structure

```
app/
  lib/
    animations/
      index.js          ← barrel export (import everything from here)
      variants.js       ← all motion variant objects
      transitions.js    ← easing curves, durations, spring configs
      hooks.js          ← useReveal, useStaggerReveal, useChartReveal
  components/
    motion/
      index.js          ← barrel export for wrapper components
      Reveal.jsx        ← viewport-triggered entrance wrapper
      StaggerList.jsx   ← stagger container + StaggerItem child
      AnimatedNumber.jsx← count-up KPI numbers
      AnimatedProgressBar.jsx ← viewport-triggered progress bars
      MotionButton.jsx  ← standardized hover/tap button
```

---

## Before / After: Common Patterns

### 1. Inline fadeUp spread (workers, schedule, valuations pages)

**Before:**
```jsx
const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 14 },
  animate:    { opacity: 1, y: 0  },
  transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1], delay },
});

<motion.div {...fadeUp(0.06)}>
  <FilterBar />
</motion.div>
```

**After:**
```jsx
import { Reveal } from "@/components/motion";

<Reveal delay={0.06}>
  <FilterBar />
</Reveal>
```

---

### 2. KPI card stagger (dashboard page)

**Before:**
```jsx
{getKpiCards(T).map((k, i) => (
  <Card key={k.label} delay={i * 0.06}>
    ...
  </Card>
))}
// Card internally does:
// <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay, ease: EASE }}>
```

**After:**
```jsx
import { StaggerList, StaggerItem } from "@/components/motion";
import { staggerKpi } from "@/lib/animations";

// In KPISection:
const [ref, isVisible] = useStaggerReveal();

<motion.div
  ref={ref}
  variants={staggerKpi}
  initial="hidden"
  animate={isVisible ? "visible" : "hidden"}
  style={{ display: "grid", gridTemplateColumns: cols, gap: 10 }}
>
  {getKpiCards(T).map((k) => (
    <motion.div key={k.label} variants={fadeUp}>
      <KpiCard card={k} />
    </motion.div>
  ))}
</motion.div>
```

---

### 3. Worker/listing grid stagger

**Before:**
```jsx
{visible.map((w, i) => (
  <motion.div key={w.id} {...fadeUp(i * 0.04)}>
    <WorkerCard worker={w} />
  </motion.div>
))}
```

**After:**
```jsx
import { StaggerList, StaggerItem } from "@/components/motion";

<StaggerList style={{ display: "grid", gridTemplateColumns: "...", gap: 12 }}>
  {visible.map((w) => (
    <StaggerItem key={w.id}>
      <WorkerCard worker={w} />
    </StaggerItem>
  ))}
</StaggerList>
```

---

### 4. Progress bars (workers perf bars, valuation range bar)

**Before:**
```jsx
<div style={{ width: 40, height: 3, background: T.borderDim, borderRadius: 2, overflow: "hidden" }}>
  <div style={{ width: `${worker.perf}%`, height: "100%", background: color, borderRadius: 2 }} />
</div>
```
*(No animation at all — static)*

**After:**
```jsx
import { AnimatedProgressBar } from "@/components/motion";

<AnimatedProgressBar
  value={worker.perf}
  color={worker.perf > 85 ? T.green : worker.perf > 70 ? T.gold : T.danger}
  height={3}
/>
```

---

### 5. KPI metric numbers

**Before:**
```jsx
<div style={{ fontSize: 26, fontWeight: 800, color: T.white }}>
  {k.display}
</div>
```
*(Static text — no count-up)*

**After:**
```jsx
import { AnimatedNumber } from "@/components/motion";

<AnimatedNumber
  value={4820000}
  format="currency"
  style={{ fontSize: 26, fontWeight: 800, color: T.white, letterSpacing: "-0.04em" }}
/>
```

---

### 6. Icon-only header buttons

**Before:**
```jsx
<motion.button
  onClick={onRefresh}
  whileHover={{ scale: 1.08, y: -1 }}
  whileTap={{ scale: 0.93 }}
  title="Refresh data"
  style={{ width: 34, height: 34, ... }}
>
  <RefreshCw size={14} />
</motion.button>
```

**After:**
```jsx
import { MotionButton } from "@/components/motion";

<MotionButton
  variant="icon"
  onClick={onRefresh}
  aria-label="Refresh data"
  title="Refresh data"
  style={{ width: 34, height: 34, borderRadius: 9, ... }}
>
  <RefreshCw size={14} />
</MotionButton>
```

---

### 7. Dropdown / popover menus

**Before:**
```jsx
<AnimatePresence>
  {open && (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 6, scale: 0.96 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
    >
```

**After:**
```jsx
import { scaleIn } from "@/lib/animations";

<AnimatePresence>
  {open && (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
```

---

### 8. Modals

**Before:**
```jsx
<motion.div
  initial={{ opacity: 0, scale: 0.96, y: 12 }}
  animate={{ opacity: 1, scale: 1, y: 0 }}
  exit={{ opacity: 0, scale: 0.96, y: 12 }}
  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
>
```

**After:**
```jsx
import { modalVariant } from "@/lib/animations";

<motion.div
  variants={modalVariant}
  initial="hidden"
  animate="visible"
  exit="exit"
>
```

---

### 9. Right-side drawer (workers detail panel, schedule event drawer)

**Before:**
```jsx
initial: { x: "100%" }, animate: { x: 0 }, exit: { x: "100%" }
```

**After:**
```jsx
import { drawerRight, drawerBottom } from "@/lib/animations";

// Desktop:
<motion.div variants={drawerRight} initial="hidden" animate="visible" exit="exit" />

// Mobile:
<motion.div variants={drawerBottom} initial="hidden" animate="visible" exit="exit" />
```

---

### 10. Multi-step form step transitions (listing modal)

**Before:**
```jsx
<motion.div key={step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.22, ease: EASE }}>
```

**After:**
```jsx
import { slideLeft } from "@/lib/animations";

<AnimatePresence mode="wait">
  <motion.div key={step} variants={slideLeft} initial="hidden" animate="visible" exit="exit">
    {stepContent[step]}
  </motion.div>
</AnimatePresence>
```

---

### 11. Chart reveal (dashboard revenue, inquiry charts)

**Before:**
```jsx
// Charts just render immediately — no reveal animation
<ResponsiveContainer width="100%" height={220}>
  <AreaChart data={REVENUE_DATA}>
```

**After:**
```jsx
import { useChartReveal } from "@/lib/animations";

function RevenueSection() {
  const [chartRef, revealed] = useChartReveal();

  return (
    <Card>
      <div ref={chartRef}>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={REVENUE_DATA}>
            <Area
              // Recharts doesn't animate natively on scroll,
              // but you can use isAnimationActive={revealed}
              isAnimationActive={revealed}
              animationDuration={1200}
              animationEasing="ease-out"
              ...
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
```

---

## What to Remove / Tone Down

### Remove these patterns entirely:

1. **`whileHover={{ y: -3 }}` on every card in a grid** — only apply lift to featured/primary cards, not every item in a dense grid.

2. **`whileHover={{ scale: 1.08, y: -1 }}` on icon buttons** — scale 1.08 is too large for 34px buttons. Use `MotionButton variant="icon"` which uses scale 1.06.

3. **Infinite pulse on notification dot** — the `animate={{ scale: [1, 1.3, 1] }}` loop is distracting. Replace with a static dot or a single entrance pulse that stops.

4. **Stagger delays > 180ms total** — if you have 8 KPI cards at `i * 0.06`, the last card enters at 420ms. Cap at `Math.min(i * STAGGER_STEP, MAX_STAGGER)`.

5. **`transition: "all 0.15s"` in inline styles alongside Framer Motion** — mixing CSS transitions and Framer Motion on the same element causes conflicts. Pick one.

### Keep these patterns:

- Sidebar collapse spring — feels premium
- Active nav pill `layoutId` — smooth and correct
- Theme toggle icon swap — subtle and polished
- Modal backdrop fade + modal scale — standard and expected
- Login card shake on error — great UX feedback
- Toast slide-in from right — correct pattern

---

## Performance Rules

1. **Always use `once: true` in `useInView`** unless you specifically need re-trigger on scroll-out.

2. **Prefer `transform` and `opacity` only** — Framer Motion already does this, but avoid animating `width`, `height`, `padding`, or `margin` directly as they trigger layout recalculation.

3. **Use `will-change: transform` sparingly** — only on elements that animate continuously (spinners, progress bars). Don't apply globally.

4. **Disable animations on mobile for complex stagger lists** — if a list has 20+ items, reduce stagger to 0.02 or skip it on mobile.

5. **`useReducedMotion`** — already wired into `Reveal` and `useReducedMotionVariants`. All new components should respect it.

6. **Don't animate chart SVG paths directly** — use Recharts' built-in `isAnimationActive` + `animationDuration` instead of wrapping charts in Framer Motion.
