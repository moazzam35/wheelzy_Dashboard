"use client"
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../lib/ThemeContext";
import {
  MessageCircle, Phone, Mail, AlertTriangle, HelpCircle, Zap,
  Clock, CheckCircle, Star, Inbox, ChevronDown, Upload, Send,
  MessageSquare, Activity, Database, CreditCard, Headphones,
  BookOpen, Code2, PlayCircle, Users, FileText,
  Shield, Settings, DollarSign, UserCheck, Globe, BarChart2,
  ArrowRight, Wifi, Terminal, Bell, Lock, Search, LifeBuoy,
  Sparkles, TrendingUp, Award, RefreshCw, ExternalLink, Layers
} from "lucide-react";

const fadeUp = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 } };
const fadeIn = { initial: { opacity: 0 }, animate: { opacity: 1 } };
const stagger = { animate: { transition: { staggerChildren: 0.08 } } };

function useAnimatedCounter(target, duration = 1800, decimals = 0) {
  const [val, setVal] = useState(0);
  const ref = useRef(false);
  useEffect(() => {
    if (ref.current) return;
    ref.current = true;
    const steps = 60;
    const stepDuration = duration / steps;
    let current = 0;
    const inc = target / steps;
    const timer = setInterval(() => {
      current += inc;
      if (current >= target) { setVal(target); clearInterval(timer); }
      else setVal(parseFloat(current.toFixed(decimals)));
    }, stepDuration);
    return () => clearInterval(timer);
  }, [target, duration, decimals]);
  return val;
}

const quickActions = [
  { icon: MessageCircle, label: "Live Chat", desc: "Connect instantly with a support agent", color: "blue", badge: "Online" },
  { icon: Headphones, label: "Contact Support", desc: "Reach our dedicated support team", color: "gold", badge: null },
  { icon: AlertTriangle, label: "Report a Problem", desc: "Log an issue with your account or listing", color: "danger", badge: null },
  { icon: HelpCircle, label: "FAQ Center", desc: "Browse common questions and answers", color: "green", badge: "500+ Articles" },
  { icon: Activity, label: "System Status", desc: "Monitor platform health in real-time", color: "green", badge: "All Systems Go" },
  { icon: Sparkles, label: "Request Feature", desc: "Suggest improvements to the platform", color: "gold", badge: null },
];

const faqs = [
  {
    category: "Account Management",
    icon: UserCheck,
    items: [
      { q: "How do I update my dealer profile information?", a: "Navigate to Settings → Profile, where you can update your dealership name, contact details, logo, and business hours. Changes are reflected immediately across the platform." },
      { q: "Can I manage multiple dealership accounts under one login?", a: "Yes. Our multi-account system lets you switch between dealerships from the top navigation bar. Contact support to link additional accounts to your email." },
    ]
  },
  {
    category: "Vehicle Listing Issues",
    icon: Settings,
    items: [
      { q: "Why is my vehicle listing showing as pending?", a: "Listings enter a review queue when they contain missing VIN data, unverified mileage, or flagged pricing. Our team typically reviews within 2–4 business hours." },
      { q: "How do I bulk upload vehicle inventory?", a: "Use our CSV import tool under Inventory → Import. Download the template, populate your data, and upload. Supports up to 500 vehicles per batch." },
    ]
  },
  {
    category: "Payment Questions",
    icon: DollarSign,
    items: [
      { q: "When are payments processed and disbursed?", a: "Payments are processed within 24 hours of deal confirmation. Funds are disbursed via ACH transfer to your registered bank account within 2–3 business days." },
      { q: "What fees does Wheelzy charge per transaction?", a: "Our standard fee is 3.5% per completed transaction. Volume dealers on Pro and Enterprise plans receive reduced rates. Contact your account manager for custom pricing." },
    ]
  },
  {
    category: "Verification Process",
    icon: Shield,
    items: [
      { q: "What documents are required for dealer verification?", a: "You will need a valid dealer license, business registration certificate, proof of insurance, and a government-issued ID for the primary account holder." },
      { q: "How long does the verification process take?", a: "Standard verification is completed within 1–2 business days. Expedited review is available for Priority and Enterprise plan members." },
    ]
  },
  {
    category: "Security Concerns",
    icon: Lock,
    items: [
      { q: "How do I enable two-factor authentication?", a: "Go to Settings → Security → Two-Factor Authentication. We support authenticator apps (Google Authenticator, Authy) and SMS verification." },
    ]
  },
  {
    category: "Dashboard Settings",
    icon: Layers,
    items: [
      { q: "Can I customize my dashboard layout and widgets?", a: "Yes. Click the Customize button in the top-right of your dashboard to drag, resize, and configure widgets. Your layout is saved automatically." },
    ]
  },
];

