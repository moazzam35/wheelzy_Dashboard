"use client"
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useTheme } from "../../lib/ThemeContext";
import {
  Shield, Lock, Eye, EyeOff, Smartphone, Monitor, Globe,
  Clock, MapPin, AlertTriangle, CheckCircle, XCircle, Trash2,
  LogOut, Bell, Fingerprint, Activity, ChevronRight, X,
  Laptop, Tablet, RefreshCw, Key, Zap,
  UserX, ShieldOff, ShieldCheck, Info, Radio
} from "lucide-react";

// ─── Dummy Data ──────────────────────────────────────────────────────────────
const SESSIONS = [
  { id: 1, device: "MacBook Pro 16\"", browser: "Chrome 124", os: "macOS 14.4", location: "New York, US", ip: "192.168.1.101", lastActive: "Active now", icon: "laptop", current: true },
  { id: 2, device: "iPhone 15 Pro", browser: "Safari 17", os: "iOS 17.4", location: "New York, US", ip: "192.168.1.102", lastActive: "2 hours ago", icon: "mobile", current: false },
  { id: 3, device: "Windows PC", browser: "Edge 124", os: "Windows 11", location: "Chicago, US", ip: "10.0.0.55", lastActive: "Yesterday, 3:22 PM", icon: "monitor", current: false },
  { id: 4, device: "iPad Air", browser: "Safari 17", os: "iPadOS 17.4", location: "Los Angeles, US", ip: "172.16.0.8", lastActive: "3 days ago", icon: "tablet", current: false },
];

const ACTIVITY = [
  { id: 1, status: "success", event: "Successful login", ip: "192.168.1.101", location: "New York, US", time: "Today, 9:14 AM", device: "Chrome / macOS" },
  { id: 2, status: "success", event: "Password changed", ip: "192.168.1.101", location: "New York, US", time: "Today, 9:10 AM", device: "Chrome / macOS" },
  { id: 3, status: "failed", event: "Failed login attempt", ip: "45.33.32.156", location: "Unknown", time: "Yesterday, 11:47 PM", device: "Firefox / Linux" },
  { id: 4, status: "success", event: "2FA verified", ip: "192.168.1.102", location: "New York, US", time: "Yesterday, 2:30 PM", device: "Safari / iOS" },
  { id: 5, status: "failed", event: "Failed login attempt", ip: "198.51.100.42", location: "Amsterdam, NL", time: "May 10, 8:22 AM", device: "Chrome / Windows" },
  { id: 6, status: "success", event: "New device approved", ip: "10.0.0.55", location: "Chicago, US", time: "May 9, 4:55 PM", device: "Edge / Windows" },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
});

const scoreArc = (score, r = 54) => {
  const circ = 2 * Math.PI * r;
  return { strokeDasharray: circ, strokeDashoffset: circ * (1 - score / 100) };
};

function useThemeColors() { return useTheme().T; }

// ─── Reusable Components ─────────────────────────────────────────────────────
function GlassCard({ children, t, style = {}, className = "", glowGold = false, glowDanger = false }) {
  return (
    <motion.div
      whileHover={{ y: -2, boxShadow: glowGold ? `0 8px 40px ${t.goldDim}, 0 2px 0 ${t.border}` : glowDanger ? `0 8px 40px ${t.dangerDim}` : `0 8px 32px rgba(0,0,0,0.18)` }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      style={{
        background: t.surface,
        border: `1px solid ${glowDanger ? t.danger + "33" : t.border}`,
        borderRadius: 22,
        padding: 28,
        boxShadow: glowGold ? `0 2px 24px ${t.goldDim}` : `0 2px 16px rgba(0,0,0,0.10)`,
        ...style,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ t, icon: Icon, label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 22 }}>
      <div style={{ background: t.goldDim, border: `1px solid ${t.border}`, borderRadius: 10, padding: "7px 9px", display: "flex" }}>
        <Icon size={16} color={t.gold} />
      </div>
      <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 19, fontWeight: 700, letterSpacing: "0.04em", color: t.text }}>
        {label}
      </span>
    </div>
  );
}

