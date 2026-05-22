"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useTheme } from "../../lib/ThemeContext";
import {
  TrendingUp, TrendingDown, Car, Gauge, Calendar, MapPin,
  Fuel, Settings2, Zap, Save, ChevronDown, BarChart2, Info,
  CheckCircle, Star, ChevronRight
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine
} from "recharts";

// ─── Tokens ───────────────────────────────────────────────────────────────────
const C = {
  bg:        "#0d0d10",
  surface:   "#111115",
  surface2:  "#18181e",
  border:    "rgba(201,168,76,0.18)",
  borderDim: "rgba(255,255,255,0.06)",
  text:      "#f0ede8",
  muted:     "#5a5a68",
  gold:      "#c9a84c",
  goldLight: "#e2c16e",
  goldDim:   "rgba(201,168,76,0.13)",
  danger:    "#e05252",
  dangerDim: "rgba(224,82,82,0.12)",
  green:     "#4ade80",
  greenDim:  "rgba(74,222,128,0.12)",
  blue:      "#60a5fa",
  blueDim:   "rgba(96,165,250,0.12)",
  violet:    "#a78bfa",
  violetDim: "rgba(167,139,250,0.12)",
};

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.32, delay, ease: [0.22, 1, 0.36, 1] },
});

// ─── Responsive hook ──────────────────────────────────────────────────────────
function useBreakpoint() {
  const [w, setW] = useState(1200);
  useEffect(() => {
    const update = () => setW(window.innerWidth);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return { isMobile: w < 640, isTablet: w < 1024, w };
}

// ─── Mock data ────────────────────────────────────────────────────────────────
const TREND_DATA = [
  { month: "Jun", value: 21400 }, { month: "Jul", value: 22100 },
  { month: "Aug", value: 21800 }, { month: "Sep", value: 22900 },
  { month: "Oct", value: 23400 }, { month: "Nov", value: 22700 },
  { month: "Dec", value: 23100 }, { month: "Jan", value: 24200 },
  { month: "Feb", value: 23800 }, { month: "Mar", value: 24600 },
  { month: "Apr", value: 25100 }, { month: "May", value: 24800 },
];

const DIST_DATA = [
  { range: "10–15k", count: 8 },  { range: "15–20k", count: 14 },
  { range: "20–25k", count: 22 }, { range: "25–30k", count: 18 },
  { range: "30–35k", count: 11 }, { range: "35–40k", count: 6 },
];

const CONDITION_DATA = [
  { condition: "Excellent", value: 28400 },
  { condition: "Good",      value: 24800 },
  { condition: "Fair",      value: 19200 },
  { condition: "Poor",      value: 13600 },
];

const SIMILAR = [
  { name: "2021 Toyota Camry SE",  mileage: "34,200 mi", price: "$23,400", delta: "+2%", condition: "Good" },
  { name: "2021 Toyota Camry XLE", mileage: "28,900 mi", price: "$26,100", delta: "+8%", condition: "Excellent" },
  { name: "2020 Toyota Camry SE",  mileage: "41,500 mi", price: "$21,800", delta: "-5%", condition: "Good" },
  { name: "2021 Toyota Camry LE",  mileage: "38,100 mi", price: "$22,900", delta: "+0%", condition: "Fair" },
];

const HISTORY = [
  { vehicle: "2019 Honda Accord EX",  value: "$19,400", date: "May 3, 2025",  status: "Sold" },
  { vehicle: "2020 Ford F-150 XLT",   value: "$34,700", date: "Apr 18, 2025", status: "Listed" },
  { vehicle: "2018 Chevrolet Malibu", value: "$14,200", date: "Mar 29, 2025", status: "Saved" },
];

const getInsights = (T) => [
  { icon: TrendingDown, color: T.danger, text: "Mileage is above market average, reducing value by ~8%" },
  { icon: TrendingUp,   color: T.green,  text: "This model holds strong resale value in your region" },
  { icon: Star,         color: T.gold,   text: "High buyer demand in the selected location this month" },
  { icon: Info,         color: T.blue,   text: "Automatic transmission adds ~$1,200 to estimated value" },
];

const BRANDS     = ["Toyota","Honda","Ford","Chevrolet","BMW","Mercedes","Hyundai","Kia","Tesla","Nissan"];
const MODELS     = ["Camry","Corolla","Civic","F-150","Malibu","Model 3","Elantra","Sonata"];
const YEARS      = Array.from({ length: 15 }, (_, i) => `${2025 - i}`);
const FUELS      = ["Gasoline","Diesel","Hybrid","Electric"];
const TRANS      = ["Automatic","Manual","CVT"];
const CONDITIONS = ["Excellent","Good","Fair","Poor"];
const LOCATIONS  = ["New York","Los Angeles","Chicago","Houston","Phoenix","Miami","Dallas"];

// ─── Atoms ────────────────────────────────────────────────────────────────────
const getAxisStyle = (T) => ({ fontSize: 10, fill: T.muted, fontFamily: "inherit" });

function ChartTooltip({ active, payload, label, prefix = "$" }) {
  const { T } = useTheme();
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: T.surface2, border: `1px solid ${T.borderDim}`,
      borderRadius: 8, padding: "8px 12px", fontSize: 12, color: T.text }}>
      <div style={{ color: T.muted, marginBottom: 3 }}>{label}</div>
      <div style={{ fontWeight: 600, color: T.gold }}>
        {prefix}{Number(payload[0].value).toLocaleString()}
      </div>
    </div>
  );
}