const contactChannels = [
  { icon: Mail, label: "Email Support", desc: "support@wheelzy.com", status: "Replies within 2h", color: "blue", available: true },
  { icon: Phone, label: "Phone Support", desc: "+1 (800) 935-5392", status: "Mon–Fri, 8AM–8PM EST", color: "green", available: true },
  { icon: MessageSquare, label: "WhatsApp", desc: "+1 (800) 935-5393", status: "24/7 messaging support", color: "green", available: true },
  { icon: Clock, label: "Business Hours", desc: "Monday – Friday", status: "8:00 AM – 8:00 PM EST", color: "gold", available: true },
];

const systemServices = [
  { label: "Core API", status: "Operational", uptime: "99.98%" },
  { label: "Database Cluster", status: "Operational", uptime: "100%" },
  { label: "Payment Gateway", status: "Operational", uptime: "99.95%" },
  { label: "Live Chat Services", status: "Operational", uptime: "99.9%" },
  { label: "Image Processing", status: "Operational", uptime: "99.87%" },
  { label: "Email Notifications", status: "Operational", uptime: "100%" },
];

const resources = [
  { icon: BookOpen, label: "Documentation", desc: "Full platform reference guide", badge: "Updated" },
  { icon: Code2, label: "Developer API", desc: "REST API for custom integrations", badge: "v2.4" },
  { icon: PlayCircle, label: "Video Tutorials", desc: "Step-by-step walkthroughs", badge: "48 videos" },
  { icon: Users, label: "Community Forum", desc: "Connect with other dealers", badge: "1.2k members" },
  { icon: FileText, label: "Release Notes", desc: "What's new in each update", badge: "v3.9.1" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function GoldDivider({ T }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 48 }}>
      <div style={{ flex: 1, height: 1, background: T.border }} />
      <div style={{ width: 6, height: 6, borderRadius: "50%", background: T.gold }} />
      <div style={{ flex: 1, height: 1, background: T.border }} />
    </div>
  );
}

function SectionLabel({ T, children }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
      <div style={{ width: 3, height: 18, background: `linear-gradient(180deg, ${T.gold}, ${T.goldLight})`, borderRadius: 4 }} />
      <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", color: T.gold, fontFamily: "inherit" }}>
        {children}
      </span>
    </div>
  );
}