function GoldToggle({ t, checked, onChange }) {
  return (
    <motion.button
      onClick={() => onChange(!checked)}
      style={{
        width: 46, height: 26, borderRadius: 13, border: `1px solid ${checked ? t.gold : t.borderDim}`,
        background: checked ? t.goldDim : t.iconBg, cursor: "pointer", position: "relative", flexShrink: 0,
        transition: "background 0.2s, border-color 0.2s",
      }}
      whileTap={{ scale: 0.93 }}
    >
      <motion.div
        animate={{ x: checked ? 21 : 3 }}
        transition={{ type: "spring", stiffness: 400, damping: 26 }}
        style={{
          position: "absolute", top: 3, width: 18, height: 18, borderRadius: "50%",
          background: checked ? t.gold : t.muted, boxShadow: checked ? `0 0 8px ${t.gold}55` : "none",
        }}
      />
    </motion.button>
  );
}

function PasswordInput({ t, placeholder, value, onChange, label }) {
  const [show, setShow] = useState(false);
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: "block", fontSize: 12, color: t.muted, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8, fontFamily: "'DM Sans', sans-serif" }}>{label}</label>
      <div style={{ position: "relative" }}>
        <input
          type={show ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={e => onChange(e.target.value)}
          style={{
            width: "100%", boxSizing: "border-box", padding: "12px 44px 12px 16px",
            background: t.surface2, border: `1px solid ${t.borderDim}`,
            borderRadius: 12, color: t.text, fontSize: 14,
            fontFamily: "'DM Sans', sans-serif", outline: "none",
            transition: "border-color 0.2s",
          }}
          onFocus={e => { e.target.style.borderColor = t.gold; }}
          onBlur={e => { e.target.style.borderColor = t.borderDim; }}
        />
        <button onClick={() => setShow(!show)} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: t.muted, display: "flex" }}>
          {show ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
    </div>
  );
}

function StrengthMeter({ t, password }) {
  const getStrength = (p) => {
    if (!p) return { score: 0, label: "", color: t.muted };
    let s = 0;
    if (p.length >= 8) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    if (p.length >= 14) s++;
    const map = [
      { label: "Too Short", color: t.danger },
      { label: "Weak", color: t.danger },
      { label: "Fair", color: "#f59e0b" },
      { label: "Good", color: t.blue },
      { label: "Strong", color: t.green },
      { label: "Excellent", color: t.gold },
    ];
    return { score: s, ...map[Math.min(s, 5)] };
  };
  const { score, label, color } = getStrength(password);
  if (!password) return null;
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 6 }}>
        {[1, 2, 3, 4, 5].map(i => (
          <motion.div key={i} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: i * 0.05 }}
            style={{ flex: 1, height: 4, borderRadius: 4, transformOrigin: "left", background: i <= score ? color : t.borderDim, transition: "background 0.3s" }} />
        ))}
      </div>
      <span style={{ fontSize: 11, color, letterSpacing: "0.06em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif" }}>{label}</span>
    </div>
  );
}

function DeviceIcon({ type, color }) {
  const props = { size: 18, color };
  if (type === "mobile") return <Smartphone {...props} />;
  if (type === "tablet") return <Tablet {...props} />;
  if (type === "monitor") return <Monitor {...props} />;
  return <Laptop {...props} />;
}