function SectionLabel({ children }) {
  const { T } = useTheme();
  return (
    <div style={{ fontSize: 11, fontWeight: 600, color: T.muted,
      letterSpacing: "0.07em", textTransform: "uppercase" }}>
      {children}
    </div>
  );
}

function InputField({ label, icon: Icon, placeholder, value, onChange }) {
  const { T } = useTheme();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={{ fontSize: 11, fontWeight: 600, color: T.muted,
        letterSpacing: "0.06em", textTransform: "uppercase" }}>{label}</label>
      <div style={{ position: "relative" }}>
        {Icon && <Icon size={13} color={T.muted} style={{ position: "absolute", left: 12,
          top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />}
        <input value={value} onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          style={{ width: "100%", background: T.surface2, border: `1px solid ${T.borderDim}`,
            borderRadius: 10, padding: Icon ? "11px 12px 11px 34px" : "11px 12px",
            fontSize: 14, color: T.text, outline: "none", boxSizing: "border-box",
            fontFamily: "inherit", WebkitAppearance: "none" }} />
      </div>
    </div>
  );
}

function SelectField({ label, icon: Icon, options, value, onChange }) {
  const { T } = useTheme();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={{ fontSize: 11, fontWeight: 600, color: T.muted,
        letterSpacing: "0.06em", textTransform: "uppercase" }}>{label}</label>
      <div style={{ position: "relative" }}>
        {Icon && <Icon size={13} color={T.muted} style={{ position: "absolute", left: 12,
          top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />}
        <select value={value} onChange={e => onChange(e.target.value)}
          style={{ width: "100%", background: T.surface2, border: `1px solid ${T.borderDim}`,
            borderRadius: 10, padding: Icon ? "11px 36px 11px 34px" : "11px 36px 11px 12px",
            fontSize: 14, color: value ? T.text : T.muted, outline: "none",
            boxSizing: "border-box", appearance: "none", WebkitAppearance: "none",
            fontFamily: "inherit", cursor: "pointer" }}>
          <option value="" disabled>Select…</option>
          {options.map(o => <option key={o} value={o} style={{ background: T.surface2 }}>{o}</option>)}
        </select>
        <ChevronDown size={13} color={T.muted} style={{ position: "absolute", right: 12,
          top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
      </div>
    </div>
  );
}

function ConditionPill({ label, active, onClick }) {
  const { T } = useTheme();
  return (
    <button onClick={onClick}
      style={{ flex: 1, padding: "9px 4px", borderRadius: 9, fontSize: 12, fontWeight: 600,
        cursor: "pointer", transition: "all 0.15s", border: `1px solid ${active ? T.gold : T.borderDim}`,
        background: active ? T.goldDim : "transparent", color: active ? T.goldLight : T.muted,
        fontFamily: "inherit", minWidth: 0 }}>
      {label}
    </button>
  );
}

function StatMini({ label, value, sub, color }) {
  const { T } = useTheme();
  const resolvedColor = color ?? T.gold;
  return (
    <div style={{ background: T.surface2, border: `1px solid ${T.borderDim}`,
      borderRadius: 12, padding: "14px 16px" }}>
      <div style={{ fontSize: 10, color: T.muted, marginBottom: 6, fontWeight: 600,
        letterSpacing: "0.06em", textTransform: "uppercase" }}>{label}</div>
      <div style={{ fontSize: 20, fontWeight: 700, color: resolvedColor, letterSpacing: "-0.02em" }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: T.muted, marginTop: 3 }}>{sub}</div>}
    </div>
  );
}

function ChartCard({ title, children, height = 200 }) {
  const { T } = useTheme();
  return (
    <div style={{ background: T.surface, border: `1px solid ${T.borderDim}`,
      borderRadius: 14, padding: "18px 16px" }}>
      <div style={{ fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 16 }}>{title}</div>
      <div style={{ height }}>{children}</div>
    </div>
  );
}

function HistoryBadge({ status }) {
  const { T } = useTheme();
  const map = {
    Sold:   { color: T.green,  bg: T.greenDim },
    Listed: { color: T.blue,   bg: T.blueDim },
    Saved:  { color: T.muted,  bg: "rgba(90,90,104,0.14)" },
  };
  const s = map[status] || map.Saved;
  return (
    <span style={{ display: "inline-block", fontSize: 11, fontWeight: 600,
      padding: "3px 10px", borderRadius: 20, color: s.color, background: s.bg, whiteSpace: "nowrap" }}>
      {status}
    </span>
  );
}

// ─── Result card ──────────────────────────────────────────────────────────────
function ResultCard({ isMobile }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      style={{ background: T.surface, border: `1px solid ${T.border}`,
        borderRadius: 16, padding: isMobile ? "20px 18px" : "26px 24px" }}>

      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: T.muted, letterSpacing: "0.07em",
          textTransform: "uppercase", marginBottom: 8 }}>Estimated Market Value</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }}>
          <span style={{ fontSize: isMobile ? 34 : 44, fontWeight: 800, color: T.text,
            letterSpacing: "-0.04em", lineHeight: 1 }}>$24,800</span>
          <span style={{ fontSize: 12, color: T.green, fontWeight: 600,
            background: T.greenDim, padding: "3px 10px", borderRadius: 20 }}>↑ 3.2%</span>
        </div>
        <div style={{ fontSize: 13, color: T.muted, marginTop: 8 }}>
          Range: <span style={{ color: T.text }}>$22,100 – $27,400</span>
        </div>
        <div style={{ height: 5, borderRadius: 5, background: T.borderDim, marginTop: 14, overflow: "hidden" }}>
          <motion.div
            initial={{ width: 0 }} animate={{ width: "64%" }}
            transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={{ height: "100%", borderRadius: 5,
              background: `linear-gradient(90deg, ${T.blue}, ${T.violet})` }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 5 }}>
          <span style={{ fontSize: 10, color: T.muted }}>$22,100</span>
          <span style={{ fontSize: 10, color: T.muted }}>$27,400</span>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 18 }}>
        <StatMini label="Trade-in"    value="$21,400" sub="Dealer estimate" color={T.blue} />
        <StatMini label="Private Sale" value="$26,200" sub="Direct buyer"   color={T.violet} />
        <StatMini label="Market Avg"  value="$24,800" sub="Last 30 days"   color={T.gold} />
        <StatMini label="Depreciation" value="−$1,840" sub="8.2% per year" color={T.danger} />
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "11px 14px",
        background: T.greenDim, borderRadius: 10, border: `1px solid rgba(74,222,128,0.15)`,
        flexWrap: "wrap" }}>
        <CheckCircle size={14} color={T.green} style={{ flexShrink: 0 }} />
        <span style={{ fontSize: 12, color: T.green, fontWeight: 500 }}>
          High confidence · Based on 340 comparable sales
        </span>
      </div>
    </motion.div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function VehicleValuation() {
  const { T } = useTheme();
  const { isMobile, isTablet } = useBreakpoint();
  const chartsRef = useRef(null);
  const chartsInView = useInView(chartsRef, { once: true, amount: 0.15 });

  const conditionChartRef = useRef(null);
  const conditionInView = useInView(conditionChartRef, { once: true, amount: 0.15 });

  const [form, setForm] = useState({
    brand: "", model: "", year: "", mileage: "",
    condition: "Good", fuel: "", transmission: "", location: ""
  });
  const [calculated, setCalculated] = useState(false);
  const [formOpen, setFormOpen]     = useState(true);

  const set = key => val => setForm(f => ({ ...f, [key]: val }));

  const handleCalculate = () => {
    setCalculated(true);
    if (isMobile) setFormOpen(false);
  };

  const twoCol = !isTablet; // desktop only

  return (
    <>
      {/* ── Header ── */}
      <motion.div {...fadeUp(0)} style={{ marginBottom: isMobile ? 20 : 28 }}>
        <div style={{ display: "flex", alignItems: "flex-start",
          justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <div>
            <h1 style={{ fontSize: isMobile ? 20 : 24, fontWeight: 700, color: T.text,
              margin: 0, letterSpacing: "-0.025em" }}>Vehicle Valuation</h1>
            <p style={{ margin: "5px 0 0", fontSize: 13, color: T.muted }}>
              Real-time estimated market value
            </p>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {!isMobile && (
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                style={{ display: "flex", alignItems: "center", gap: 6, padding: "9px 16px",
                  borderRadius: 10, background: "transparent", border: `1px solid ${T.borderDim}`,
                  cursor: "pointer", color: T.muted, fontSize: 13, fontFamily: "inherit" }}>
                <Save size={14} /> Save Report
              </motion.button>
            )}
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              onClick={handleCalculate}
              style={{ display: "flex", alignItems: "center", gap: 7,
                padding: isMobile ? "9px 14px" : "9px 18px",
                borderRadius: 10, background: T.gold, border: "none", cursor: "pointer",
                color: "#0d0d10", fontSize: 13, fontWeight: 700, fontFamily: "inherit" }}>
              <Zap size={14} strokeWidth={2.5} />
              {isMobile ? "Valuate" : "Run Valuation"}
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* ── Mobile: collapse form toggle after calculation ── */}
      {isMobile && calculated && (
        <motion.button {...fadeUp(0.04)}
          onClick={() => setFormOpen(o => !o)}
          style={{ width: "100%", display: "flex", alignItems: "center",
            justifyContent: "space-between", padding: "13px 16px",
            background: T.surface, border: `1px solid ${T.borderDim}`,
            borderRadius: 12, cursor: "pointer", color: T.text,
            fontSize: 13, fontWeight: 600, fontFamily: "inherit", marginBottom: 14 }}>
          <span>{formOpen ? "Hide" : "Edit"} Vehicle Details</span>
          <motion.span animate={{ rotate: formOpen ? 90 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronRight size={16} color={T.muted} />
          </motion.span>
        </motion.button>
      )}

      {/* ── Layout: two-col desktop, stacked tablet/mobile ── */}
      <div style={{
        display: twoCol ? "grid" : "flex",
        gridTemplateColumns: twoCol ? "340px 1fr" : undefined,
        flexDirection: twoCol ? undefined : "column",
        gap: isMobile ? 14 : 20,
        alignItems: "start",
      }}>

        {/* ── Input panel ── */}
        <AnimatePresence initial={false}>
          {(!isMobile || formOpen) && (
            <motion.div key="form"
              initial={isMobile ? { opacity: 0, height: 0 } : false}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: isMobile ? "hidden" : "visible" }}>
              <div style={{ background: T.surface, border: `1px solid ${T.borderDim}`,
                borderRadius: 16, padding: isMobile ? "18px 16px" : "22px 20px",
                display: "flex", flexDirection: "column", gap: 16 }}>

                {!isMobile && (
                  <div style={{ fontSize: 13, fontWeight: 600, color: T.text }}>
                    Vehicle Details
                  </div>
                )}

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <SelectField label="Brand"  icon={Car}      options={BRANDS} value={form.brand} onChange={set("brand")} />
                  <SelectField label="Model"  icon={Car}      options={MODELS} value={form.model} onChange={set("model")} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <SelectField label="Year"    icon={Calendar} options={YEARS}  value={form.year}     onChange={set("year")} />
                  <InputField  label="Mileage" icon={Gauge}    placeholder="e.g. 35,000" value={form.mileage} onChange={set("mileage")} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <SelectField label="Fuel"         icon={Fuel}      options={FUELS} value={form.fuel}         onChange={set("fuel")} />
                  <SelectField label="Transmission" icon={Settings2} options={TRANS} value={form.transmission} onChange={set("transmission")} />
                </div>
                <SelectField label="Location" icon={MapPin} options={LOCATIONS} value={form.location} onChange={set("location")} />

                {/* Condition pills */}
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <label style={{ fontSize: 11, fontWeight: 600, color: T.muted,
                    letterSpacing: "0.06em", textTransform: "uppercase" }}>Condition</label>
                  <div style={{ display: "flex", gap: 8 }}>
                    {CONDITIONS.map(c => (
                      <ConditionPill key={c} label={c} active={form.condition === c}
                        onClick={() => set("condition")(c)} />
                    ))}
                  </div>
                </div>

                <motion.button whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.97 }}
                  onClick={handleCalculate}
                  style={{ width: "100%", padding: "13px", borderRadius: 12, background: T.gold,
                    border: "none", cursor: "pointer", color: "#0d0d10", fontSize: 14,
                    fontWeight: 700, fontFamily: "inherit", display: "flex",
                    alignItems: "center", justifyContent: "center", gap: 8, marginTop: 2 }}>
                  <BarChart2 size={16} strokeWidth={2.5} /> Calculate Value
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Right: result + charts ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: isMobile ? 12 : 16, minWidth: 0 }}>

          {/* Result or placeholder */}
          <AnimatePresence mode="wait">
            {calculated ? (
              <ResultCard key="result" isMobile={isMobile} />
            ) : (
              <motion.div key="empty"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                style={{ background: T.surface, border: `1px solid ${T.borderDim}`,
                  borderRadius: 16, padding: isMobile ? "36px 20px" : "48px 24px",
                  textAlign: "center" }}>
                <BarChart2 size={28} color={T.muted} style={{ margin: "0 auto 12px" }} />
                <div style={{ fontSize: 13, color: T.muted, lineHeight: 1.6 }}>
                  Fill in vehicle details and tap{" "}
                  <strong style={{ color: T.text }}>Calculate Value</strong>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Charts */}
          <div ref={chartsRef} style={{ display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 12 : 14 }}>
            <ChartCard title="Market Trend — 12 Months" height={isMobile ? 165 : 190}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart key={chartsInView ? "visible" : "hidden"} data={TREND_DATA} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
                  <defs>
                    <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor={T.blue} stopOpacity={0.22} />
                      <stop offset="95%" stopColor={T.blue} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={T.borderDim} vertical={false} />
                  <XAxis dataKey="month" tick={getAxisStyle(T)} axisLine={false} tickLine={false}
                    interval={isMobile ? 2 : 0} />
                  <YAxis tick={getAxisStyle(T)} axisLine={false} tickLine={false}
                    tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip content={<ChartTooltip />} />
                  <Area type="monotone" dataKey="value" stroke={T.blue} strokeWidth={2}
                    fill="url(#blueGrad)" dot={false} activeDot={{ r: 4, fill: T.blue }}
                    isAnimationActive={chartsInView} animationDuration={1000} />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Price Distribution" height={isMobile ? 165 : 190}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart key={chartsInView ? "visible" : "hidden"} data={DIST_DATA} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={T.borderDim} vertical={false} />
                  <XAxis dataKey="range" tick={getAxisStyle(T)} axisLine={false} tickLine={false} />
                  <YAxis tick={getAxisStyle(T)} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTooltip prefix="" />}
                    cursor={{ fill: "rgba(255,255,255,0.04)" }} />
                  <Bar dataKey="count" fill={T.violet} radius={[4, 4, 0, 0]} maxBarSize={32}
                    isAnimationActive={chartsInView} animationDuration={1000} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>

          <div ref={conditionChartRef}>
            <ChartCard title="Value by Condition" height={isMobile ? 148 : 158}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart key={conditionInView ? "visible" : "hidden"} data={CONDITION_DATA} layout="vertical"
                  margin={{ top: 0, right: 12, left: 8, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={T.borderDim} horizontal={false} />
                  <XAxis type="number" tick={getAxisStyle(T)} axisLine={false} tickLine={false}
                    tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
                  <YAxis type="category" dataKey="condition" tick={getAxisStyle(T)}
                    axisLine={false} tickLine={false} width={58} />
                  <Tooltip content={<ChartTooltip />} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
                  <ReferenceLine x={24800} stroke={T.gold} strokeDasharray="4 3" strokeWidth={1.5}
                    label={{ value: "Yours", fill: T.gold, fontSize: 10, position: "insideTopRight" }} />
                  <Bar dataKey="value" fill={T.blue} radius={[0, 4, 4, 0]} maxBarSize={18}
                    isAnimationActive={conditionInView} animationDuration={1000} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </div>
      </div>

      {/* ── Insights ── */}
      <motion.div {...fadeUp(0.1)} style={{ marginTop: isMobile ? 20 : 26 }}>
        <SectionLabel>Valuation Insights</SectionLabel>
        <div style={{ display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          gap: 10, marginTop: 12 }}>
          {getInsights(T).map((ins, i) => {
            const Icon = ins.icon;
            return (
              <motion.div key={i} {...fadeUp(i * 0.06)}
                style={{ display: "flex", alignItems: "flex-start", gap: 12,
                  padding: "14px 16px", background: T.surface2,
                  border: `1px solid ${T.borderDim}`, borderRadius: 12 }}>
                <div style={{ width: 30, height: 30, borderRadius: 8, flexShrink: 0,
                  background: `${ins.color}18`, display: "flex",
                  alignItems: "center", justifyContent: "center", marginTop: 1 }}>
                  <Icon size={14} color={ins.color} strokeWidth={2} />
                </div>
                <p style={{ margin: 0, fontSize: 13, color: T.text, lineHeight: 1.55 }}>{ins.text}</p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* ── Similar vehicles ── */}
      <motion.div {...fadeUp(0.12)} style={{ marginTop: isMobile ? 22 : 28 }}>
        <SectionLabel>Similar Vehicles on Market</SectionLabel>
        <div style={{ display: "grid",
          gridTemplateColumns: isMobile ? "1fr 1fr" : isTablet ? "1fr 1fr" : "repeat(4,1fr)",
          gap: isMobile ? 10 : 12, marginTop: 12 }}>
          {SIMILAR.map((v, i) => (
            <motion.div key={i} {...fadeUp(i * 0.06)} whileHover={{ y: -2 }}
              style={{ background: T.surface, border: `1px solid ${T.borderDim}`,
                borderRadius: 14, padding: isMobile ? "14px 13px" : "16px 18px" }}>
              <div style={{ fontSize: isMobile ? 11 : 12, fontWeight: 600, color: T.text,
                marginBottom: 8, lineHeight: 1.4 }}>{v.name}</div>
              <div style={{ fontSize: 11, color: T.muted, marginBottom: 3 }}>{v.mileage}</div>
              <div style={{ fontSize: 11, color: T.muted, marginBottom: 12 }}>{v.condition}</div>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
                <span style={{ fontSize: isMobile ? 14 : 17, fontWeight: 700,
                  color: T.text, letterSpacing: "-0.02em" }}>{v.price}</span>
                <span style={{ fontSize: 11, fontWeight: 600,
                  color: v.delta.startsWith("+") ? T.green : T.danger }}>{v.delta}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* ── History ── */}
      <motion.div {...fadeUp(0.14)} style={{ marginTop: isMobile ? 22 : 28, paddingBottom: 40 }}>
        <SectionLabel>Valuation History</SectionLabel>

        {isMobile ? (
          /* Mobile: stacked cards */
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 12 }}>
            {HISTORY.map((h, i) => (
              <motion.div key={i} {...fadeUp(0.1 + i * 0.06)}
                style={{ background: T.surface2, border: `1px solid ${T.borderDim}`,
                  borderRadius: 12, padding: "14px 16px", display: "flex",
                  alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, color: T.text, fontWeight: 500, marginBottom: 4,
                    overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {h.vehicle}
                  </div>
                  <div style={{ fontSize: 11, color: T.muted }}>{h.date}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column",
                  alignItems: "flex-end", gap: 6, flexShrink: 0 }}>
                  <span style={{ fontSize: 15, fontWeight: 700, color: T.gold,
                    letterSpacing: "-0.01em" }}>{h.value}</span>
                  <HistoryBadge status={h.status} />
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Desktop: table */
          <div style={{ background: T.surface, border: `1px solid ${T.borderDim}`,
            borderRadius: 14, overflow: "hidden", marginTop: 12 }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: T.surface2, borderBottom: `1px solid ${T.borderDim}` }}>
                  {["Vehicle","Estimated Value","Date","Status"].map(h => (
                    <th key={h} style={{ padding: "10px 18px", textAlign: "left", fontSize: 11,
                      fontWeight: 600, color: T.muted, letterSpacing: "0.05em",
                      textTransform: "uppercase" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {HISTORY.map((h, i) => (
                  <motion.tr key={i}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 + i * 0.06 }}
                    whileHover={{ backgroundColor: "rgba(255,255,255,0.02)" }}
                    style={{ borderBottom: i < HISTORY.length - 1
                      ? `1px solid ${T.borderDim}` : "none" }}>
                    <td style={{ padding: "13px 18px", fontSize: 13, color: T.text }}>{h.vehicle}</td>
                    <td style={{ padding: "13px 18px", fontSize: 13, fontWeight: 700,
                      color: T.gold, letterSpacing: "-0.01em" }}>{h.value}</td>
                    <td style={{ padding: "13px 18px", fontSize: 12, color: T.muted }}>{h.date}</td>
                    <td style={{ padding: "13px 18px" }}><HistoryBadge status={h.status} /></td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>
    </>
  );
}