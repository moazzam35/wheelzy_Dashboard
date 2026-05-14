"use client"
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { validateCredentials, setSession, isLoggedIn } from "../lib/auth";
import {
  Car, Eye, EyeOff, Shield, User, ArrowRight,
  Lock, Mail, AlertCircle, CheckCircle2, Zap,
} from "lucide-react";


// ─── Theme ────────────────────────────────────────────────────────────────────
const C = {
  bg: "#0d0d10",
  surface: "#111115",
  surface2: "#18181e",
  border: "rgba(201,168,76,0.18)",
  borderDim: "rgba(255,255,255,0.06)",
  borderFocus: "rgba(201,168,76,0.55)",
  text: "#f0ede8",
  textSoft: "#c8c4bc",
  muted: "#5a5a68",
  gold: "#c9a84c",
  goldLight: "#e2c16e",
  goldDim: "rgba(201,168,76,0.13)",
  goldGlow: "rgba(201,168,76,0.22)",
  danger: "#e05252",
  dangerDim: "rgba(224,82,82,0.12)",
  green: "#4ade80",
  greenDim: "rgba(74,222,128,0.1)",
  iconDim: "#4a4a58",
};


function BackgroundGrid() {
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {/* Base grid */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `
          linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "52px 52px",
      }} />

      {/* Radial vignette */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 80% 70% at 50% 50%, transparent 30%, #0d0d10 100%)",
      }} />

      {/* Top gold glow */}
      <div style={{
        position: "absolute", top: -120, left: "50%", transform: "translateX(-50%)",
        width: 700, height: 300,
        background: "radial-gradient(ellipse at center, rgba(201,168,76,0.12) 0%, transparent 70%)",
        filter: "blur(20px)",
      }} />

      {/* Floating orbs */}
      <motion.div
        animate={{ y: [0, -20, 0], opacity: [0.4, 0.7, 0.4] }}
        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
        style={{ position: "absolute", bottom: "20%", left: "8%", width: 180, height: 180, borderRadius: "50%", background: "radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%)", filter: "blur(10px)" }}
      />
      <motion.div
        animate={{ y: [0, 18, 0], opacity: [0.3, 0.55, 0.3] }}
        transition={{ repeat: Infinity, duration: 9, ease: "easeInOut", delay: 2 }}
        style={{ position: "absolute", top: "25%", right: "6%", width: 240, height: 240, borderRadius: "50%", background: "radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 70%)", filter: "blur(14px)" }}
      />
    </div>
  );
}

// ─── Gold animated line ───────────────────────────────────────────────────────
function GoldLine() {
  return (
    <div style={{ position: "relative", height: 2, width: "100%", overflow: "hidden", borderRadius: 2 }}>
      <div style={{ position: "absolute", inset: 0, background: C.borderDim }} />
      <motion.div
        animate={{ x: ["-100%", "200%"] }}
        transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut", repeatDelay: 1.6 }}
        style={{ position: "absolute", top: 0, left: 0, width: "45%", height: "100%", background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)` }}
      />
    </div>
  );
}

// ─── Input Field ─────────────────────────────────────────────────────────────
function Field({ label, type, value, onChange, placeholder, icon: Icon, error, success, autoComplete }) {
  const [focused, setFocused] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const isPass = type === "password";
  const actualType = isPass ? (showPass ? "text" : "password") : type;

  const borderColor = error ? C.danger : success ? C.green + "88" : focused ? C.borderFocus : C.borderDim;
  const shadowColor = error ? "rgba(224,82,82,0.12)" : focused ? C.goldGlow : "transparent";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
      <label style={{ fontSize: 11, fontWeight: 600, color: C.muted, letterSpacing: "0.07em", textTransform: "uppercase" }}>
        {label}
      </label>
      <div style={{ position: "relative" }}>
        {/* Left icon */}
        <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", transition: "color 0.2s", color: focused ? C.gold : C.iconDim, display: "flex" }}>
          <Icon size={15} />
        </div>

        <input
          type={actualType}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: "100%", boxSizing: "border-box",
            padding: `13px 44px 13px 42px`,
            borderRadius: 11,
            background: focused ? "#15151a" : C.surface2,
            border: `1.5px solid ${borderColor}`,
            color: C.text, fontSize: 14, fontFamily: "inherit",
            outline: "none", transition: "border 0.2s, background 0.2s, box-shadow 0.2s",
            boxShadow: `0 0 0 3px ${shadowColor}`,
          }}
        />

        {/* Right: password toggle or status icon */}
        <div style={{ position: "absolute", right: 13, top: "50%", transform: "translateY(-50%)", display: "flex", alignItems: "center" }}>
          {isPass ? (
            <button type="button" onClick={() => setShowPass(!showPass)} style={{ background: "none", border: "none", cursor: "pointer", color: C.muted, display: "flex", padding: 2, transition: "color 0.18s" }}
              onMouseEnter={e => e.currentTarget.style.color = C.gold}
              onMouseLeave={e => e.currentTarget.style.color = C.muted}>
              {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          ) : error ? (
            <AlertCircle size={15} color={C.danger} />
          ) : success ? (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 400 }}>
              <CheckCircle2 size={15} color={C.green} />
            </motion.div>
          ) : null}
        </div>
      </div>

      <AnimatePresence>
        {error && (
          <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.18 }}
            style={{ fontSize: 11, color: C.danger, display: "flex", alignItems: "center", gap: 5 }}>
            <AlertCircle size={11} /> {error}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Role Card ────────────────────────────────────────────────────────────────