function StatCard({ T, icon: Icon, label, value, unit, color, progress }) {
  const num = useAnimatedCounter(
    typeof value === "number" ? value : parseFloat(value),
    1800,
    value % 1 !== 0 ? 1 : 0
  );

  const colorMap = {
    gold: { fill: T.goldDim, stroke: T.gold },
    green: { fill: T.greenDim, stroke: T.green },
    blue: { fill: T.blueDim, stroke: T.blue },
    danger: { fill: T.dangerDim, stroke: T.danger },
  };
  const c = colorMap[color] || colorMap.gold;

  return (
    <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
      whileHover={{ y: -3 }}
      style={{
        background: T.surface, border: `1px solid ${T.border}`, borderRadius: 20,
        padding: "24px 24px 20px", position: "relative", overflow: "hidden",
      }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${c.stroke}, transparent)` }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
        <div style={{ background: c.fill, border: `1px solid ${c.stroke}20`, borderRadius: 12, width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon size={20} color={c.stroke} />
        </div>
        <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: T.muted }}>{label}</span>
      </div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 12 }}>
        <span style={{ fontSize: 32, fontWeight: 700, color: T.text, fontFamily: "'Playfair Display', serif", letterSpacing: "-0.02em" }}>
          {num}{unit || ""}
        </span>
      </div>
      {progress !== undefined && (
        <div style={{ height: 3, background: T.surface2, borderRadius: 4, overflow: "hidden" }}>
          <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 1.5, delay: 0.3 }}
            style={{ height: "100%", background: `linear-gradient(90deg, ${c.stroke}, ${c.fill.replace("0.12", "0.6").replace("0.10", "0.5").replace("0.13", "0.6")})`, borderRadius: 4 }} />
        </div>
      )}
    </motion.div>
  );
}

function FAQGroup({ T, group }) {
  const [open, setOpen] = useState(null);
  const Icon = group.icon;
  return (
    <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
      style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 20, overflow: "hidden", marginBottom: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "20px 24px", borderBottom: `1px solid ${T.borderDim}` }}>
        <div style={{ background: T.goldDim, border: `1px solid ${T.border}`, borderRadius: 10, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon size={16} color={T.gold} />
        </div>
        <span style={{ fontSize: 14, fontWeight: 600, color: T.text, letterSpacing: "0.02em" }}>{group.category}</span>
      </div>
      {group.items.map((item, i) => (
        <div key={i} style={{ borderBottom: i < group.items.length - 1 ? `1px solid ${T.borderDim}` : "none" }}>
          <button onClick={() => setOpen(open === i ? null : i)}
            style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 24px", background: "none", border: "none", cursor: "pointer", textAlign: "left", gap: 12 }}>
            <span style={{ fontSize: 14, color: T.text, lineHeight: 1.5, fontFamily: "inherit" }}>{item.q}</span>
            <motion.div animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.25 }}>
              <ChevronDown size={16} color={T.muted} />
            </motion.div>
          </button>
          <AnimatePresence>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                <div style={{ padding: "0 24px 20px 24px", borderTop: `1px solid ${T.borderDim}`, paddingTop: 16 }}>
                  <p style={{ fontSize: 13, color: T.muted, lineHeight: 1.75, margin: 0 }}>{item.a}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </motion.div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function HelpSupport() {
  const { T } = useTheme();
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", category: "", priority: "medium", message: "" });
  const [dragging, setDragging] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => { setSubmitted(true); setTimeout(() => setSubmitted(false), 3000); };

  const inputStyle = {
    background: T.surface2, border: `1px solid ${T.border}`, color: T.text,
    borderRadius: 12, padding: "13px 16px", width: "100%", outline: "none",
    fontFamily: "inherit", fontSize: 14, transition: "border-color 0.2s",
    boxSizing: "border-box",
  };

  return (
    <div style={{ background: T.bg, color: T.text, minHeight: "100vh", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&family=Playfair+Display:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        input::placeholder, textarea::placeholder { color: #5a5a68 !important; }
        select option { background: #18181e; color: #f0ede8; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(201,168,76,0.2); border-radius: 3px; }
        .action-card:hover .action-arrow { transform: translateX(4px); opacity: 1; }
        @keyframes pulse-ring { 0% { transform: scale(1); opacity: 0.6; } 100% { transform: scale(1.8); opacity: 0; } }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
      `}</style>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>

        {/* Theme Toggle removed — use header toggle */}

        {/* ── 1. HERO ───────────────────────────────────────────────── */}
        <motion.section initial="initial" animate="animate" variants={stagger}
          style={{ paddingTop: 60, paddingBottom: 80 }}>
          <motion.div variants={fadeUp} transition={{ duration: 0.6 }}>
            <SectionLabel T={T}>Wheelzy Support Center</SectionLabel>
          </motion.div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>
            <div>
              <motion.h1 variants={fadeUp} transition={{ duration: 0.6, delay: 0.05 }}
                style={{ fontSize: 56, fontWeight: 700, lineHeight: 1.1, margin: "0 0 20px", fontFamily: "'Playfair Display', serif", letterSpacing: "-0.02em" }}>
                Help &{" "}
                <span style={{ background: `linear-gradient(135deg, ${T.gold}, ${T.goldLight})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  Support
                </span>
              </motion.h1>
              <motion.p variants={fadeUp} transition={{ duration: 0.6, delay: 0.1 }}
                style={{ fontSize: 17, color: T.muted, lineHeight: 1.75, margin: "0 0 36px", maxWidth: 440 }}>
                Dedicated assistance for dealers and customers. Our expert team ensures your Wheelzy experience is seamless, swift, and exceptional.
              </motion.p>
              <motion.div variants={fadeUp} transition={{ duration: 0.6, delay: 0.15 }}
                style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, background: T.greenDim, border: `1px solid ${T.green}30`, borderRadius: 50, padding: "8px 18px" }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: T.green, position: "relative" }}>
                    <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: T.green, animation: "pulse-ring 1.5s ease-out infinite" }} />
                  </div>
                  <span style={{ fontSize: 13, color: T.green, fontWeight: 500 }}>24/7 Support Available</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, background: T.goldDim, border: `1px solid ${T.border}`, borderRadius: 50, padding: "8px 18px" }}>
                  <Zap size={13} color={T.gold} />
                  <span style={{ fontSize: 13, color: T.gold, fontWeight: 500 }}>Average Response: &lt;2 Hours</span>
                </div>
              </motion.div>
            </div>

            {/* Animated Hero Card */}
            <motion.div variants={fadeUp} transition={{ duration: 0.7, delay: 0.2 }}>
              <div style={{ position: "relative", animation: "float 6s ease-in-out infinite" }}>
                <div style={{ position: "absolute", inset: -1, background: `linear-gradient(135deg, ${T.gold}40, transparent, ${T.gold}20)`, borderRadius: 28, zIndex: 0 }} />
                <div style={{ position: "relative", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 28, padding: 32, zIndex: 1 }}>
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${T.gold}, transparent)`, borderRadius: "28px 28px 0 0" }} />
                  <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
                    <div style={{ width: 52, height: 52, borderRadius: 16, background: T.goldDim, border: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <LifeBuoy size={24} color={T.gold} />
                    </div>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 600, color: T.text }}>Support Center</div>
                      <div style={{ fontSize: 12, color: T.muted }}>Wheelzy Premium Assistance</div>
                    </div>
                    <div style={{ marginLeft: "auto", background: T.greenDim, border: `1px solid ${T.green}30`, borderRadius: 20, padding: "4px 12px", fontSize: 12, color: T.green, fontWeight: 500 }}>Online</div>
                  </div>
                  {[
                    { icon: MessageCircle, label: "Live Agent Connected", time: "Just now", color: T.blue },
                    { icon: CheckCircle, label: "Ticket #W-20847 Resolved", time: "2m ago", color: T.green },
                    { icon: Bell, label: "System Update Deployed", time: "1h ago", color: T.gold },
                  ].map((item, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", background: T.surface2, borderRadius: 12, marginBottom: i < 2 ? 8 : 0, border: `1px solid ${T.borderDim}` }}>
                      <item.icon size={15} color={item.color} />
                      <span style={{ fontSize: 13, color: T.text, flex: 1 }}>{item.label}</span>
                      <span style={{ fontSize: 11, color: T.muted }}>{item.time}</span>
                    </div>
                  ))}
                  <div style={{ marginTop: 20, padding: "14px 18px", background: T.goldDim, border: `1px solid ${T.border}`, borderRadius: 14, display: "flex", alignItems: "center", gap: 10 }}>
                    <Sparkles size={15} color={T.gold} />
                    <span style={{ fontSize: 13, color: T.goldLight, fontWeight: 500 }}>Premium support for all Wheelzy members</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        <GoldDivider T={T} />

        {/* ── 2. QUICK ACTIONS ───────────────────────────────────────── */}
        <motion.section initial="initial" whileInView="animate" viewport={{ once: true, amount: 0.1 }} variants={stagger}
          style={{ marginBottom: 80 }}>
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <SectionLabel T={T}>Quick Assistance</SectionLabel>
            <h2 style={{ fontSize: 36, fontWeight: 700, margin: "0 0 8px", fontFamily: "'Playfair Display', serif" }}>How Can We Help?</h2>
            <p style={{ fontSize: 15, color: T.muted, margin: "0 0 40px" }}>Choose from our specialized support channels</p>
          </motion.div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
            {quickActions.map((action, i) => {
              const colorMap = {
                blue: { bg: T.blueDim, stroke: T.blue },
                gold: { bg: T.goldDim, stroke: T.gold },
                danger: { bg: T.dangerDim, stroke: T.danger },
                green: { bg: T.greenDim, stroke: T.green },
              };
              const c = colorMap[action.color];
              return (
                <motion.div key={i} className="action-card" variants={fadeUp} transition={{ duration: 0.4 }}
                  whileHover={{ y: -4, boxShadow: `0 12px 40px ${c.stroke}15` }}
                  style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 20, padding: "24px", cursor: "pointer", position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: 0, right: 0, width: 120, height: 120, background: c.bg, borderRadius: "0 20px 0 120px", opacity: 0.6 }} />
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16, position: "relative" }}>
                    <div style={{ background: c.bg, border: `1px solid ${c.stroke}30`, borderRadius: 14, width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <action.icon size={22} color={c.stroke} />
                    </div>
                    {action.badge && (
                      <div style={{ background: c.bg, border: `1px solid ${c.stroke}40`, borderRadius: 20, padding: "3px 10px", fontSize: 11, color: c.stroke, fontWeight: 500 }}>{action.badge}</div>
                    )}
                  </div>
                  <div style={{ position: "relative" }}>
                    <div style={{ fontSize: 16, fontWeight: 600, color: T.text, marginBottom: 6 }}>{action.label}</div>
                    <div style={{ fontSize: 13, color: T.muted, lineHeight: 1.5, marginBottom: 16 }}>{action.desc}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, color: c.stroke, fontSize: 13, fontWeight: 500 }}>
                      Get Started
                      <ArrowRight size={13} className="action-arrow" style={{ transition: "transform 0.2s, opacity 0.2s", opacity: 0.7 }} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        <GoldDivider T={T} />

        {/* ── 3. STATS ───────────────────────────────────────────────── */}
        <motion.section initial="initial" whileInView="animate" viewport={{ once: true, amount: 0.15 }} variants={stagger}
          style={{ marginBottom: 80 }}>
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <SectionLabel T={T}>Performance Metrics</SectionLabel>
            <h2 style={{ fontSize: 36, fontWeight: 700, margin: "0 0 8px", fontFamily: "'Playfair Display', serif" }}>Support Analytics</h2>
            <p style={{ fontSize: 15, color: T.muted, margin: "0 0 40px" }}>Real-time performance indicators from our support operations</p>
          </motion.div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
            <StatCard T={T} icon={Clock} label="Avg Response Time" value={1.8} unit="h" color="gold" progress={82} />
            <StatCard T={T} icon={CheckCircle} label="Tickets Resolved" value={98} unit="%" color="green" progress={98} />
            <StatCard T={T} icon={Star} label="Customer Satisfaction" value={4.9} unit="/5" color="blue" progress={96} />
            <StatCard T={T} icon={Inbox} label="Open Requests" value={12} unit="" color="danger" progress={12} />
          </div>
        </motion.section>

        <GoldDivider T={T} />

        {/* ── 4. FAQ ─────────────────────────────────────────────────── */}
        <motion.section initial="initial" whileInView="animate" viewport={{ once: true, amount: 0.05 }} variants={stagger}
          style={{ marginBottom: 80 }}>
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <SectionLabel T={T}>Knowledge Base</SectionLabel>
            <h2 style={{ fontSize: 36, fontWeight: 700, margin: "0 0 8px", fontFamily: "'Playfair Display', serif" }}>Frequently Asked Questions</h2>
            <p style={{ fontSize: 15, color: T.muted, margin: "0 0 40px" }}>Comprehensive answers to the most common inquiries</p>
          </motion.div>
          {faqs.map((group, i) => <FAQGroup key={i} T={T} group={group} />)}
        </motion.section>

        <GoldDivider T={T} />

        {/* ── 5. TICKET FORM ─────────────────────────────────────────── */}
        <motion.section initial="initial" whileInView="animate" viewport={{ once: true, amount: 0.1 }} variants={stagger}
          style={{ marginBottom: 80 }}>
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <SectionLabel T={T}>Ticket Submission</SectionLabel>
            <h2 style={{ fontSize: 36, fontWeight: 700, margin: "0 0 8px", fontFamily: "'Playfair Display', serif" }}>Submit a Support Ticket</h2>
            <p style={{ fontSize: 15, color: T.muted, margin: "0 0 40px" }}>Describe your issue in detail and we'll prioritize accordingly</p>
          </motion.div>
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 24, padding: 40, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent 10%, ${T.gold}, transparent 90%)` }} />

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
              {[
                { label: "Full Name", placeholder: "John Anderson", key: "name" },
                { label: "Email Address", placeholder: "john@dealership.com", key: "email" },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.muted, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>{f.label}</label>
                  <input placeholder={f.placeholder} value={formData[f.key]} onChange={e => setFormData(p => ({ ...p, [f.key]: e.target.value }))}
                    style={inputStyle}
                    onFocus={e => { e.target.style.borderColor = T.gold; e.target.style.boxShadow = `0 0 0 3px ${T.goldDim}`; }}
                    onBlur={e => { e.target.style.borderColor = T.border; e.target.style.boxShadow = "none"; }} />
                </div>
              ))}
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.muted, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Subject</label>
              <input placeholder="Brief description of your issue" value={formData.subject} onChange={e => setFormData(p => ({ ...p, subject: e.target.value }))}
                style={inputStyle}
                onFocus={e => { e.target.style.borderColor = T.gold; e.target.style.boxShadow = `0 0 0 3px ${T.goldDim}`; }}
                onBlur={e => { e.target.style.borderColor = T.border; e.target.style.boxShadow = "none"; }} />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.muted, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Issue Category</label>
                <select value={formData.category} onChange={e => setFormData(p => ({ ...p, category: e.target.value }))}
                  style={{ ...inputStyle, appearance: "none" }}
                  onFocus={e => { e.target.style.borderColor = T.gold; e.target.style.boxShadow = `0 0 0 3px ${T.goldDim}`; }}
                  onBlur={e => { e.target.style.borderColor = T.border; e.target.style.boxShadow = "none"; }}>
                  <option value="">Select a category</option>
                  <option>Account & Profile</option>
                  <option>Vehicle Listings</option>
                  <option>Payments & Billing</option>
                  <option>Technical Issue</option>
                  <option>Verification</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.muted, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Priority Level</label>
                <div style={{ display: "flex", gap: 8 }}>
                  {["low", "medium", "high"].map(p => (
                    <button key={p} onClick={() => setFormData(prev => ({ ...prev, priority: p }))}
                      style={{ flex: 1, padding: "13px 0", borderRadius: 12, border: `1px solid ${formData.priority === p ? T.gold : T.border}`, background: formData.priority === p ? T.goldDim : T.surface2, color: formData.priority === p ? T.gold : T.muted, fontSize: 13, fontWeight: 600, cursor: "pointer", textTransform: "capitalize", transition: "all 0.2s", fontFamily: "inherit" }}>
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.muted, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Message</label>
              <textarea placeholder="Please describe your issue in detail. Include any relevant account information, vehicle IDs, or error messages..." value={formData.message} onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                rows={5}
                style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }}
                onFocus={e => { e.target.style.borderColor = T.gold; e.target.style.boxShadow = `0 0 0 3px ${T.goldDim}`; }}
                onBlur={e => { e.target.style.borderColor = T.border; e.target.style.boxShadow = "none"; }} />
            </div>

            {/* File Upload */}
            <div style={{ marginBottom: 32 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.muted, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Attachments</label>
              <div onDragOver={e => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={e => { e.preventDefault(); setDragging(false); }}
                style={{ border: `2px dashed ${dragging ? T.gold : T.border}`, borderRadius: 16, padding: "28px", textAlign: "center", background: dragging ? T.goldDim : T.surface2, transition: "all 0.2s", cursor: "pointer" }}>
                <Upload size={24} color={dragging ? T.gold : T.muted} style={{ margin: "0 auto 10px" }} />
                <div style={{ fontSize: 14, color: dragging ? T.gold : T.muted }}>
                  Drag & drop files here, or{" "}
                  <span style={{ color: T.gold, fontWeight: 500, cursor: "pointer" }}>browse to upload</span>
                </div>
                <div style={{ fontSize: 12, color: T.muted, marginTop: 6 }}>PNG, JPG, PDF up to 10MB each</div>
              </div>
            </div>

            <AnimatePresence>
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                  style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, padding: "16px 32px", background: T.greenDim, border: `1px solid ${T.green}40`, borderRadius: 14, color: T.green, fontSize: 15, fontWeight: 500 }}>
                  <CheckCircle size={18} /> Ticket submitted successfully! Confirmation sent to your email.
                </motion.div>
              ) : (
                <motion.button onClick={handleSubmit}
                  whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                  style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, padding: "16px 40px", background: `linear-gradient(135deg, ${T.gold}, ${T.goldLight})`, border: "none", borderRadius: 14, color: "#0d0d10", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.02em", width: "auto" }}>
                  <Send size={16} /> Submit Support Ticket
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.section>

        <GoldDivider T={T} />

        {/* ── 6. CONTACT CHANNELS ────────────────────────────────────── */}
        <motion.section initial="initial" whileInView="animate" viewport={{ once: true, amount: 0.1 }} variants={stagger}
          style={{ marginBottom: 80 }}>
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <SectionLabel T={T}>Direct Channels</SectionLabel>
            <h2 style={{ fontSize: 36, fontWeight: 700, margin: "0 0 8px", fontFamily: "'Playfair Display', serif" }}>Contact Us Directly</h2>
            <p style={{ fontSize: 15, color: T.muted, margin: "0 0 40px" }}>Multiple pathways to reach our dedicated support team</p>
          </motion.div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            {contactChannels.map((ch, i) => {
              const colorMap = { blue: { bg: T.blueDim, stroke: T.blue }, green: { bg: T.greenDim, stroke: T.green }, gold: { bg: T.goldDim, stroke: T.gold } };
              const c = colorMap[ch.color];
              return (
                <motion.div key={i} variants={fadeUp} transition={{ duration: 0.4 }} whileHover={{ y: -4, boxShadow: `0 16px 48px ${c.stroke}15` }}
                  style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 20, padding: "28px 24px", cursor: "pointer" }}>
                  <div style={{ background: c.bg, border: `1px solid ${c.stroke}30`, borderRadius: 14, width: 52, height: 52, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                    <ch.icon size={22} color={c.stroke} />
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: T.text, marginBottom: 6 }}>{ch.label}</div>
                  <div style={{ fontSize: 14, color: c.stroke, fontWeight: 500, marginBottom: 8 }}>{ch.desc}</div>
                  <div style={{ fontSize: 12, color: T.muted }}>{ch.status}</div>
                  {ch.available && (
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 16 }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: T.green, position: "relative" }}>
                        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: T.green, animation: "pulse-ring 2s ease-out infinite" }} />
                      </div>
                      <span style={{ fontSize: 12, color: T.green, fontWeight: 500 }}>Available Now</span>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        <GoldDivider T={T} />

        {/* ── 7. SYSTEM STATUS ───────────────────────────────────────── */}
        <motion.section initial="initial" whileInView="animate" viewport={{ once: true, amount: 0.1 }} variants={stagger}
          style={{ marginBottom: 80 }}>
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <SectionLabel T={T}>Infrastructure</SectionLabel>
            <h2 style={{ fontSize: 36, fontWeight: 700, margin: "0 0 8px", fontFamily: "'Playfair Display', serif" }}>System Status</h2>
            <p style={{ fontSize: 15, color: T.muted, margin: "0 0 40px" }}>Live monitoring of all Wheelzy platform services</p>
          </motion.div>

          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 24, overflow: "hidden" }}>
            <div style={{ padding: "20px 28px", borderBottom: `1px solid ${T.borderDim}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: T.green, position: "relative" }}>
                  <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: T.green, animation: "pulse-ring 1.8s ease-out infinite" }} />
                </div>
                <span style={{ fontSize: 14, fontWeight: 600, color: T.green }}>All Systems Operational</span>
              </div>
              <span style={{ fontSize: 12, color: T.muted }}>Last updated: just now</span>
            </div>
            {systemServices.map((svc, i) => (
              <motion.div key={i} variants={fadeUp} transition={{ duration: 0.3 }}
                style={{ display: "flex", alignItems: "center", padding: "18px 28px", borderBottom: i < systemServices.length - 1 ? `1px solid ${T.borderDim}` : "none" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: T.green, marginRight: 16, flexShrink: 0, position: "relative" }}>
                  <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: T.green, animation: `pulse-ring ${1.5 + i * 0.2}s ease-out infinite` }} />
                </div>
                <span style={{ flex: 1, fontSize: 14, color: T.text, fontWeight: 500 }}>{svc.label}</span>
                <span style={{ fontSize: 12, color: T.muted, marginRight: 24 }}>Uptime: {svc.uptime}</span>
                <div style={{ background: T.greenDim, border: `1px solid ${T.green}30`, borderRadius: 20, padding: "4px 12px", fontSize: 12, color: T.green, fontWeight: 500 }}>
                  {svc.status}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        <GoldDivider T={T} />

        {/* ── 8. COMMUNITY & RESOURCES ───────────────────────────────── */}
        <motion.section initial="initial" whileInView="animate" viewport={{ once: true, amount: 0.1 }} variants={stagger}
          style={{ paddingBottom: 80 }}>
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <SectionLabel T={T}>Self-Service</SectionLabel>
            <h2 style={{ fontSize: 36, fontWeight: 700, margin: "0 0 8px", fontFamily: "'Playfair Display', serif" }}>Community & Resources</h2>
            <p style={{ fontSize: 15, color: T.muted, margin: "0 0 40px" }}>Empower yourself with our comprehensive knowledge ecosystem</p>
          </motion.div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 16 }}>
            {resources.map((res, i) => (
              <motion.div key={i} variants={fadeUp} transition={{ duration: 0.4 }} whileHover={{ y: -4, boxShadow: `0 12px 40px ${T.gold}10` }}
                style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 20, padding: "24px", cursor: "pointer", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", bottom: 0, right: 0, width: 80, height: 80, background: T.goldDim, borderRadius: "80px 0 20px 0", opacity: 0.5 }} />
                <div style={{ background: T.goldDim, border: `1px solid ${T.border}`, borderRadius: 12, width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                  <res.icon size={20} color={T.gold} />
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: T.text, marginBottom: 6 }}>{res.label}</div>
                <div style={{ fontSize: 12, color: T.muted, lineHeight: 1.5, marginBottom: 14 }}>{res.desc}</div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ background: T.surface2, border: `1px solid ${T.borderDim}`, borderRadius: 20, padding: "3px 10px", fontSize: 11, color: T.muted }}>{res.badge}</div>
                  <ExternalLink size={13} color={T.muted} />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Footer CTA */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            style={{ marginTop: 48, background: T.surface, border: `1px solid ${T.border}`, borderRadius: 24, padding: "40px", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 0%, ${T.goldDim} 0%, transparent 70%)`, pointerEvents: "none" }} />
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent 5%, ${T.gold}, transparent 95%)` }} />
            <div style={{ position: "relative" }}>
              <div style={{ width: 60, height: 60, background: T.goldDim, border: `1px solid ${T.border}`, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                <LifeBuoy size={28} color={T.gold} />
              </div>
              <h3 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 10px", fontFamily: "'Playfair Display', serif" }}>Still Need Assistance?</h3>
              <p style={{ fontSize: 15, color: T.muted, margin: "0 0 28px" }}>Our premium support team is always ready to provide personalized help.</p>
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "14px 36px", background: `linear-gradient(135deg, ${T.gold}, ${T.goldLight})`, border: "none", borderRadius: 50, color: "#0d0d10", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
                <MessageCircle size={16} /> Start Live Chat
              </motion.button>
            </div>
          </motion.div>
        </motion.section>

      </div>
    </div>
  );
}