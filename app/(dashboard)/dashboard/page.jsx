"use client";
import { useState, useEffect, useRef } from "react";
import { motion, useSpring, useInView, AnimatePresence } from "framer-motion";
import { useTheme } from "../../lib/ThemeContext";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts";
import AnimatedNumber from "../../components/motion/AnimatedNumber";
import {
  ArrowUpRight, ArrowDownRight, ChevronRight, Minus,
  MessageSquare, CheckCircle2, Star, AlertCircle, Flame, Truck,
  CalendarDays, Plus, Share2, Phone, Download, Award,
} from "lucide-react";

// ─── DESIGN TOKENS — Gold/Dark Luxury ─────────────────────────
const EASE = [0.16, 1, 0.3, 1];
const EASE_OUT = [0.0, 0.0, 0.2, 1];

// ─── RESPONSIVE HOOK ──────────────────────────────────────────
function useWindowWidth() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const handler = () => setW(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return w;
}

// ─── DATA ─────────────────────────────────────────────────────
const REVENUE_DATA = [
  { m: "Nov", rev: 3240, exp: 1820, pro: 1420 },
  { m: "Dec", rev: 3890, exp: 2010, pro: 1880 },
  { m: "Jan", rev: 3620, exp: 1950, pro: 1670 },
  { m: "Feb", rev: 4150, exp: 2240, pro: 1910 },
  { m: "Mar", rev: 4480, exp: 2380, pro: 2100 },
  { m: "Apr", rev: 4820, exp: 2560, pro: 2260 },
];

const getInventoryData = (T) => [
  { name: "Luxury SUV",   value: 35, color: T.violet  },
  { name: "Sports Cars",  value: 22, color: T.blue    },
  { name: "Sedans",       value: 18, color: T.emerald },
  { name: "Electric",     value: 15, color: T.gold    },
  { name: "Convertibles", value: 10, color: T.yellow    },
];

const INQUIRY_DATA = [
  { d: "Mon", inq: 42, res: 38 },
  { d: "Tue", inq: 58, res: 51 },
  { d: "Wed", inq: 71, res: 64 },
  { d: "Thu", inq: 63, res: 57 },
  { d: "Fri", inq: 89, res: 78 },
  { d: "Sat", inq: 94, res: 82 },
  { d: "Sun", inq: 47, res: 43 },
];

const LISTINGS = [
  { id: 1, v: "Lamborghini Urus Performante", yr: 2024, price: 289000, views: 4821, inq: 34, status: "active",  days: 7  },
  { id: 2, v: "Ferrari SF90 Stradale",        yr: 2023, price: 498000, views: 3204, inq: 22, status: "active",  days: 12 },
  { id: 3, v: "Porsche 911 GT3 RS",           yr: 2024, price: 224000, views: 2891, inq: 19, status: "pending", days: 5  },
  { id: 4, v: "Bentley Bentayga EWB",         yr: 2024, price: 312000, views: 2147, inq: 15, status: "active",  days: 21 },
  { id: 5, v: "Rolls-Royce Ghost",            yr: 2023, price: 374000, views: 1893, inq: 12, status: "sold",    days: 18 },
  { id: 6, v: "McLaren 765LT Spider",         yr: 2023, price: 382000, views: 1654, inq: 11, status: "active",  days: 9  },
  { id: 7, v: "Range Rover SV Autobiography", yr: 2024, price: 198000, views: 1429, inq: 9,  status: "active",  days: 14 },
];

const getTopVehicles = (T) => [
  { name: "Lamborghini Urus Performante", score: 96, views: 4821, trend: "up",     color: T.violet  },
  { name: "Ferrari SF90 Stradale",        score: 89, views: 3204, trend: "up",     color: T.blue    },
  { name: "Porsche 911 GT3 RS",           score: 82, views: 2891, trend: "up",     color: T.emerald },
  { name: "Bentley Bentayga EWB",         score: 74, views: 2147, trend: "stable", color: T.gold    },
  { name: "McLaren 765LT Spider",         score: 68, views: 1654, trend: "down",   color: T.rose    },
];

const getActivity = (T) => [
  { text: "New inquiry on Lamborghini Urus Performante", sub: "From: m.wilson@email.com",      time: "2m",  icon: MessageSquare, color: T.blue    },
  { text: "Rolls-Royce Ghost — Deal Closed ($374K)",    sub: "Client: James Forsythe",         time: "45m", icon: CheckCircle2,  color: T.emerald },
  { text: "5-star review from Michael T.",              sub: "Ferrari SF90 Stradale",           time: "2h",  icon: Star,          color: T.gold    },
  { text: "AI Pricing Alert: Bentley Bentayga",         sub: "Consider 3.2% price reduction",  time: "3h",  icon: AlertCircle,   color: T.rose    },
  { text: "Porsche 911 GT3 RS — Trending",              sub: "847 views in the last 12 hours", time: "4h",  icon: Flame,         color: T.violet  },
  { text: "McLaren 765LT delivery confirmed",           sub: "Delivery window: May 14, 2–4PM", time: "5h",  icon: Truck,         color: T.cyan    },
];

const getSchedule = (T) => [
  { time: "09:00", type: "Test Drive", client: "James Richardson", vehicle: "Lamborghini Urus",    status: "confirmed", color: T.emerald },
  { time: "11:30", type: "Valuation",  client: "Sarah Chen",       vehicle: "Ferrari 488 Pista",   status: "confirmed", color: T.emerald },
  { time: "14:00", type: "Meeting",    client: "Robert Hayes",     vehicle: "Bentley Flying Spur", status: "pending",   color: T.gold    },
  { time: "16:30", type: "Paperwork",  client: "Emily Watson",     vehicle: "Rolls-Royce Ghost",   status: "confirmed", color: T.emerald },
];

const getHealthMetrics = (T) => [
  { label: "Listing Quality",  val: 94, color: T.violet  },
  { label: "Pricing Accuracy", val: 87, color: T.blue    },
  { label: "Response Score",   val: 91, color: T.emerald },
  { label: "Satisfaction",     val: 96, color: T.gold    },
];

