"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  Car, Home, ArrowLeft, Search, Route,
  LayoutDashboard, MessageSquare, DollarSign,
  Compass, Zap,
} from "lucide-react";
import { useTheme } from "./lib/ThemeContext";

const QUICK_LINKS = [
  { label: "Dashboard",  icon: LayoutDashboard, href: "/dashboard" },
  { label: "Listings",   icon: Car,             href: "/listing"   },
  { label: "Inquiries",  icon: MessageSquare,   href: "/inquiries" },
  { label: "Valuations", icon: DollarSign,      href: "/valuations"},
  { label: "Routes",     icon: Route,           href: "/routes"    },
];

// ─── Floating particle ────────────────────────────────────────────────────────
function Particle({ T, style }) {
  return (
    <motion.div
      animate={{ y: [0, -18, 0], opacity: [0.18, 0.45, 0.18], rotate: [0, 180, 360] }}
      transition={{ duration: 4 + Math.random() * 4, repeat: Infinity, ease: "easeInOut", delay: Math.random() * 3 }}
      style={{
        position: "absolute",
        width: 6, height: 6,
        borderRadius: 2,
        background: T.gold,
        ...style,
      }}
    />
  );
}

// ─── Animated car silhouette ──────────────────────────────────────────────────
function LostCar({ T }) {
  return (
    <motion.div
      animate={{ x: [-6, 6, -6] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      style={{ position: "relative", display: "inline-flex" }}
    >
      {/* Glow */}
      <motion.div
        animate={{ opacity: [0.25, 0.55, 0.25], scale: [0.9, 1.1, 0.9] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute", inset: -24,
          background: `radial-gradient(circle, ${T.gold}44 0%, transparent 70%)`,
          borderRadius: "50%", pointerEvents: "none",
        }}
      />
      {/* Icon shell */}
      <div style={{
        width: 96, height: 96, borderRadius: 26,
        background: `linear-gradient(135deg, ${T.goldDim}, ${T.surface})`,
        border: `1.5px solid ${T.gold}55`,
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: `0 0 40px ${T.goldDim}, 0 8px 32px rgba(0,0,0,0.18)`,
        position: "relative",
      }}>
        <Car size={44} color={T.gold} strokeWidth={1.4} />
        {/* question mark badge */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, -8, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          style={{
            position: "absolute", top: -10, right: -10,
            width: 28, height: 28, borderRadius: "50%",
            background: `linear-gradient(135deg, ${T.gold}, ${T.goldLight})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 14, fontWeight: 900, color: "#0d0d10",
            boxShadow: `0 2px 12px ${T.goldDim}`,
          }}
        >
          ?
        </motion.div>
      </div>
    </motion.div>
  );
}

// ─── Road track ───────────────────────────────────────────────────────────────
function Road({ T }) {
  return (
    <div style={{ width: "100%", maxWidth: 360, margin: "28px auto 0", position: "relative", height: 28 }}>
      {/* Road surface */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 18, borderRadius: 9, background: T.iconBg, border: `1px solid ${T.border}` }} />
      {/* Dashes */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ x: [0, -60] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "linear", delay: i * 0.2 }}
          style={{
            position: "absolute", bottom: 7, height: 4, width: 28, borderRadius: 2,
            background: T.gold, opacity: 0.5,
            left: `${i * 60 + 10}px`,
          }}
        />
      ))}
    </div>
  );
}

// ─── Main 404 Page ────────────────────────────────────────────────────────────
export default function NotFoundPage() {
  const { T, isDark } = useTheme();
  const router = useRouter();
  const [searchVal, setSearchVal] = useState("");
  const inputRef = useRef(null);

  const particles = [
    { top: "12%", left: "8%"  },
    { top: "20%", right: "10%" },
    { top: "60%", left: "5%"  },
    { top: "75%", right: "7%" },
    { top: "40%", left: "3%"  },
    { top: "50%", right: "4%" },
  ];

  return (
    <div style={{
      minHeight: "100%",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "40px 20px",
      position: "relative", overflow: "hidden",
    }}>

      {/* Ambient background blobs */}
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.12, 0.22, 0.12] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute", top: "10%", left: "20%",
          width: 380, height: 380, borderRadius: "50%",
          background: `radial-gradient(circle, ${T.gold}30 0%, transparent 70%)`,
          pointerEvents: "none", filter: "blur(2px)",
        }}
      />
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.08, 0.16, 0.08] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        style={{
          position: "absolute", bottom: "15%", right: "15%",
          width: 280, height: 280, borderRadius: "50%",
          background: `radial-gradient(circle, ${T.blue}30 0%, transparent 70%)`,
          pointerEvents: "none", filter: "blur(4px)",
        }}
      />

      {/* Floating particles */}
      {particles.map((s, i) => <Particle key={i} T={T} style={s} />)}

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        style={{
          width: "100%", maxWidth: 560,
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderRadius: 24,
          padding: "48px 40px 40px",
          position: "relative", overflow: "hidden",
          boxShadow: `0 32px 80px rgba(0,0,0,0.18), 0 0 0 1px ${T.borderDim}`,
          textAlign: "center",
        }}
      >
        {/* Gold top accent */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 2,
          background: `linear-gradient(90deg, transparent, ${T.gold}, transparent)`,
        }} />

        {/* Corner badge */}
        <div style={{
          position: "absolute", top: 18, right: 18,
          padding: "4px 10px", borderRadius: 20,
          background: T.goldDim, border: `1px solid ${T.border}`,
          fontSize: 10, fontWeight: 700, color: T.gold,
          letterSpacing: "0.1em", textTransform: "uppercase",
        }}>
          Wheelzy Suite
        </div>

        {/* Car animation */}
        <div style={{ marginBottom: 24 }}>
          <LostCar T={T} />
        </div>

        {/* 404 number */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: "clamp(72px, 16vw, 110px)",
            fontWeight: 900,
            lineHeight: 1,
            letterSpacing: "-0.05em",
            background: `linear-gradient(135deg, ${T.gold} 0%, ${T.goldLight} 40%, ${T.muted}55 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            marginBottom: 6,
            userSelect: "none",
          }}
        >
          404
        </motion.div>

        {/* Road */}
        <Road T={T} />

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          style={{ marginTop: 28 }}
        >
          <h2 style={{ fontSize: 22, fontWeight: 800, color: T.text, margin: "0 0 10px", letterSpacing: "-0.02em" }}>
            Route Not Found
          </h2>
          <p style={{ fontSize: 13, color: T.muted, margin: "0 0 28px", lineHeight: 1.65, maxWidth: 360, marginLeft: "auto", marginRight: "auto" }}>
            Looks like this vehicle took a wrong turn. The page you're looking for doesn't exist or may have been moved.
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38, duration: 0.38 }}
          style={{ position: "relative", marginBottom: 20 }}
        >
          <Search size={14} color={T.muted} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
          <input
            ref={inputRef}
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && searchVal && router.push(`/search?q=${searchVal}`)}
            placeholder="Search the dashboard…"
            style={{
              width: "100%", height: 44,
              paddingLeft: 40, paddingRight: 16,
              borderRadius: 11, border: `1px solid ${T.iconBorder}`,
              background: T.bg, color: T.text,
              fontSize: 13, fontFamily: "inherit", outline: "none",
              transition: "border-color 0.18s, box-shadow 0.18s",
            }}
            onFocus={(e) => {
              e.target.style.borderColor = T.gold;
              e.target.style.boxShadow = `0 0 0 3px ${T.goldDim}`;
            }}
            onBlur={(e) => {
              e.target.style.borderColor = T.iconBorder;
              e.target.style.boxShadow = "none";
            }}
          />
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.44, duration: 0.38 }}
          style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 28, flexWrap: "wrap" }}
        >
          <motion.button
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => router.back()}
            style={{
              display: "flex", alignItems: "center", gap: 7,
              padding: "0 20px", height: 42, borderRadius: 11,
              border: `1px solid ${T.border}`, background: T.iconBg,
              cursor: "pointer", color: T.text,
              fontSize: 13, fontWeight: 600, fontFamily: "inherit",
              transition: "all 0.18s",
            }}
          >
            <ArrowLeft size={14} />
            Go Back
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04, y: -1, boxShadow: `0 6px 24px ${T.goldDim}` }}
            whileTap={{ scale: 0.96 }}
            onClick={() => router.push("/dashboard")}
            style={{
              display: "flex", alignItems: "center", gap: 7,
              padding: "0 24px", height: 42, borderRadius: 11,
              border: "none",
              background: `linear-gradient(135deg, ${T.gold}, ${T.goldLight})`,
              cursor: "pointer", color: "#0d0d10",
              fontSize: 13, fontWeight: 700, fontFamily: "inherit",
              boxShadow: `0 2px 16px ${T.goldDim}`,
              transition: "all 0.18s",
            }}
          >
            <Home size={14} />
            Back to Dashboard
          </motion.button>
        </motion.div>

        {/* Quick links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.52, duration: 0.4 }}
        >
          <div style={{
            fontSize: 10, fontWeight: 700, color: T.muted,
            textTransform: "uppercase", letterSpacing: "0.14em",
            marginBottom: 10,
          }}>
            Quick Navigation
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
            {QUICK_LINKS.map((link, i) => {
              const Icon = link.icon;
              return (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.54 + i * 0.06, duration: 0.3 }}
                  whileHover={{ scale: 1.06, y: -2, background: T.goldDim, borderColor: T.border }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => router.push(link.href)}
                  style={{
                    display: "flex", alignItems: "center", gap: 6,
                    padding: "7px 13px", borderRadius: 9,
                    border: `1px solid ${T.borderDim}`, background: T.bg,
                    cursor: "pointer", color: T.muted,
                    fontSize: 12, fontWeight: 500, fontFamily: "inherit",
                    transition: "all 0.18s",
                  }}
                >
                  <Icon size={12} />
                  {link.label}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom gold bar */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: 1,
          background: `linear-gradient(90deg, transparent, ${T.gold}44, transparent)`,
        }} />
      </motion.div>

      <style>{`
        input::placeholder { color: ${T.muted}; opacity: 0.65; }
        * { box-sizing: border-box; }
      `}</style>
    </div>
  );
}