// ─── Sections ────────────────────────────────────────────────────────────────
function SecurityOverview({ t }) {
  const score = 82;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const badges = [
    { icon: Lock, label: "Password Protected", active: true },
    { icon: Smartphone, label: "2FA Enabled", active: true },
    { icon: CheckCircle, label: "Email Verified", active: true },
    { icon: Clock, label: "Last Login: Today", active: true },
  ];

  return (
    <motion.div ref={ref} {...fadeUp(0.05)}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 20, marginBottom: 28 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <div />
            <div>
              <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 700, color: t.text, margin: 0, lineHeight: 1.1, letterSpacing: "-0.01em" }}>
                Security Center
              </h1>
              <p style={{ color: t.muted, fontSize: 14, margin: "6px 0 0", fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.01em" }}>
                Monitor and manage your account protection
              </p>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 20, alignItems: "center" }}>
        {/* Score Ring */}
        <GlassCard t={t} glowGold style={{ padding: "28px 32px", display: "flex", flexDirection: "column", alignItems: "center", gap: 12, minWidth: 180 }}>
          <div style={{ position: "relative", width: 128, height: 128 }}>
            <svg width="128" height="128" viewBox="0 0 128 128">
              <circle cx="64" cy="64" r="54" fill="none" stroke={t.goldDim} strokeWidth="9" />
              <motion.circle
                cx="64" cy="64" r="54" fill="none"
                stroke={`url(#goldGrad)`} strokeWidth="9"
                strokeLinecap="round"
                initial={{ strokeDashoffset: 2 * Math.PI * 54 }}
                animate={inView ? scoreArc(score) : {}}
                transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                transform="rotate(-90 64 64)"
              />
              <defs>
                <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={t.gold} />
                  <stop offset="100%" stopColor={t.goldLight} />
                </linearGradient>
              </defs>
            </svg>
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <motion.span
                initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.8 }}
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 34, fontWeight: 700, color: t.gold, lineHeight: 1 }}
              >
                {score}
              </motion.span>
              <span style={{ fontSize: 11, color: t.muted, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif" }}>Score</span>
            </div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 13, color: t.gold, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.04em" }}>EXCELLENT</div>
            <div style={{ fontSize: 11, color: t.muted, fontFamily: "'DM Sans', sans-serif", marginTop: 2 }}>Security Rating</div>
          </div>
        </GlassCard>

        {/* Badges Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
          {badges.map((b, i) => (
            <motion.div key={b.label} {...fadeUp(0.1 + i * 0.07)}
              style={{
                background: t.surface2, border: `1px solid ${t.border}`,
                borderRadius: 14, padding: "14px 18px",
                display: "flex", alignItems: "center", gap: 12,
              }}
            >
              <div style={{ background: b.active ? t.greenDim : t.dangerDim, borderRadius: 9, padding: 8, display: "flex" }}>
                <b.icon size={16} color={b.active ? t.green : t.danger} />
              </div>
              <div>
                <div style={{ fontSize: 13, color: t.text, fontWeight: 500, fontFamily: "'DM Sans', sans-serif" }}>{b.label}</div>
                <div style={{ fontSize: 11, color: b.active ? t.green : t.danger, fontFamily: "'DM Sans', sans-serif", marginTop: 2 }}>
                  {b.active ? "● Active" : "○ Inactive"}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function PasswordAuth({ t }) {
  const [cur, setCur] = useState("");
  const [nw, setNw] = useState("");
  const [conf, setConf] = useState("");
  const [twofa, setTwofa] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  return (
    <motion.div {...fadeUp(0.12)}>
      <GlassCard t={t} glowGold>
        <SectionLabel t={t} icon={Lock} label="Password & Authentication" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 32 }}>
          {/* Password Form */}
          <div>
            <p style={{ fontSize: 12, color: t.muted, marginBottom: 20, fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.04em", textTransform: "uppercase" }}>Update Password</p>
            <PasswordInput t={t} label="Current Password" placeholder="Enter current password" value={cur} onChange={setCur} />
            <PasswordInput t={t} label="New Password" placeholder="Enter new password" value={nw} onChange={setNw} />
            <StrengthMeter t={t} password={nw} />
            <PasswordInput t={t} label="Confirm Password" placeholder="Confirm new password" value={conf} onChange={setConf} />
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: `0 4px 24px ${t.goldDim}` }}
              whileTap={{ scale: 0.97 }}
              onClick={handleSave}
              style={{
                width: "100%", padding: "13px 0", marginTop: 4,
                background: saved ? t.greenDim : `linear-gradient(135deg, ${t.gold}, ${t.goldLight})`,
                border: `1px solid ${saved ? t.green : t.gold}`,
                borderRadius: 12, color: saved ? t.green : "#1a1000",
                fontSize: 13, fontWeight: 700, letterSpacing: "0.08em",
                textTransform: "uppercase", cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                transition: "all 0.3s",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              }}
            >
              <AnimatePresence mode="wait">
                {saved ? (
                  <motion.span key="saved" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <CheckCircle size={15} /> Saved Successfully
                  </motion.span>
                ) : (
                  <motion.span key="save" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <Key size={14} style={{ display: "inline", marginRight: 6 }} />Update Password
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>

          {/* 2FA + Trusted Devices */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <p style={{ fontSize: 12, color: t.muted, marginBottom: 4, fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.04em", textTransform: "uppercase" }}>Two-Factor Authentication</p>
            <div style={{ background: t.surface2, border: `1px solid ${t.borderDim}`, borderRadius: 16, padding: "18px 20px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ background: twofa ? t.goldDim : t.iconBg, border: `1px solid ${twofa ? t.border : t.borderDim}`, borderRadius: 10, padding: 9, display: "flex" }}>
                    <Smartphone size={17} color={twofa ? t.gold : t.muted} />
                  </div>
                  <div>
                    <div style={{ fontSize: 14, color: t.text, fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>Authenticator App</div>
                    <div style={{ fontSize: 12, color: t.muted, fontFamily: "'DM Sans', sans-serif" }}>{twofa ? "Enabled — Google Auth" : "Disabled"}</div>
                  </div>
                </div>
                <GoldToggle t={t} checked={twofa} onChange={setTwofa} />
              </div>
              <AnimatePresence>
                {twofa && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} style={{ overflow: "hidden" }}>
                    <div style={{ height: 1, background: t.borderDim, margin: "12px 0" }} />
                    <div style={{ fontSize: 12, color: t.muted, fontFamily: "'DM Sans', sans-serif", display: "flex", alignItems: "center", gap: 6 }}>
                      <ShieldCheck size={13} color={t.green} />
                      Your account has an additional layer of security
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div style={{ background: t.surface2, border: `1px solid ${t.borderDim}`, borderRadius: 16, padding: "18px 20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                <div style={{ background: t.blueDim, borderRadius: 10, padding: 9, display: "flex" }}>
                  <Monitor size={17} color={t.blue} />
                </div>
                <div>
                  <div style={{ fontSize: 14, color: t.text, fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>Trusted Devices</div>
                  <div style={{ fontSize: 12, color: t.muted, fontFamily: "'DM Sans', sans-serif" }}>Devices that skip 2FA</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                {[1, 2, 3].map(i => (
                  <div key={i} style={{ width: 32, height: 32, borderRadius: 8, background: t.goldDim, border: `1px solid ${t.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontSize: 11, color: t.gold, fontWeight: 700, fontFamily: "'DM Sans', sans-serif" }}>{i}</span>
                  </div>
                ))}
                <div style={{ fontSize: 12, color: t.muted, fontFamily: "'DM Sans', sans-serif", marginLeft: 6 }}>3 Trusted Devices</div>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}

function ActiveSessions({ t }) {
  const [sessions, setSessions] = useState(SESSIONS);
  const removeSession = (id) => setSessions(s => s.filter(x => x.id !== id));

  return (
    <motion.div {...fadeUp(0.14)}>
      <GlassCard t={t}>
        <SectionLabel t={t} icon={Monitor} label="Active Sessions" />
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {sessions.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20, height: 0 }}
              transition={{ delay: i * 0.06 }}
              layout
              style={{
                background: s.current ? t.goldDim : t.surface2,
                border: `1px solid ${s.current ? t.border : t.borderDim}`,
                borderRadius: 14, padding: "16px 18px",
                display: "flex", alignItems: "center", gap: 14,
              }}
            >
              <div style={{ background: s.current ? t.gold + "22" : t.iconBg, border: `1px solid ${s.current ? t.border : t.borderDim}`, borderRadius: 10, padding: "10px 11px", display: "flex", flexShrink: 0 }}>
                <DeviceIcon type={s.icon} color={s.current ? t.gold : t.iconDim} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 14, color: t.text, fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>{s.device}</span>
                  {s.current && (
                    <span style={{ fontSize: 10, color: t.gold, background: t.goldDim, border: `1px solid ${t.border}`, borderRadius: 6, padding: "2px 8px", letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}>
                      Current
                    </span>
                  )}
                </div>
                <div style={{ display: "flex", gap: 16, marginTop: 4, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 12, color: t.muted, fontFamily: "'DM Sans', sans-serif", display: "flex", alignItems: "center", gap: 4 }}>
                    <Globe size={11} /> {s.browser} · {s.os}
                  </span>
                  <span style={{ fontSize: 12, color: t.muted, fontFamily: "'DM Sans', sans-serif", display: "flex", alignItems: "center", gap: 4 }}>
                    <MapPin size={11} /> {s.location}
                  </span>
                  <span style={{ fontSize: 12, color: s.current ? t.green : t.muted, fontFamily: "'DM Sans', sans-serif", display: "flex", alignItems: "center", gap: 4 }}>
                    <Clock size={11} /> {s.lastActive}
                  </span>
                </div>
              </div>
              {!s.current && (
                <motion.button
                  whileHover={{ scale: 1.1, color: t.danger }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => removeSession(s.id)}
                  style={{ background: "none", border: `1px solid ${t.borderDim}`, borderRadius: 8, padding: 8, cursor: "pointer", color: t.muted, display: "flex", transition: "color 0.2s, border-color 0.2s", flexShrink: 0 }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = t.danger + "55"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = t.borderDim; }}
                >
                  <X size={14} />
                </motion.button>
              )}
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}

function LoginActivity({ t }) {
  return (
    <motion.div {...fadeUp(0.16)}>
      <GlassCard t={t}>
        <SectionLabel t={t} icon={Activity} label="Login Activity" />
        <div style={{ position: "relative", paddingLeft: 28 }}>
          <div style={{ position: "absolute", left: 8, top: 10, bottom: 10, width: 2, background: `linear-gradient(180deg, ${t.gold}, ${t.border}, transparent)`, borderRadius: 1 }} />
          {ACTIVITY.map((a, i) => (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 + i * 0.06 }}
              style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: i < ACTIVITY.length - 1 ? 20 : 0, position: "relative" }}
            >
              <div style={{
                position: "absolute", left: -28, top: 4, width: 14, height: 14, borderRadius: "50%",
                background: a.status === "success" ? t.greenDim : t.dangerDim,
                border: `2px solid ${a.status === "success" ? t.green : t.danger}`,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: a.status === "success" ? t.green : t.danger }} />
              </div>
              <div style={{
                flex: 1, background: t.surface2, border: `1px solid ${a.status === "success" ? t.borderDim : t.danger + "22"}`,
                borderRadius: 12, padding: "12px 16px",
              }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 6 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    {a.status === "success"
                      ? <CheckCircle size={14} color={t.green} />
                      : <XCircle size={14} color={t.danger} />}
                    <span style={{ fontSize: 13, color: t.text, fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>{a.event}</span>
                  </div>
                  <span style={{ fontSize: 11, color: t.muted, fontFamily: "'DM Sans', sans-serif" }}>{a.time}</span>
                </div>
                <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 11, color: t.muted, fontFamily: "'DM Sans', sans-serif", display: "flex", alignItems: "center", gap: 4 }}>
                    <Globe size={10} /> {a.ip}
                  </span>
                  <span style={{ fontSize: 11, color: t.muted, fontFamily: "'DM Sans', sans-serif", display: "flex", alignItems: "center", gap: 4 }}>
                    <MapPin size={10} /> {a.location}
                  </span>
                  <span style={{ fontSize: 11, color: t.muted, fontFamily: "'DM Sans', sans-serif" }}>{a.device}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}

function SecurityPreferences({ t }) {
  const [prefs, setPrefs] = useState({
    loginAlerts: true, deviceApproval: true, suspiciousDetect: true,
    biometric: false, autoLogout: true,
  });
  const toggle = (k) => setPrefs(p => ({ ...p, [k]: !p[k] }));

  const prefList = [
    { key: "loginAlerts", icon: Bell, label: "Login Alerts", desc: "Receive email notifications for every new sign-in" },
    { key: "deviceApproval", icon: Smartphone, label: "New Device Approval", desc: "Require approval before signing in from a new device" },
    { key: "suspiciousDetect", icon: Radio, label: "Suspicious Activity Detection", desc: "Alert when unusual activity is detected on your account" },
    { key: "biometric", icon: Fingerprint, label: "Biometric Login", desc: "Use fingerprint or Face ID to authenticate" },
    { key: "autoLogout", icon: RefreshCw, label: "Auto Logout on Inactivity", desc: "Automatically sign out after 30 minutes of inactivity" },
  ];

  return (
    <motion.div {...fadeUp(0.18)}>
      <GlassCard t={t}>
        <SectionLabel t={t} icon={Shield} label="Security Preferences" />
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {prefList.map((p, i) => (
            <motion.div
              key={p.key}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              whileHover={{ background: t.surface2 }}
              style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: 14, cursor: "pointer", transition: "background 0.2s", border: `1px solid transparent` }}
              onClick={() => toggle(p.key)}
            >
              <div style={{ background: prefs[p.key] ? t.goldDim : t.iconBg, border: `1px solid ${prefs[p.key] ? t.border : t.iconBorder}`, borderRadius: 10, padding: 9, display: "flex", flexShrink: 0 }}>
                <p.icon size={16} color={prefs[p.key] ? t.gold : t.iconDim} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, color: t.text, fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>{p.label}</div>
                <div style={{ fontSize: 12, color: t.muted, fontFamily: "'DM Sans', sans-serif", marginTop: 2 }}>{p.desc}</div>
              </div>
              <GoldToggle t={t} checked={prefs[p.key]} onChange={() => toggle(p.key)} />
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}

function DangerZone({ t }) {
  const [confirm, setConfirm] = useState(null);

  const actions = [
    { id: "logout", icon: LogOut, label: "Logout All Devices", desc: "Terminate all active sessions except the current one", color: t.danger },
    { id: "clear", icon: Trash2, label: "Clear All Sessions", desc: "Permanently clear all stored session data and cookies", color: t.danger },
    { id: "delete", icon: UserX, label: "Delete Account", desc: "Permanently delete your account and all associated data", color: t.danger },
  ];

  return (
    <motion.div {...fadeUp(0.2)}>
      <GlassCard t={t} glowDanger style={{ border: `1px solid ${t.danger}33` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 22 }}>
          <div style={{ background: t.dangerDim, border: `1px solid ${t.danger}44`, borderRadius: 10, padding: "7px 9px", display: "flex" }}>
            <AlertTriangle size={16} color={t.danger} />
          </div>
          <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 19, fontWeight: 700, letterSpacing: "0.04em", color: t.danger }}>
            Danger Zone
          </span>
        </div>
        <div style={{ background: t.dangerDim, border: `1px solid ${t.danger}33`, borderRadius: 12, padding: "12px 16px", marginBottom: 20, display: "flex", alignItems: "flex-start", gap: 10 }}>
          <Info size={15} color={t.danger} style={{ flexShrink: 0, marginTop: 1 }} />
          <p style={{ fontSize: 12, color: t.danger, margin: 0, fontFamily: "'DM Sans', sans-serif", lineHeight: 1.6, opacity: 0.85 }}>
            Actions in this section are <strong>irreversible</strong>. Please proceed with extreme caution. Any destructive action will be logged and may require additional verification.
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {actions.map((a, i) => (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, background: t.surface2, border: `1px solid ${t.borderDim}`, borderRadius: 14, padding: "14px 18px" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ background: t.dangerDim, borderRadius: 9, padding: 8, display: "flex" }}>
                  <a.icon size={16} color={t.danger} />
                </div>
                <div>
                  <div style={{ fontSize: 14, color: t.text, fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>{a.label}</div>
                  <div style={{ fontSize: 12, color: t.muted, fontFamily: "'DM Sans', sans-serif", marginTop: 2 }}>{a.desc}</div>
                </div>
              </div>
              <AnimatePresence mode="wait">
                {confirm === a.id ? (
                  <motion.div key="confirm" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                    <motion.button whileTap={{ scale: 0.95 }} onClick={() => setConfirm(null)}
                      style={{ padding: "7px 14px", borderRadius: 9, background: t.iconBg, border: `1px solid ${t.borderDim}`, color: t.muted, cursor: "pointer", fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>
                      Cancel
                    </motion.button>
                    <motion.button whileTap={{ scale: 0.95 }} onClick={() => setConfirm(null)}
                      style={{ padding: "7px 14px", borderRadius: 9, background: t.dangerDim, border: `1px solid ${t.danger}55`, color: t.danger, cursor: "pointer", fontSize: 12, fontWeight: 700, fontFamily: "'DM Sans', sans-serif" }}>
                      Confirm
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.button key="act" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    whileHover={{ scale: 1.04, boxShadow: `0 2px 16px ${t.dangerDim}` }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setConfirm(a.id)}
                    style={{ padding: "8px 18px", borderRadius: 10, background: t.dangerDim, border: `1px solid ${t.danger}44`, color: t.danger, cursor: "pointer", fontSize: 12, fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif", display: "flex", alignItems: "center", gap: 6, flexShrink: 0, whiteSpace: "nowrap" }}>
                    <ChevronRight size={13} /> Proceed
                  </motion.button>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}

// ─── Main App ────────────────────────────────────────────────────────────────
export default function SecurityPage() {
  const t = useThemeColors();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        ::placeholder { color: ${t.muted}; opacity: 0.7; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${t.border}; border-radius: 3px; }
        input, button { transition: all 0.2s ease; }
      `}</style>
      <div style={{ background: t.bg, minHeight: "100vh", fontFamily: "'DM Sans', sans-serif", transition: "background 0.4s, color 0.4s" }}>
        {/* Subtle Grain Texture Overlay */}
        <div style={{ position: "fixed", inset: 0, pointerEvents: "none", opacity: 0.018, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, backgroundSize: "180px", zIndex: 9999 }} />

        {/* Ambient Glow */}
        <div style={{ position: "fixed", top: "-20%", left: "50%", transform: "translateX(-50%)", width: "60vw", height: "40vh", background: `radial-gradient(ellipse, ${t.goldDim} 0%, transparent 70%)`, pointerEvents: "none", zIndex: 0, opacity: 0.6 }} />

        {/* Content */}
        <div style={{ position: "relative", zIndex: 1, maxWidth: 1080, margin: "0 auto", padding: "clamp(24px, 5vw, 56px) clamp(16px, 4vw, 40px)" }}>

          {/* Decorative top bar */}
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ height: 2, background: `linear-gradient(90deg, transparent, ${t.gold}, ${t.goldLight}, ${t.gold}, transparent)`, borderRadius: 1, marginBottom: 40, transformOrigin: "center" }} />

          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <SecurityOverview t={t} />
            <PasswordAuth t={t} />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 480px), 1fr))", gap: 24 }}>
              <ActiveSessions t={t} />
              <LoginActivity t={t} />
            </div>
            <SecurityPreferences t={t} />
            <DangerZone t={t} />
          </div>

          {/* Footer accent */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
            style={{ textAlign: "center", marginTop: 48, paddingTop: 24, borderTop: `1px solid ${t.borderDim}` }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 6 }}>
              <ShieldCheck size={14} color={t.gold} />
              <span style={{ fontSize: 12, color: t.gold, letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>Wheelzy Security Center</span>
            </div>
            <p style={{ fontSize: 11, color: t.muted, fontFamily: "'DM Sans', sans-serif", margin: 0, letterSpacing: "0.04em" }}>
              Your data is protected with enterprise-grade encryption
            </p>
          </motion.div>
        </div>
      </div>
    </>
  );
}