const getMarket = (T) => [
  { brand: "McLaren",     searches: "3.6K", change: +31.8, bar: 35, color: T.blue    },
  { brand: "Lamborghini", searches: "8.4K", change: +24.3, bar: 80, color: T.violet  },
  { brand: "Ferrari",     searches: "7.2K", change: +18.7, bar: 72, color: T.emerald },
  { brand: "Porsche",     searches: "9.2K", change: +12.1, bar: 88, color: T.gold    },
  { brand: "Bentley",     searches: "4.9K", change:  -2.4, bar: 47, color: T.rose    },
];

const getDeliveries = (T) => [
  { v: "Lamborghini Urus",       client: "A. Reynolds", eta: "Today, 3PM", status: "In Transit", prog: 82, color: T.emerald },
  { v: "Porsche 911 GT3 RS",     client: "K. Morrison", eta: "Tomorrow",   status: "Prep",       prog: 45, color: T.violet  },
  { v: "Bentley Continental GT", client: "J. Sterling", eta: "May 14",     status: "Scheduled",  prog: 15, color: T.blue    },
];

const getKpiCards = (T) => [
  { label: "Total Revenue",   display: "$4.82M", trend: +12.4, sub: "vs last month",      icon: "◈", color: T.violet,  glow: T.violetDim  },
  { label: "Active Listings", display: "247",    trend:  +8.1, sub: "36 new this month",  icon: "◉", color: T.emerald, glow: T.emerDim    },
  { label: "Open Inquiries",  display: "64",     trend:  -3.2, sub: "7 unread today",     icon: "◎", color: T.blue,    glow: T.blueDim    },
  { label: "Avg. Sale Price", display: "$198K",  trend:  +5.7, sub: "across all brands",  icon: "◈", color: T.gold,    glow: T.goldDim    },
  { label: "Conversion Rate", display: "18.4%",  trend:  +2.1, sub: "industry avg 14.2%", icon: "◉", color: T.cyan,    glow: T.cyanDim    },
  { label: "Monthly Growth",  display: "9.6%",   trend:  +1.3, sub: "MoM acceleration",   icon: "◎", color: T.blue,    glow: T.blueGlow   },
];

const REVIEWS = [
  { name: "Michael T.", rating: 5, text: "Exceptional service. My Ferrari SF90 was flawless.", time: "2d ago" },
  { name: "Sarah K.",   rating: 5, text: "Best luxury car purchase experience I've ever had.",  time: "5d ago" },
  { name: "Robert H.",  rating: 4, text: "Very professional, slight delay on paperwork.",       time: "1w ago" },
];

const getSales = (T) => [
  { v: "Ferrari SF90 Stradale", price: 498000, client: "C. Anderson", date: "Today", color: T.violet  },
  { v: "Rolls-Royce Ghost",     price: 374000, client: "J. Forsythe", date: "May 9", color: T.blue    },
  { v: "Lamborghini Urus",      price: 289000, client: "M. Sterling", date: "May 7", color: T.emerald },
];

const getDealer = (T) => [
  { label: "Leads Generated",    val: "382",   change: "+28",   color: T.violet  },
  { label: "Deals Closed",       val: "47",    change: "+12",   color: T.emerald },
  { label: "Listings Viewed",    val: "18.4K", change: "+6.2K", color: T.blue    },
  { label: "Avg Days on Market", val: "14.2d", change: "−2.1d", color: T.gold    },
];

const getQuick = (T) => [
  { label: "Add Listing",    icon: Plus,     color: T.violet  },
  { label: "New Valuation",  icon: Award,    color: T.blue    },
  { label: "Share Listing",  icon: Share2,   color: T.emerald },
  { label: "Contact Client", icon: Phone,    color: T.gold    },
  { label: "Export Data",    icon: Download, color: T.cyan    },
];

// ─── UTILS ────────────────────────────────────────────────────
function fp(p) {
  if (p >= 1_000_000) return "$" + (p / 1_000_000).toFixed(2) + "M";
  if (p >= 1_000)     return "$" + (p / 1_000).toFixed(0) + "K";
  return "$" + p;
}

// ─── PRIMITIVES ───────────────────────────────────────────────
function Card({ children, style, glowColor, delay = 0, noAnim = false }) {
  const { T } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const content = (
    <motion.div
      whileHover={{
        y: -2,
        boxShadow: glowColor ? `${T.shadowLg}, 0 0 40px ${glowColor}33` : T.shadowLg,
        borderColor: "rgba(201,168,76,0.3)",
      }}
      transition={{ duration: 0.25, ease: EASE }}
      style={{
        background: T.glass,
        backdropFilter: "blur(24px) saturate(1.5)",
        WebkitBackdropFilter: "blur(24px) saturate(1.5)",
        border: `1px solid ${T.border}`,
        borderRadius: 18,
        overflow: "hidden",
        boxShadow: T.shadowMd,
        position: "relative",
        ...style,
      }}
    >
      <div style={{
        position: "absolute", top: 0, left: "10%", right: "10%", height: 1,
        background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.22), transparent)",
        pointerEvents: "none",
      }} />
      {children}
    </motion.div>
  );

  if (noAnim) return content;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.5, delay, ease: EASE }}
    >
      {content}
    </motion.div>
  );
}

function SH({ title, sub, action, accent }) {
  const { T } = useTheme();
  return (
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 22 }}>
      <div>
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          fontSize: 12, fontWeight: 700, color: T.hi,
          letterSpacing: "0.05em", textTransform: "uppercase",
          fontFamily: "'DM Mono', 'Fira Code', monospace",
        }}>
          {accent && (
            <div style={{
              width: 6, height: 6, borderRadius: "50%",
              background: accent,
              boxShadow: `0 0 8px ${accent}`,
            }} />
          )}
          {title}
        </div>
        {sub && (
          <div style={{ fontSize: 11, color: T.dim, marginTop: 4, fontFamily: "'DM Mono', monospace" }}>{sub}</div>
        )}
      </div>
      {action && (
        <motion.button
          whileHover={{ opacity: 1, x: 2, color: T.violet }}
          transition={{ duration: 0.18 }}
          style={{
            fontSize: 10, color: T.mid, fontWeight: 600,
            background: "none", border: "none", cursor: "pointer",
            display: "flex", alignItems: "center", gap: 3,
            opacity: 0.6, letterSpacing: "0.06em", textTransform: "uppercase",
            fontFamily: "'DM Mono', monospace",
          }}
        >
          {action} <ChevronRight size={11} />
        </motion.button>
      )}
    </div>
  );
}