function RoleCard({ role, label, desc, icon: Icon, selected, onClick }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      style={{
        flex: 1, padding: "14px 12px", borderRadius: 12, cursor: "pointer",
        border: `1.5px solid ${selected ? C.border : C.borderDim}`,
        background: selected ? C.goldDim : "transparent",
        fontFamily: "inherit", textAlign: "center",
        transition: "all 0.2s", position: "relative", overflow: "hidden",
      }}
    >
      {selected && (
        <motion.div
          layoutId="role-bg"
          style={{ position: "absolute", inset: 0, background: C.goldDim, borderRadius: 11 }}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, margin: "0 auto 8px", display: "flex", alignItems: "center", justifyContent: "center", background: selected ? C.gold + "22" : C.surface2, border: `1px solid ${selected ? C.border : C.borderDim}`, transition: "all 0.2s" }}>
          <Icon size={16} color={selected ? C.gold : C.muted} />
        </div>
        <div style={{ fontSize: 13, fontWeight: 700, color: selected ? C.gold : C.textSoft, marginBottom: 3, transition: "color 0.2s" }}>{label}</div>
        <div style={{ fontSize: 11, color: C.muted, lineHeight: 1.4 }}>{desc}</div>
      </div>
    </motion.button>
  );
}

// ─── Main Login Page ──────────────────────────────────────────────────────────
export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const [shake, setShake] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    if (isLoggedIn()) {
      const storedRole = typeof window !== "undefined" ? localStorage.getItem("userRole") : null;
      router.replace(storedRole === "worker" ? "/workers" : "/dashboard");
    }
  }, [router]);

  // Demo credentials hint
  const DEMO = {
    admin:  { email: "admin@wheelzy.com",  pass: "Admin@2025" },
    worker: { email: "driver@wheelzy.com", pass: "Driver@2025" },
  };

  const validate = () => {
    const e = {};
    if (!email) e.email = "Email address is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email address";
    if (!password) e.password = "Password is required";
    else if (password.length < 6) e.password = "Password must be at least 6 characters";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }
    setErrors({});
    setLoading(true);

    // Simulate network delay then validate
    await new Promise(r => setTimeout(r, 1200));

    const matchedRole = validateCredentials(email, password);
    if (!matchedRole) {
      setLoading(false);
      setErrors({ password: "Invalid email or password" });
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    // Persist session
    setSession(matchedRole);
    setLoading(false);
    setSuccess(true);

    // Redirect after brief success animation
    setTimeout(() => {
      router.push(matchedRole === "worker" ? "/workers" : "/dashboard");
    }, 800);
  };

  const fillDemo = () => {
    setEmail(DEMO[role].email);
    setPassword(DEMO[role].pass);
    setErrors({});
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bg, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "-apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif", position: "relative", padding: "24px 16px" }}>
      <BackgroundGrid />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 440 }}
      >
        {/* Outer glow ring */}
        <div style={{ position: "absolute", inset: -1, borderRadius: 22, background: `linear-gradient(135deg, ${C.border}, transparent, ${C.border})`, zIndex: 0 }} />

        <motion.div
          animate={shake ? { x: [0, -8, 8, -6, 6, -3, 3, 0] } : { x: 0 }}
          transition={{ duration: 0.45 }}
          style={{ position: "relative", zIndex: 1, background: C.surface, borderRadius: 21, border: `1px solid ${C.borderDim}`, overflow: "hidden", boxShadow: "0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.03)" }}
        >
          {/* Gold top accent line */}
          <GoldLine />

          {/* Header */}
          <div style={{ padding: "32px 36px 28px" }}>
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.4 }}
              style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 30 }}
            >
              <div style={{ width: 38, height: 38, borderRadius: 11, background: `linear-gradient(135deg, ${C.gold}, ${C.goldLight})`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 4px 18px ${C.goldGlow}, 0 0 0 1px ${C.border}` }}>
                <Car size={17} color="#0d0d10" />
              </div>
              <div>
                <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 17, fontWeight: 700, color: C.text, letterSpacing: "0.04em", lineHeight: 1 }}>Wheelzy</div>
                <div style={{ fontSize: 8, color: C.gold, letterSpacing: "0.2em", textTransform: "uppercase", marginTop: 3, fontWeight: 600 }}>Automotive Suite</div>
              </div>

              {/* Live indicator */}
              <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6, padding: "4px 10px", borderRadius: 20, background: C.greenDim, border: `1px solid ${C.green}33` }}>
                <motion.div animate={{ opacity: [1, 0.3, 1] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }} style={{ width: 5, height: 5, borderRadius: "50%", background: C.green }} />
                <span style={{ fontSize: 10, fontWeight: 600, color: C.green }}>System Live</span>
              </div>
            </motion.div>

            {/* Title */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.22 }}>
              <h1 style={{ fontSize: 22, fontWeight: 700, color: C.text, margin: "0 0 5px", letterSpacing: "-0.025em" }}>
                Welcome back
              </h1>
              <p style={{ fontSize: 13, color: C.muted, margin: 0, lineHeight: 1.5 }}>
                Sign in to your {role === "admin" ? "admin control panel" : "driver workspace"}
              </p>
            </motion.div>
          </div>

          {/* Divider */}
          <div style={{ height: 1, background: C.borderDim, margin: "0 36px" }} />

          {/* Body */}
          <form onSubmit={handleSubmit} style={{ padding: "26px 36px 32px" }}>

            {/* Role selector */}
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28 }} style={{ marginBottom: 22 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: C.muted, letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 10 }}>Sign in as</div>
              <div style={{ display: "flex", gap: 10 }}>
                <RoleCard
                  role="admin" label="Admin" desc="Full system access"
                  icon={Shield} selected={role === "admin"}
                  onClick={() => { setRole("admin"); setErrors({}); }}
                />
                <RoleCard
                  role="worker" label="Worker" desc="Driver & field access"
                  icon={User} selected={role === "worker"}
                  onClick={() => { setRole("worker"); setErrors({}); }}
                />
              </div>
            </motion.div>

            {/* Fields */}
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.33 }} style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 18 }}>
              <Field
                label="Email Address" type="email" value={email} onChange={v => { setEmail(v); if (errors.email) setErrors(p => ({ ...p, email: "" })); }}
                placeholder={role === "admin" ? "admin@wheelzy.com" : "driver@wheelzy.com"}
                icon={Mail} error={errors.email} success={email && !errors.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)}
                autoComplete="email"
              />
              <Field
                label="Password" type="password" value={password} onChange={v => { setPassword(v); if (errors.password) setErrors(p => ({ ...p, password: "" })); }}
                placeholder="Enter your password"
                icon={Lock} error={errors.password} success={password.length >= 6 && !errors.password}
                autoComplete="current-password"
              />
            </motion.div>

            {/* Remember + Forgot */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.38 }} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
              <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                <div
                  onClick={() => setRemember(!remember)}
                  style={{ width: 16, height: 16, borderRadius: 4, border: `1.5px solid ${remember ? C.gold : C.borderDim}`, background: remember ? C.gold : "transparent", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.18s", cursor: "pointer", flexShrink: 0 }}
                >
                  {remember && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500 }}>
                    <CheckCircle2 size={10} color="#0d0d10" />
                  </motion.div>}
                </div>
                <span style={{ fontSize: 12, color: C.muted }}>Remember me</span>
              </label>
              <button type="button" style={{ fontSize: 12, color: C.gold, background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", fontWeight: 500, padding: 0, transition: "color 0.18s" }}
                onMouseEnter={e => e.currentTarget.style.color = C.goldLight}
                onMouseLeave={e => e.currentTarget.style.color = C.gold}>
                Forgot password?
              </button>
            </motion.div>

            {/* Submit button */}
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.42 }}>
              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div key="success" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} style={{ width: "100%", padding: "14px", borderRadius: 12, background: C.greenDim, border: `1.5px solid ${C.green}44`, display: "flex", alignItems: "center", justifyContent: "center", gap: 9 }}>
                    <CheckCircle2 size={17} color={C.green} />
                    <span style={{ fontSize: 14, fontWeight: 700, color: C.green }}>Authenticated — Redirecting…</span>
                  </motion.div>
                ) : (
                  <motion.button
                    key="submit"
                    type="submit"
                    disabled={loading}
                    whileHover={!loading ? { scale: 1.015, boxShadow: `0 6px 28px ${C.goldGlow}` } : {}}
                    whileTap={!loading ? { scale: 0.98 } : {}}
                    style={{
                      width: "100%", padding: "14px", borderRadius: 12, border: "none",
                      backgroundImage: loading ? "none" : `linear-gradient(135deg, ${C.gold} 0%, ${C.goldLight} 50%, ${C.gold} 100%)`,
                      backgroundColor: loading ? C.goldDim : "transparent",
                      backgroundSize: "200% 100%",
                      color: loading ? C.gold : "#0d0d10",
                      fontSize: 14, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer",
                      fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 9,
                      transition: "background 0.3s, box-shadow 0.2s",
                      boxShadow: `0 4px 20px ${C.goldDim}`,
                    }}
                  >
                    {loading ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                          style={{ width: 16, height: 16, border: `2px solid ${C.gold}44`, borderTopColor: C.gold, borderRadius: "50%" }}
                        />
                        <span>Authenticating…</span>
                      </>
                    ) : (
                      <>
                        <span>Sign In {role === "admin" ? "as Admin" : "as Worker"}</span>
                        <ArrowRight size={15} />
                      </>
                    )}
                  </motion.button>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Demo hint */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} style={{ marginTop: 18, padding: "12px 14px", borderRadius: 10, background: C.surface2, border: `1px solid ${C.borderDim}`, display: "flex", alignItems: "center", gap: 10 }}>
              <Zap size={13} color={C.gold} style={{ flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: C.muted, lineHeight: 1.5 }}>
                  <span style={{ color: C.textSoft, fontWeight: 600 }}>Demo: </span>
                  {DEMO[role].email} / {DEMO[role].pass}
                </div>
              </div>
              <button type="button" onClick={fillDemo} style={{ fontSize: 11, color: C.gold, background: C.goldDim, border: `1px solid ${C.border}`, borderRadius: 7, padding: "4px 10px", cursor: "pointer", fontFamily: "inherit", fontWeight: 600, whiteSpace: "nowrap", flexShrink: 0, transition: "all 0.18s" }}
                onMouseEnter={e => { e.currentTarget.style.background = C.border; }}
                onMouseLeave={e => { e.currentTarget.style.background = C.goldDim; }}>
                Fill
              </button>
            </motion.div>
          </form>

          {/* Footer */}
          <div style={{ padding: "16px 36px 24px", borderTop: `1px solid ${C.borderDim}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 11, color: C.muted }}>© 2025 Wheelzy, Inc.</span>
            <div style={{ display: "flex", gap: 14 }}>
              {["Privacy", "Terms", "Support"].map(l => (
                <button key={l} type="button" style={{ fontSize: 11, color: C.muted, background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", padding: 0, transition: "color 0.18s" }}
                  onMouseEnter={e => e.currentTarget.style.color = C.gold}
                  onMouseLeave={e => e.currentTarget.style.color = C.muted}>
                  {l}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom tagline */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} style={{ textAlign: "center", marginTop: 20 }}>
          <p style={{ fontSize: 12, color: C.iconDim, margin: 0 }}>
            Secure · Encrypted · Enterprise-grade authentication
          </p>
        </motion.div>
      </motion.div>

      <style>{`
        * { box-sizing: border-box; }
        input { caret-color: ${C.gold}; }
        input::placeholder { color: ${C.iconDim}; }
        input:-webkit-autofill {
          -webkit-box-shadow: 0 0 0 100px #15151a inset !important;
          -webkit-text-fill-color: ${C.text} !important;
          caret-color: ${C.gold};
        }
        button { outline: none; }
        button:focus-visible { outline: 2px solid ${C.gold}; outline-offset: 2px; }
      `}</style>
    </div>
  );
}