const getStatusConfig = (T) => ({
  active:    { label: "Active",    color: T.emerald, bg: "rgba(74,222,128,0.1)"  },
  pending:   { label: "Pending",   color: T.gold,    bg: "rgba(226,193,110,0.12)"  },
  sold:      { label: "Sold",      color: T.violet,  bg: "rgba(201,168,76,0.12)"  },
  confirmed: { label: "Confirmed", color: T.emerald, bg: "rgba(74,222,128,0.1)"  },
});

function Badge({ status }) {
  const { T } = useTheme();
  const STATUS_CONFIG = getStatusConfig(T);
  const cfg = STATUS_CONFIG[status] || { label: status, color: T.muted, bg: T.surface2 };
  return (
    <span style={{
      fontSize: 9, fontWeight: 700, padding: "3px 9px", borderRadius: 20,
      background: cfg.bg,
      color: cfg.color,
      border: `1px solid ${cfg.color}44`,
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      boxShadow: `0 0 12px ${cfg.color}22`,
    }}>
      {cfg.label}
    </span>
  );
}

function Chip({ val }) {
  const { T } = useTheme();
  const up = val > 0;
  const Icon = up ? ArrowUpRight : ArrowDownRight;
  const color = up ? T.emerald : T.rose;
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      style={{
        display: "flex", alignItems: "center", gap: 3,
        padding: "3px 8px", borderRadius: 20,
        background: up ? "rgba(74,222,128,0.1)" : "rgba(224,82,82,0.1)",
        border: `1px solid ${up ? "rgba(74,222,128,0.28)" : "rgba(224,82,82,0.28)"}`,
        boxShadow: `0 0 12px ${color}22`,
      }}
    >
      <Icon size={10} color={color} />
      <span style={{ fontSize: 10, fontWeight: 700, color, fontFamily: "'DM Mono', monospace" }}>
        {Math.abs(val)}%
      </span>
    </motion.div>
  );
}

function PBar({ val, color, delay = 0, height = 3 }) {
  const { T } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  color = color || T.violet;
  return (
    <div ref={ref} style={{
      height, background: "rgba(255,255,255,0.04)",
      borderRadius: 99, overflow: "hidden",
      border: "1px solid rgba(255,255,255,0.04)",
    }}>
      <motion.div
        initial={{ width: 0 }}
        animate={isInView ? { width: `${val}%` } : { width: 0 }}
        transition={{ duration: 1.1, delay, ease: EASE }}
        style={{
          height: "100%",
          background: `linear-gradient(90deg, ${color}77, ${color})`,
          borderRadius: 99,
          boxShadow: `0 0 12px ${color}55`,
        }}
      />
    </div>
  );
}

function TTip({ active, payload, label }) {
  const { T } = useTheme();
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "rgba(10,10,13,0.97)",
      backdropFilter: "blur(20px)",
      border: `1px solid ${T.border}`,
      borderRadius: 12,
      padding: "12px 16px",
      boxShadow: T.shadowLg,
    }}>
      <div style={{ fontSize: 10, color: T.dim, marginBottom: 9, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace" }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 5 }}>
          <div style={{
            width: 8, height: 8, borderRadius: 2,
            background: p.stroke || p.fill,
            boxShadow: `0 0 6px ${p.stroke || p.fill}`,
          }} />
          <span style={{ fontSize: 10, color: T.mid, minWidth: 66, fontFamily: "'DM Mono', monospace" }}>{p.name}</span>
          <span style={{ fontSize: 13, fontWeight: 700, color: T.white, fontFamily: "'DM Mono', monospace" }}>
            {typeof p.value === 'number' && p.value > 999 ? `$${p.value}K` : p.value}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── AMBIENT BG — Gold glows ───────────────────────────────────
function AmbientBg() {
  const { T } = useTheme();
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      <div style={{
        position: "absolute", top: "-15%", left: "-8%",
        width: "55vw", height: "55vw",
        background: "radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 68%)",
        borderRadius: "50%",
      }} />
      <div style={{
        position: "absolute", bottom: "-12%", right: "-8%",
        width: "60vw", height: "60vw",
        background: "radial-gradient(circle, rgba(201,168,76,0.045) 0%, transparent 68%)",
        borderRadius: "50%",
      }} />
      <div style={{
        position: "absolute", top: "40%", left: "50%",
        width: "38vw", height: "38vw",
        background: "radial-gradient(circle, rgba(74,222,128,0.022) 0%, transparent 70%)",
        borderRadius: "50%",
        transform: "translate(-50%,-50%)",
      }} />
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.018 }}>
        <defs>
          <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(201,168,76,1)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
        opacity: 0.018,
        mixBlendMode: "overlay",
      }} />
    </div>
  );
}

// ─── KPI SECTION ──────────────────────────────────────────────
function KPISection() {
  const { T } = useTheme();
  const w = useWindowWidth();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const cols = w < 480 ? "1fr 1fr" : w < 700 ? "repeat(3, 1fr)" : "repeat(auto-fit, minmax(150px, 1fr))";
  return (
    <div ref={ref} style={{ display: "grid", gridTemplateColumns: cols, gap: 10 }}>
      {getKpiCards(T).map((k, i) => (
        <motion.div
          key={k.label}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: Math.min(i * 0.07, 0.35), ease: EASE }}
        >
          <motion.div
            whileHover={{
              y: -2,
              boxShadow: `${T.shadowLg}, 0 0 40px ${k.color}33`,
              borderColor: "rgba(201,168,76,0.3)",
            }}
            transition={{ duration: 0.25, ease: EASE }}
            style={{
              background: T.glass,
              backdropFilter: "blur(24px) saturate(1.5)",
              WebkitBackdropFilter: "blur(24px) saturate(1.5)",
              border: `1px solid ${T.border}`,
              borderRadius: 18,
              overflow: "hidden",
              boxShadow: T.shadowMd,
              position: "relative",
            }}
          >
            <div style={{
              position: "absolute", top: 0, left: "10%", right: "10%", height: 1,
              background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.22), transparent)",
              pointerEvents: "none",
            }} />
            <div style={{ padding: "20px 20px 18px", position: "relative" }}>
              <div style={{
                position: "absolute", top: 0, right: 0, width: 80, height: 80,
                background: `radial-gradient(circle at top right, ${k.color}1a, transparent 70%)`,
                borderRadius: "0 18px 0 0", pointerEvents: "none",
              }} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 10,
                  background: `${k.color}18`,
                  border: `1px solid ${k.color}38`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 15, color: k.color,
                  boxShadow: `0 0 16px ${k.color}22`,
                }}>
                  {k.icon}
                </div>
                <Chip val={k.trend} />
              </div>
              <div style={{
                fontSize: 26, fontWeight: 800, color: T.white,
                letterSpacing: "-0.04em", lineHeight: 1, marginBottom: 6,
                fontFamily: "'DM Serif Display', Georgia, serif",
              }}>{k.display}</div>
              <div style={{ fontSize: 11, fontWeight: 600, color: T.mid, marginBottom: 3, letterSpacing: "0.03em" }}>{k.label}</div>
              <div style={{ fontSize: 10, color: T.dim, fontFamily: "'DM Mono', monospace" }}>{k.sub}</div>
            </div>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}

// ─── REVENUE SECTION ──────────────────────────────────────────
function RevenueSection() {
  const { T } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  return (
    <Card delay={0} glowColor={T.violet}>
      <div ref={ref} style={{ padding: "24px 24px 12px" }}>
        <SH title="Revenue Overview" sub="Nov 2024 – Apr 2025" action="Full Report" accent={T.violet} />
        <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
          {[
            { label: "Revenue",  value: 4820000, color: T.violet  },
            { label: "Expenses", value: 2560000, color: T.blue    },
            { label: "Profit",   value: 2260000, color: T.emerald },
          ].map((m) => (
            <div
              key={m.label}
              style={{
                padding: "10px 16px",
                background: `${m.color}0e`,
                borderRadius: 12,
                border: `1px solid ${m.color}28`,
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  color: T.dim,
                  marginBottom: 4,
                  fontFamily: "'DM Mono', monospace",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                {m.label}
              </div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 800,
                  color: m.color,
                  fontFamily: "'DM Serif Display', Georgia, serif",
                }}
              >
                <AnimatedNumber value={m.value} format="currency" />
              </div>
            </div>
          ))}
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart key={isInView ? "visible" : "hidden"} data={REVENUE_DATA} margin={{ top: 10, right: 4, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="gR" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={T.violet}  stopOpacity={0.35} />
                <stop offset="95%" stopColor={T.violet}  stopOpacity={0}    />
              </linearGradient>
              <linearGradient id="gE" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={T.blue}    stopOpacity={0.22} />
                <stop offset="95%" stopColor={T.blue}    stopOpacity={0}    />
              </linearGradient>
              <linearGradient id="gP" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={T.emerald} stopOpacity={0.28} />
                <stop offset="95%" stopColor={T.emerald} stopOpacity={0}    />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 6" stroke="rgba(201,168,76,0.06)" vertical={false} />
            <XAxis dataKey="m" tick={{ fill: T.dim, fontSize: 11, fontFamily: "'DM Mono', monospace" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: T.dim, fontSize: 10, fontFamily: "'DM Mono', monospace" }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}K`} />
            <Tooltip content={<TTip />} />
            <Area type="monotone" dataKey="rev" name="Revenue"  stroke={T.violet}  strokeWidth={2}   fill="url(#gR)" dot={false} activeDot={{ r: 5, fill: T.violet,  stroke: T.bg, strokeWidth: 2 }} isAnimationActive={isInView} animationDuration={1200} animationEasing="ease-out" />
            <Area type="monotone" dataKey="exp" name="Expenses" stroke={T.blue}    strokeWidth={1.5} fill="url(#gE)" dot={false} activeDot={{ r: 4, fill: T.blue,    stroke: T.bg, strokeWidth: 2 }} isAnimationActive={isInView} animationDuration={1400} animationEasing="ease-out" />
            <Area type="monotone" dataKey="pro" name="Profit"   stroke={T.emerald} strokeWidth={2}   fill="url(#gP)" dot={false} activeDot={{ r: 5, fill: T.emerald, stroke: T.bg, strokeWidth: 2 }} isAnimationActive={isInView} animationDuration={1600} animationEasing="ease-out" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

// ─── INVENTORY ────────────────────────────────────────────────
function InventorySection() {
  const { T } = useTheme();
  const [ai, setAi] = useState(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  return (
    <Card delay={0} glowColor={T.violet}>
      <div ref={ref} style={{ padding: "24px" }}>
        <SH title="Inventory Mix" sub="By category" accent={T.violet} />
        <ResponsiveContainer width="100%" height={180}>
          <PieChart key={isInView ? "visible" : "hidden"}>
            <Pie
              data={getInventoryData(T)} cx="50%" cy="50%"
              innerRadius={54} outerRadius={78} paddingAngle={4} dataKey="value"
              onMouseEnter={(_, i) => setAi(i)} onMouseLeave={() => setAi(null)}
              isAnimationActive={isInView} animationDuration={1000}
            >
              {getInventoryData(T).map((d, i) => (
                <Cell
                  key={d.name}
                  fill={d.color}
                  fillOpacity={ai === null || ai === i ? 0.9 : 0.15}
                  stroke={ai === i ? d.color : "transparent"}
                  strokeWidth={ai === i ? 2 : 0}
                  style={{ transition: "fill-opacity 0.25s ease, filter 0.25s ease", filter: ai === i ? `drop-shadow(0 0 8px ${d.color})` : "none" }}
                />
              ))}
            </Pie>
            <Tooltip content={<TTip />} />
          </PieChart>
        </ResponsiveContainer>
        <div style={{ display: "flex", flexDirection: "column", gap: 9, marginTop: 4 }}>
          {getInventoryData(T).map((d) => (
            <div key={d.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 7, height: 7, borderRadius: 2, background: d.color, flexShrink: 0, boxShadow: `0 0 6px ${d.color}88` }} />
                <span style={{ fontSize: 11, color: T.mid }}>{d.name}</span>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: T.hi, fontFamily: "'DM Mono', monospace" }}>{d.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

// ─── LISTINGS TABLE ───────────────────────────────────────────
function ListingsTable() {
  const { T } = useTheme();
  const [hovered, setHovered] = useState(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  return (
    <Card delay={0} glowColor={T.violet}>
      <div style={{ padding: "24px", overflowX: "auto" }}>
        <SH title="Active Listings" sub="Premium inventory — live market" action="View All" accent={T.violet} />
        <table ref={ref} style={{ width: "100%", borderCollapse: "separate", borderSpacing: "0 4px", minWidth: 580 }}>
          <thead>
            <tr>
              {["Vehicle", "Price", "Views", "Inquiries", "Status", "Days"].map(col => (
                <th key={col} style={{
                  textAlign: "left", fontSize: 9, fontWeight: 700, color: T.dim,
                  padding: "0 14px 12px 0", letterSpacing: "0.12em", textTransform: "uppercase",
                  borderBottom: `1px solid ${T.borderLo}`,
                  fontFamily: "'DM Mono', monospace",
                }}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {LISTINGS.map((l, i) => (
              <motion.tr
                key={l.id}
                initial={{ opacity: 0, x: -8 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
                transition={{ duration: 0.3, delay: i * 0.04, ease: EASE }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{ cursor: "pointer", background: hovered === i ? "rgba(201,168,76,0.04)" : "transparent" }}
              >
                <td style={{ padding: "11px 14px 11px 8px", borderRadius: "10px 0 0 10px" }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: T.hi }}>{l.v}</div>
                  <div style={{ fontSize: 10, color: T.dim, marginTop: 2, fontFamily: "'DM Mono', monospace" }}>{l.yr}</div>
                </td>
                <td style={{ padding: "11px 14px 11px 0", fontSize: 13, fontWeight: 700, color: T.white, whiteSpace: "nowrap", fontFamily: "'DM Mono', monospace" }}>{fp(l.price)}</td>
                <td style={{ padding: "11px 14px 11px 0", fontSize: 12, color: T.mid, fontFamily: "'DM Mono', monospace" }}>{l.views.toLocaleString()}</td>
                <td style={{ padding: "11px 14px 11px 0", fontSize: 12, color: T.mid, fontFamily: "'DM Mono', monospace" }}>{l.inq}</td>
                <td style={{ padding: "11px 14px 11px 0" }}><Badge status={l.status} /></td>
                <td style={{ padding: "11px 8px 11px 0", fontSize: 12, color: T.dim, borderRadius: "0 10px 10px 0", fontFamily: "'DM Mono', monospace" }}>{l.days}d</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

// ─── INQUIRIES ────────────────────────────────────────────────
function InquiriesSection() {
  const { T } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  return (
    <Card delay={0} glowColor={T.blue}>
      <div ref={ref} style={{ padding: "24px 24px 12px" }}>
        <SH title="Daily Inquiries" sub="This week" accent={T.blue} />
        <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
          {[
            { label: "Peak Day",     val: "Saturday", color: T.violet  },
            { label: "Total Week",   val: "464",       color: T.blue    },
            { label: "Avg Response", val: "1.8h",      color: T.emerald },
          ].map(m => (
            <div key={m.label} style={{
              flex: 1, minWidth: 70, padding: "10px 12px",
              background: `${m.color}0a`, borderRadius: 10,
              border: `1px solid ${m.color}22`,
            }}>
              <div style={{ fontSize: 9, color: T.dim, marginBottom: 3, textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: "'DM Mono', monospace" }}>{m.label}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: m.color, fontFamily: "'DM Mono', monospace" }}>{m.val}</div>
            </div>
          ))}
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart key={isInView ? "visible" : "hidden"} data={INQUIRY_DATA} margin={{ top: 5, right: 4, left: -22, bottom: 0 }} barGap={3}>
            <defs>
              <linearGradient id="bInq" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor={T.violet} stopOpacity={0.9} />
                <stop offset="100%" stopColor={T.gold}   stopOpacity={0.4} />
              </linearGradient>
              <linearGradient id="bRes" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor={T.blue}   stopOpacity={0.5} />
                <stop offset="100%" stopColor={T.blue}   stopOpacity={0.12} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 6" stroke="rgba(201,168,76,0.05)" vertical={false} />
            <XAxis dataKey="d" tick={{ fill: T.dim, fontSize: 11, fontFamily: "'DM Mono', monospace" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: T.dim, fontSize: 10, fontFamily: "'DM Mono', monospace" }} axisLine={false} tickLine={false} />
            <Tooltip content={<TTip />} />
            <Bar dataKey="inq" name="Inquiries" fill="url(#bInq)" radius={[6, 6, 0, 0]} isAnimationActive={isInView} animationDuration={1000} />
            <Bar dataKey="res" name="Responses" fill="url(#bRes)" radius={[6, 6, 0, 0]} isAnimationActive={isInView} animationDuration={1000} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

// ─── TOP VEHICLES ─────────────────────────────────────────────
function TopVehicles() {
  const { T } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  return (
    <Card delay={0} glowColor={T.gold}>
      <div ref={ref} style={{ padding: "24px" }}>
        <SH title="Top Performing" sub="By engagement score" accent={T.gold} />
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {getTopVehicles(T).map((v, i) => (
            <motion.div
              key={v.name}
              initial={{ opacity: 0, x: -12 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
              transition={{ duration: 0.35, delay: i * 0.06, ease: EASE }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: 7,
                    background: `${v.color}18`,
                    border: `1px solid ${v.color}38`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 9, fontWeight: 800, color: v.color, flexShrink: 0,
                    fontFamily: "'DM Mono', monospace",
                  }}>{i + 1}</div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: T.hi }}>{v.name.split(" ").slice(0, 2).join(" ")}</div>
                    <div style={{ fontSize: 10, color: T.dim, fontFamily: "'DM Mono', monospace" }}>{v.views.toLocaleString()} views</div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  {v.trend === "up"     && <ArrowUpRight   size={12} color={T.emerald} />}
                  {v.trend === "down"   && <ArrowDownRight size={12} color={T.rose}    />}
                  {v.trend === "stable" && <Minus          size={12} color={T.mid}     />}
                  <span style={{ fontSize: 14, fontWeight: 800, color: v.color, fontFamily: "'DM Mono', monospace" }}>{v.score}</span>
                </div>
              </div>
              <PBar val={v.score} color={v.color} delay={i * 0.1} />
            </motion.div>
          ))}
        </div>
      </div>
    </Card>
  );
}

// ─── ACTIVITY FEED ────────────────────────────────────────────
function ActivityFeed() {
  const { T } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  return (
    <Card delay={0} glowColor={T.violet}>
      <div ref={ref} style={{ padding: "24px" }}>
        <SH title="Activity Feed" sub="Live dealership events" accent={T.violet} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          {getActivity(T).map((a, i) => {
            const Icon = a.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                transition={{ duration: 0.3, delay: i * 0.05, ease: EASE }}
                whileHover={{ x: 4 }}
                style={{
                  display: "flex", gap: 11, alignItems: "flex-start",
                  padding: "10px 8px", borderRadius: 10,
                  borderBottom: i < getActivity(T).length - 1 ? `1px solid ${T.borderLo}` : "none",
                  cursor: "pointer",
                }}
              >
                <div style={{
                  width: 30, height: 30, borderRadius: 9,
                  background: `${a.color}14`,
                  border: `1px solid ${a.color}28`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0, marginTop: 1,
                  boxShadow: `0 0 12px ${a.color}22`,
                }}>
                  <Icon size={13} color={a.color} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: T.hi, lineHeight: 1.4 }}>{a.text}</div>
                  <div style={{ fontSize: 10, color: T.dim, marginTop: 2 }}>{a.sub}</div>
                </div>
                <span style={{ fontSize: 9, color: T.dim, flexShrink: 0, marginTop: 2, fontFamily: "'DM Mono', monospace" }}>{a.time}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}

// ─── SCHEDULE ─────────────────────────────────────────────────
function SchedulePanel() {
  const { T } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  return (
    <Card delay={0} glowColor={T.emerald}>
      <div ref={ref} style={{ padding: "24px" }}>
        <SH title="Today's Schedule" sub="May 10, 2025" accent={T.emerald} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          {getSchedule(T).map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.3, delay: i * 0.07, ease: EASE }}
              style={{ display: "flex", gap: 12, position: "relative", paddingBottom: i < getSchedule(T).length - 1 ? 18 : 0 }}
            >
              {i < getSchedule(T).length - 1 && (
                <div style={{ position: "absolute", left: 19, top: 46, bottom: 0, width: 1, background: `linear-gradient(180deg, ${s.color}44, transparent)` }} />
              )}
              <div style={{ flexShrink: 0, width: 40 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 11,
                  background: `${s.color}12`,
                  border: `1px solid ${s.color}28`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: `0 0 12px ${s.color}22`,
                }}>
                  <CalendarDays size={15} color={s.color} />
                </div>
                <div style={{ fontSize: 9, fontWeight: 700, color: T.dim, marginTop: 4, textAlign: "center", fontFamily: "'DM Mono', monospace" }}>{s.time}</div>
              </div>
              <div style={{ flex: 1, paddingTop: 5 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: T.hi }}>{s.type}</span>
                  <Badge status={s.status} />
                </div>
                <div style={{ fontSize: 12, fontWeight: 600, color: T.mid }}>{s.client}</div>
                <div style={{ fontSize: 10, color: T.dim }}>{s.vehicle}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Card>
  );
}

// ─── FLEET HEALTH ─────────────────────────────────────────────
function FleetHealth() {
  const { T } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  return (
    <Card delay={0} glowColor={T.gold}>
      <div ref={ref} style={{ padding: "24px" }}>
        <SH title="Business Metrics" sub="Dealership health scores" accent={T.gold} />
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {getHealthMetrics(T).map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, x: -8 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
              transition={{ duration: 0.3, delay: i * 0.08, ease: EASE }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 9 }}>
                <span style={{ fontSize: 12, color: T.mid }}>{m.label}</span>
                <span style={{ fontSize: 13, fontWeight: 800, color: m.color, fontFamily: "'DM Mono', monospace" }}>{m.val}%</span>
              </div>
              <PBar val={m.val} color={m.color} delay={i * 0.1} height={4} />
            </motion.div>
          ))}
        </div>
      </div>
    </Card>
  );
}

// ─── ROUTE DELIVERY ───────────────────────────────────────────
function RouteDelivery() {
  const { T } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  return (
    <Card delay={0} glowColor={T.emerald}>
      <div ref={ref} style={{ padding: "24px" }}>
        <SH title="Route Overview" sub="Live delivery tracking" accent={T.emerald} />
        <div style={{ position: "relative", height: 100, marginBottom: 16 }}>
          <svg viewBox="0 0 300 100" style={{ width: "100%", height: "100%" }}>
            <defs>
              <linearGradient id="routeLine" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%"   stopColor={T.emerald} stopOpacity={0.8} />
                <stop offset="100%" stopColor={T.violet}  stopOpacity={0.8} />
              </linearGradient>
              <filter id="blur2"><feGaussianBlur stdDeviation="2"/></filter>
            </defs>
            <path d="M20 78 Q80 28 140 55 Q200 85 260 38" stroke="url(#routeLine)" strokeWidth={6} fill="none" filter="url(#blur2)" opacity={0.25} />
            <path d="M20 78 Q80 28 140 55 Q200 85 260 38" stroke="rgba(201,168,76,0.06)" strokeWidth={1.5} fill="none" />
            <motion.path
              d="M20 78 Q80 28 140 55 Q200 85 260 38"
              stroke="url(#routeLine)" strokeWidth={1.5} fill="none"
              initial={{ pathLength: 0 }}
              animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 2, ease: EASE_OUT }}
            />
            {[[20, 78, "Depot", T.emerald], [140, 55, "Transit", T.gold], [260, 38, "Dest.", T.violet]].map(([cx, cy, lbl, clr]) => (
              <g key={lbl}>
                <circle cx={cx} cy={cy} r={10} fill={`${clr}15`} stroke={`${clr}44`} strokeWidth={1.5} />
                <circle cx={cx} cy={cy} r={4} fill={clr} style={{ filter: `drop-shadow(0 0 4px ${clr})` }} />
                <text x={cx} y={cy + 19} textAnchor="middle" fontSize={9} fill={T.dim} fontFamily="'DM Mono', monospace">{lbl}</text>
              </g>
            ))}
          </svg>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {getDeliveries(T).map((d, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "10px 14px",
              background: `${d.color}08`,
              borderRadius: 11,
              border: `1px solid ${d.color}22`,
            }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 600, color: T.hi }}>{d.v.split(" ").slice(0, 2).join(" ")}</div>
                <div style={{ fontSize: 10, color: T.dim, fontFamily: "'DM Mono', monospace" }}>{d.client} · {d.eta}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 48, height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 99, overflow: "hidden" }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${d.prog}%` } : { width: 0 }}
                    transition={{ duration: 1.2, delay: i * 0.15, ease: EASE }}
                    style={{
                      height: "100%",
                      background: `linear-gradient(90deg, ${d.color}77, ${d.color})`,
                      borderRadius: 99,
                      boxShadow: `0 0 8px ${d.color}55`,
                    }}
                  />
                </div>
                <span style={{ fontSize: 9, fontWeight: 600, color: d.color, whiteSpace: "nowrap", fontFamily: "'DM Mono', monospace" }}>{d.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

// ─── QUICK ACTIONS ────────────────────────────────────────────
function QuickActions() {
  const { T } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  return (
    <Card delay={0} glowColor={T.violet}>
      <div ref={ref} style={{ padding: "24px" }}>
        <SH title="Quick Actions" accent={T.violet} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
          {getQuick(T).map((a, i) => {
            const Icon = a.icon;
            return (
              <motion.button
                key={a.label}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.28, delay: i * 0.05, ease: EASE }}
                whileHover={{
                  background: `${a.color}14`,
                  borderColor: `${a.color}44`,
                  y: -2,
                  boxShadow: `0 8px 24px ${a.color}22`,
                }}
                whileTap={{ scale: 0.96 }}
                style={{
                  display: "flex", alignItems: "center", gap: 9,
                  padding: "12px 14px",
                  background: T.s2,
                  border: `1px solid ${T.borderLo}`,
                  borderRadius: 11,
                  cursor: "pointer", width: "100%",
                }}
              >
                <div style={{
                  width: 26, height: 26, borderRadius: 8,
                  background: `${a.color}18`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0,
                }}>
                  <Icon size={12} color={a.color} />
                </div>
                <span style={{ fontSize: 11, fontWeight: 600, color: T.mid }}>{a.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </Card>
  );
}

// ─── MARKET TRENDS ────────────────────────────────────────────
function MarketTrends() {
  const { T } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  return (
    <Card delay={0} glowColor={T.blue}>
      <div ref={ref} style={{ padding: "24px" }}>
        <SH title="Market Trends" sub="Most searched brands" accent={T.blue} />
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {getMarket(T).map((m, i) => (
            <motion.div
              key={m.brand}
              initial={{ opacity: 0, y: 8 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.3, delay: i * 0.06, ease: EASE }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 7 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                  <div style={{ width: 7, height: 7, borderRadius: 2, background: m.color, flexShrink: 0, boxShadow: `0 0 6px ${m.color}88` }} />
                  <span style={{ fontSize: 12, fontWeight: 700, color: T.hi }}>{m.brand}</span>
                  <span style={{ fontSize: 10, color: T.dim, fontFamily: "'DM Mono', monospace" }}>{m.searches}</span>
                </div>
                <span style={{
                  fontSize: 10, fontWeight: 700,
                  color: m.change > 0 ? T.emerald : T.rose,
                  fontFamily: "'DM Mono', monospace",
                }}>
                  {m.change > 0 ? "+" : ""}{m.change}%
                </span>
              </div>
              <PBar val={m.bar} color={m.color} delay={i * 0.08} height={4} />
            </motion.div>
          ))}
        </div>
      </div>
    </Card>
  );
}

// ─── CUSTOMER SATISFACTION ────────────────────────────────────
function CustomerSatisfaction() {
  const { T } = useTheme();
  const STAR_W = { 5: 86, 4: 9, 3: 3, 2: 1, 1: 1 };
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  return (
    <Card delay={0} glowColor={T.gold}>
      <div ref={ref} style={{ padding: "24px" }}>
        <SH title="Customer Satisfaction" sub="Overall rating & recent reviews" accent={T.gold} />
        <div style={{
          display: "flex", alignItems: "center", gap: 22,
          padding: "16px 18px",
          background: `${T.gold}08`,
          borderRadius: 14,
          border: `1px solid ${T.gold}22`,
          marginBottom: 16,
        }}>
          <div style={{ textAlign: "center", flexShrink: 0 }}>
            <div style={{
              fontSize: 38, fontWeight: 900, color: T.gold,
              letterSpacing: "-0.05em", lineHeight: 1,
              fontFamily: "'DM Serif Display', Georgia, serif",
              textShadow: `0 0 24px ${T.gold}66`,
            }}>4.9</div>
            <div style={{ fontSize: 10, color: T.dim, marginTop: 2, fontFamily: "'DM Mono', monospace" }}>out of 5.0</div>
            <div style={{ fontSize: 10, color: T.emerald, fontWeight: 700, marginTop: 5, fontFamily: "'DM Mono', monospace" }}>▲ +0.2 vs last month</div>
          </div>
          <div style={{ flex: 1 }}>
            {[5, 4, 3, 2, 1].map(s => (
              <div key={s} style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 5 }}>
                <span style={{ fontSize: 9, color: T.dim, width: 8, textAlign: "right", fontFamily: "'DM Mono', monospace" }}>{s}</span>
                <div style={{ flex: 1, height: 5, background: "rgba(255,255,255,0.04)", borderRadius: 99, overflow: "hidden" }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${STAR_W[s]}%` } : { width: 0 }}
                    transition={{ duration: 0.9, delay: (5 - s) * 0.08, ease: EASE }}
                    style={{
                      height: "100%",
                      background: `linear-gradient(90deg, ${T.violet}88, ${T.gold})`,
                      borderRadius: 99,
                      boxShadow: `0 0 8px ${T.gold}44`,
                    }}
                  />
                </div>
                <span style={{ fontSize: 9, color: T.dim, width: 28, fontFamily: "'DM Mono', monospace" }}>{STAR_W[s]}%</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {REVIEWS.map((r, i) => (
            <motion.div
              key={i}
              whileHover={{ borderColor: `${T.gold}33` }}
              transition={{ duration: 0.2 }}
              style={{ padding: "12px 14px", background: T.s2, borderRadius: 11, border: `1px solid ${T.borderLo}` }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: T.hi }}>{r.name}</span>
                <span style={{ fontSize: 11, color: T.gold, letterSpacing: "0.04em" }}>{"★".repeat(r.rating)}</span>
              </div>
              <div style={{ fontSize: 11, color: T.mid, lineHeight: 1.5 }}>{r.text}</div>
              <div style={{ fontSize: 10, color: T.dim, marginTop: 5, fontFamily: "'DM Mono', monospace" }}>{r.time}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </Card>
  );
}

// ─── RECENT SALES ─────────────────────────────────────────────
function RecentSales() {
  const { T } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  return (
    <Card delay={0} glowColor={T.violet}>
      <div ref={ref} style={{ padding: "24px" }}>
        <SH title="Recent Sales" sub="Latest closed deals" accent={T.violet} />
        <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
          {getSales(T).map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.3, delay: i * 0.07, ease: EASE }}
              whileHover={{ borderColor: `${s.color}44`, x: 2 }}
              style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "12px 14px",
                background: `${s.color}08`,
                borderRadius: 11,
                border: `1px solid ${s.color}20`,
              }}
            >
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: T.hi }}>{s.v}</div>
                <div style={{ fontSize: 10, color: T.dim, marginTop: 2, fontFamily: "'DM Mono', monospace" }}>{s.client} · {s.date}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{
                  fontSize: 15, fontWeight: 800, color: s.color,
                  fontFamily: "'DM Mono', monospace",
                  textShadow: `0 0 16px ${s.color}55`,
                }}>{fp(s.price)}</div>
                <div style={{ marginTop: 4 }}><Badge status="sold" /></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Card>
  );
}

// ─── DEALER PERFORMANCE ───────────────────────────────────────
function DealerPerformance() {
  const { T } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  return (
    <Card delay={0} glowColor={T.violet}>
      <div ref={ref} style={{ padding: "24px" }}>
        <SH title="Dealership Performance" sub="Month to date" accent={T.violet} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {getDealer(T).map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, delay: i * 0.06, ease: EASE }}
              style={{
                padding: "14px",
                background: `${m.color}08`,
                borderRadius: 12,
                border: `1px solid ${m.color}22`,
              }}
            >
              <div style={{ fontSize: 9, color: T.dim, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.12em", fontFamily: "'DM Mono', monospace" }}>{m.label}</div>
              <div style={{
                fontSize: 22, fontWeight: 800, color: m.color,
                letterSpacing: "-0.04em",
                fontFamily: "'DM Serif Display', Georgia, serif",
                textShadow: `0 0 20px ${m.color}44`,
              }}>{m.val}</div>
              <div style={{ fontSize: 10, color: T.mid, marginTop: 5, fontWeight: 600, fontFamily: "'DM Mono', monospace" }}>{m.change} this month</div>
            </motion.div>
          ))}
        </div>
      </div>
    </Card>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────
export default function WheelzyDashboard() {
  const { T } = useTheme();
  const w = useWindowWidth();
  const isMobile = w < 640;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;1,9..40,300&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; background: #0d0d10; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: rgba(201,168,76,0.03); }
        ::-webkit-scrollbar-thumb { background: rgba(201,168,76,0.15); border-radius: 99px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(201,168,76,0.35); }
      `}</style>

      <div style={{
        minHeight: "100vh",
        background: T.bgGrad,
        fontFamily: "'DM Sans', -apple-system, sans-serif",
        padding: isMobile ? "16px 12px 60px" : "32px 28px 80px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        position: "relative",
        zIndex: 1,
      }}>
        <AmbientBg />

        <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", gap: 12 }}>
          <KPISection />

          <div style={{
            display: "grid",
            gridTemplateColumns: w >= 700 ? "minmax(0,2.1fr) minmax(0,1fr)" : "1fr",
            gap: 12,
          }}>
            <RevenueSection />
            <InventorySection />
          </div>

          <ListingsTable />

          <div style={{
            display: "grid",
            gridTemplateColumns: w >= 640 ? "1fr 1fr" : "1fr",
            gap: 12,
          }}>
            <InquiriesSection />
            <TopVehicles />
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: w >= 900 ? "repeat(3,1fr)" : w >= 580 ? "1fr 1fr" : "1fr",
            gap: 12,
          }}>
            <ActivityFeed />
            <SchedulePanel />
            <FleetHealth />
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: w >= 900 ? "repeat(3,1fr)" : w >= 580 ? "1fr 1fr" : "1fr",
            gap: 12,
          }}>
            <RouteDelivery />
            <QuickActions />
            <MarketTrends />
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: w >= 700 ? "1fr 1fr" : "1fr",
            gap: 12,
          }}>
            <CustomerSatisfaction />
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <RecentSales />
              <DealerPerformance />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
