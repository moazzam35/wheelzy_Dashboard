"use client";
import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell, Car, MessageSquare, DollarSign, Route,
  CalendarDays, Users, Sparkles, Shield, Settings,
  Search, CheckCheck, Trash2, Eye, X, Filter,
  AlertTriangle, CheckCircle2, Info, Zap, Clock,
  ChevronDown, Inbox, Activity, TrendingUp,
} from "lucide-react";
import { useTheme } from "../../lib/ThemeContext";

// ─── Mock Data ────────────────────────────────────────────────────────────────
const now = Date.now();
const m = (mins) => now - mins * 60 * 1000;
const h = (hrs) => now - hrs * 3600 * 1000;
const d = (days) => now - days * 86400 * 1000;

const MOCK_NOTIFICATIONS = [
  // Today
  { id: 1,  category: "inquiry",  priority: "high",     unread: true,  timestamp: m(2),   title: "New Inquiry — Lamborghini Urus",         message: "Ahmed Al-Rashidi is interested in the 2023 Lamborghini Urus Pearl White. He's requested a test drive and financing details." },
  { id: 2,  category: "security", priority: "critical",  unread: true,  timestamp: m(8),   title: "Suspicious Login Attempt Detected",       message: "An unrecognized device from Lahore attempted to access your account. Your session was protected. Review and confirm." },
  { id: 3,  category: "listing",  priority: "normal",   unread: true,  timestamp: m(18),  title: "Porsche 911 GT3 Listing Approved",         message: "Your listing for the 2022 Porsche 911 GT3 has passed moderation review and is now live on all connected marketplaces." },
  { id: 4,  category: "ai",       priority: "normal",   unread: true,  timestamp: m(35),  title: "AI Insight: Pricing Opportunity",          message: "Based on 4,200 recent market comparisons, your BMW M5 Competition is listed 8% below optimal. Adjusting could yield +$3,400." },
  { id: 5,  category: "route",    priority: "normal",   unread: false, timestamp: h(2),   title: "Route Alpha Updated — 3 Stops Added",     message: "Your Monday delivery route has been optimised. Estimated saving: 42 minutes. 3 new pickup stops added near DHA Phase 6." },
  { id: 6,  category: "worker",   priority: "normal",   unread: false, timestamp: h(3),   title: "Tariq Mahmood Clocked In",                message: "Senior technician Tariq Mahmood has clocked in and is assigned to Bay 4 for the Range Rover Sport service." },
  { id: 7,  category: "schedule", priority: "high",     unread: true,  timestamp: h(4),   title: "3 Valuations Scheduled for Tomorrow",     message: "Reminders: Ferrari Roma (10am), Mercedes G63 (1pm), Aston Martin DBX (3:30pm). Valuation documents ready in Drive." },
  { id: 8,  category: "system",   priority: "normal",   unread: false, timestamp: h(5),   title: "System Maintenance Complete",             message: "Scheduled maintenance window finished successfully. All services are operational. New response caching improves load by 31%." },
  // Yesterday
  { id: 9,  category: "listing",  priority: "high",     unread: false, timestamp: d(1),   title: "Lamborghini Urus Hit 4,000 Views",        message: "Your Lamborghini Urus listing reached 4K views milestone — highest performing listing this quarter. Consider boosting exposure." },
  { id: 10, category: "inquiry",  priority: "normal",   unread: false, timestamp: d(1),   title: "Inquiry Closed — BMW M5",                 message: "The inquiry from Bilal Chaudhry for the BMW M5 has been marked closed. No further follow-up required." },
  { id: 11, category: "ai",       priority: "normal",   unread: false, timestamp: d(1),   title: "Weekly AI Summary Ready",                 message: "Your AI assistant has generated the weekly performance report. Market trends, listing scores, and lead quality analysis included." },
  { id: 12, category: "worker",   priority: "high",     unread: false, timestamp: d(1),   title: "Worker Overtime Alert — Kamran Ali",      message: "Kamran Ali has logged 11.5 hours today, exceeding the standard 8-hour shift. Approval required for overtime compensation." },
  { id: 13, category: "security", priority: "normal",   unread: false, timestamp: d(1),   title: "Password Changed Successfully",           message: "Your account password was changed from a verified device. If this wasn't you, contact support immediately." },
  // Earlier
  { id: 14, category: "system",   priority: "normal",   unread: false, timestamp: d(3),   title: "New Feature: Smart Route Planner",        message: "The AI-powered Smart Route Planner is now available in beta. Optimise multi-city delivery runs automatically with one click." },
  { id: 15, category: "listing",  priority: "normal",   unread: false, timestamp: d(4),   title: "Ferrari Roma Listed Successfully",         message: "Your 2022 Ferrari Roma has been published to 6 automotive platforms including PakWheels, OLX, and AutoDeals." },
  { id: 16, category: "inquiry",  priority: "high",     unread: false, timestamp: d(5),   title: "Hot Lead: Rolls-Royce Ghost",             message: "VIP client Usman Sheikh has submitted an inquiry for the Rolls-Royce Ghost. Priority flag set. Estimated deal value: $380K." },
  { id: 17, category: "route",    priority: "normal",   unread: false, timestamp: d(6),   title: "Route Beta Completed",                    message: "All 7 deliveries on Route Beta completed successfully. Zero incidents. Driver performance score: 98/100." },
  { id: 18, category: "schedule", priority: "normal",   unread: false, timestamp: d(7),   title: "Monthly Schedule Published",              message: "The team schedule for next month has been published. 42 slots filled, 6 open. Review and assign remaining slots." },
];

const CATEGORIES = [
  { key: "all",      label: "All",        icon: Bell },
  { key: "unread",   label: "Unread",     icon: Bell },
  { key: "inquiry",  label: "Inquiries",  icon: MessageSquare },
  { key: "listing",  label: "Listings",   icon: Car },
  { key: "route",    label: "Routes",     icon: Route },
  { key: "schedule", label: "Schedule",   icon: CalendarDays },
  { key: "worker",   label: "Workers",    icon: Users },
  { key: "security", label: "Security",   icon: Shield },
  { key: "ai",       label: "AI",         icon: Sparkles },
  { key: "system",   label: "System",     icon: Settings },
];

const CATEGORY_META = {
  inquiry:  { icon: MessageSquare, label: "Inquiry",  colorKey: "blue" },
  listing:  { icon: Car,           label: "Listing",  colorKey: "gold" },
  route:    { icon: Route,         label: "Route",    colorKey: "green" },
  schedule: { icon: CalendarDays,  label: "Schedule", colorKey: "purple" },
  worker:   { icon: Users,         label: "Worker",   colorKey: "gold" },
  security: { icon: Shield,        label: "Security", colorKey: "red" },
  ai:       { icon: Sparkles,      label: "AI",       colorKey: "purple" },
  system:   { icon: Settings,      label: "System",   colorKey: "muted" },
};

function relativeTime(ts) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  const hrs = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  if (hrs < 24) return `${hrs}h ago`;
  if (days === 1) return "Yesterday";
  return `${days}d ago`;
}

function groupByDate(notifications) {
  const today = [], yesterday = [], earlier = [];
  const now = Date.now();
  notifications.forEach((n) => {
    const diff = now - n.timestamp;
    if (diff < 86400000) today.push(n);
    else if (diff < 172800000) yesterday.push(n);
    else earlier.push(n);
  });
  return [
    { label: "Today", items: today },
    { label: "Yesterday", items: yesterday },
    { label: "Earlier", items: earlier },
  ].filter((g) => g.items.length > 0);
}

// ─── Color helpers ────────────────────────────────────────────────────────────
function getCatColor(colorKey, T) {
  return ({
    gold:   T.gold,
    blue:   T.blue,
    green:  T.green,
    red:    T.danger,
    purple: "#a78bfa",
    muted:  T.muted,
  })[colorKey] || T.muted;
}
function getCatDim(colorKey, T) {
  return ({
    gold:   T.goldDim,
    blue:   T.blueDim,
    green:  T.greenDim,
    red:    T.dangerDim,
    purple: "#a78bfa22",
    muted:  T.iconBg,
  })[colorKey] || T.iconBg;
}
function getPriorityColor(priority, T) {
  return ({ critical: T.danger, high: T.gold, normal: T.muted })[priority] || T.muted;
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, color, dim, delay, T }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      style={{
        flex: "1 1 140px",
        minWidth: 130,
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderRadius: 16,
        padding: "18px 20px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${dim} 0%, transparent 60%)`, pointerEvents: "none" }} />
      <div style={{ width: 36, height: 36, borderRadius: 10, background: dim, border: `1px solid ${color}33`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
        <Icon size={16} color={color} />
      </div>
      <div style={{ fontSize: 26, fontWeight: 800, color: T.text, lineHeight: 1, letterSpacing: "-0.02em" }}>{value}</div>
      <div style={{ fontSize: 11, color: T.muted, marginTop: 4, fontWeight: 500 }}>{label}</div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${color}66, transparent)` }} />
    </motion.div>
  );
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────
function SkeletonCard({ T }) {
  return (
    <div style={{ padding: "18px 20px", borderRadius: 14, background: T.surface, border: `1px solid ${T.border}`, display: "flex", gap: 14, marginBottom: 8 }}>
      <div style={{ width: 40, height: 40, borderRadius: 11, background: T.iconBg, flexShrink: 0, animation: "pulse 1.6s ease-in-out infinite" }} />
      <div style={{ flex: 1 }}>
        <div style={{ height: 13, borderRadius: 6, background: T.iconBg, width: "55%", marginBottom: 8, animation: "pulse 1.6s ease-in-out infinite" }} />
        <div style={{ height: 11, borderRadius: 6, background: T.iconBg, width: "90%", marginBottom: 5, animation: "pulse 1.6s ease-in-out infinite" }} />
        <div style={{ height: 11, borderRadius: 6, background: T.iconBg, width: "70%", animation: "pulse 1.6s ease-in-out infinite" }} />
      </div>
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────
function EmptyState({ T }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      style={{ textAlign: "center", padding: "64px 24px", color: T.muted }}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        style={{ width: 72, height: 72, borderRadius: 20, background: T.iconBg, border: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}
      >
        <Inbox size={28} color={T.muted} />
      </motion.div>
      <div style={{ fontSize: 17, fontWeight: 700, color: T.text, marginBottom: 8 }}>All Caught Up</div>
      <div style={{ fontSize: 13, color: T.muted, maxWidth: 260, margin: "0 auto", lineHeight: 1.6 }}>No notifications match your current filter. Try switching categories or clear your search.</div>
    </motion.div>
  );
}

// ─── Notification Card ────────────────────────────────────────────────────────
const NotifCard = ({ notif, onMarkRead, onDelete, T, index }) => {
  const [hovered, setHovered] = useState(false);
  const [removing, setRemoving] = useState(false);
  const meta = CATEGORY_META[notif.category] || CATEGORY_META.system;
  const Icon = meta.icon;
  const color = getCatColor(meta.colorKey, T);
  const dim = getCatDim(meta.colorKey, T);
  const priorityColor = getPriorityColor(notif.priority, T);

  const handleDelete = () => {
    setRemoving(true);
    setTimeout(() => onDelete(notif.id), 320);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20, scale: 0.98 }}
      animate={removing ? { opacity: 0, x: 60, scale: 0.95 } : { opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: removing ? 0.28 : 0.36, delay: removing ? 0 : index * 0.045, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: notif.unread
          ? `linear-gradient(135deg, ${T.goldDim}60, ${T.surface})`
          : T.surface,
        border: `1px solid ${notif.unread ? T.border : T.borderDim}`,
        borderRadius: 14,
        padding: "16px 18px",
        marginBottom: 8,
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
        transition: "background 0.2s, border-color 0.2s, box-shadow 0.2s",
        boxShadow: hovered ? `0 4px 24px rgba(0,0,0,0.10)` : "none",
      }}
    >
      {/* Unread left bar */}
      {notif.unread && (
        <div style={{ position: "absolute", left: 0, top: 12, bottom: 12, width: 3, borderRadius: "0 3px 3px 0", background: `linear-gradient(180deg, ${color}, ${color}66)` }} />
      )}

      <div style={{ display: "flex", gap: 13, alignItems: "flex-start" }}>
        {/* Icon */}
        <div style={{ position: "relative", flexShrink: 0 }}>
          <div style={{ width: 40, height: 40, borderRadius: 11, background: dim, border: `1px solid ${color}33`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon size={16} color={color} />
          </div>
          {notif.unread && (
            <motion.div
              animate={{ scale: [1, 1.35, 1], opacity: [1, 0.6, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              style={{ position: "absolute", top: -2, right: -2, width: 9, height: 9, borderRadius: "50%", background: T.gold, border: `2px solid ${T.surface}` }}
            />
          )}
        </div>

        {/* Content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
            <div style={{ fontSize: 13, fontWeight: notif.unread ? 700 : 600, color: T.text, lineHeight: 1.3 }}>{notif.title}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
              {/* Priority badge */}
              {notif.priority !== "normal" && (
                <span style={{ fontSize: 9, fontWeight: 700, color: priorityColor, background: priorityColor + "18", border: `1px solid ${priorityColor}33`, borderRadius: 20, padding: "2px 7px", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  {notif.priority === "critical" ? "⚠ Critical" : "● High"}
                </span>
              )}
              <span style={{ fontSize: 10, color: T.muted, whiteSpace: "nowrap" }}>{relativeTime(notif.timestamp)}</span>
            </div>
          </div>

          <div style={{ fontSize: 12, color: T.muted, lineHeight: 1.55, marginTop: 5 }}>{notif.message}</div>

          {/* Category pill + actions */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 10, flexWrap: "wrap", gap: 6 }}>
            <span style={{ fontSize: 9, fontWeight: 700, color: color, background: dim, border: `1px solid ${color}33`, borderRadius: 20, padding: "2px 8px", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              {meta.label}
            </span>

            <AnimatePresence>
              {hovered && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.15 }}
                  style={{ display: "flex", gap: 6 }}
                >
                  {notif.unread && (
                    <ActionBtn icon={CheckCircle2} label="Read" color={T.green} T={T} onClick={() => onMarkRead(notif.id)} />
                  )}
                  <ActionBtn icon={Eye} label="View" color={T.blue} T={T} onClick={() => {}} />
                  <ActionBtn icon={Trash2} label="Delete" color={T.danger} T={T} onClick={handleDelete} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

function ActionBtn({ icon: Icon, label, color, T, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      style={{
        display: "flex", alignItems: "center", gap: 4, padding: "4px 10px",
        borderRadius: 7, border: `1px solid ${hov ? color + "55" : T.borderDim}`,
        background: hov ? color + "18" : "transparent",
        cursor: "pointer", color: hov ? color : T.muted,
        fontSize: 11, fontWeight: 600, fontFamily: "inherit",
        transition: "all 0.15s",
      }}
    >
      <Icon size={11} />
      {label}
    </motion.button>
  );
}

// ─── Filter Dropdown ──────────────────────────────────────────────────────────
function FilterDropdown({ active, onChange, T }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const fn = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  const current = CATEGORIES.find((c) => c.key === active) || CATEGORIES[0];
  const CurIcon = current.icon;

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        style={{
          display: "flex", alignItems: "center", gap: 7,
          padding: "0 14px", height: 40, borderRadius: 10,
          border: `1px solid ${open ? T.border : T.iconBorder}`,
          background: open ? T.goldDim : T.surface,
          cursor: "pointer", color: T.text, fontFamily: "inherit",
          fontSize: 13, fontWeight: 600, transition: "all 0.18s", flexShrink: 0,
        }}
      >
        <Filter size={13} color={T.muted} />
        <span>{current.label}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.18 }}>
          <ChevronDown size={13} color={T.muted} />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "absolute", top: "calc(100% + 8px)", left: 0,
              width: 180, background: T.dropBg, border: `1px solid ${T.border}`,
              borderRadius: 13, boxShadow: "0 16px 48px rgba(0,0,0,0.2)",
              overflow: "hidden", zIndex: 50,
            }}
          >
            <div style={{ padding: 5 }}>
              {CATEGORIES.map((cat) => {
                const CatIcon = cat.icon;
                const isSelected = cat.key === active;
                return (
                  <motion.button
                    key={cat.key}
                    whileHover={{ background: T.iconBg, x: 2 }}
                    onClick={() => { onChange(cat.key); setOpen(false); }}
                    style={{
                      display: "flex", alignItems: "center", gap: 9,
                      width: "100%", padding: "8px 10px", borderRadius: 8,
                      border: "none", background: isSelected ? T.goldDim : "transparent",
                      cursor: "pointer", fontFamily: "inherit",
                      color: isSelected ? T.gold : T.text, fontSize: 13,
                      fontWeight: isSelected ? 600 : 450, transition: "all 0.13s",
                    }}
                  >
                    <CatIcon size={13} color={isSelected ? T.gold : T.muted} />
                    {cat.label}
                    {isSelected && <div style={{ marginLeft: "auto", width: 6, height: 6, borderRadius: "50%", background: T.gold }} />}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Group Header ─────────────────────────────────────────────────────────────
function GroupLabel({ label, count, T }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "24px 0 10px", paddingLeft: 2 }}>
      <span style={{ fontSize: 11, fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: "0.12em" }}>{label}</span>
      <span style={{ fontSize: 10, color: T.gold, background: T.goldDim, border: `1px solid ${T.border}`, borderRadius: 20, padding: "1px 7px", fontWeight: 700 }}>{count}</span>
      <div style={{ flex: 1, height: 1, background: T.borderDim }} />
    </div>
  );
}

// ─── Live Activity Indicator ──────────────────────────────────────────────────
function LiveIndicator({ T }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <motion.div
        animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        style={{ width: 7, height: 7, borderRadius: "50%", background: T.green }}
      />
      <span style={{ fontSize: 11, color: T.green, fontWeight: 600 }}>Live</span>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function NotificationsPage() {
  const { T, isDark } = useTheme();
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  const stats = useMemo(() => ({
    total:    notifications.length,
    unread:   notifications.filter((n) => n.unread).length,
    high:     notifications.filter((n) => n.priority === "high" || n.priority === "critical").length,
    today:    notifications.filter((n) => Date.now() - n.timestamp < 86400000).length,
  }), [notifications]);

  const filtered = useMemo(() => {
    let list = notifications;
    if (activeFilter === "unread") list = list.filter((n) => n.unread);
    else if (activeFilter !== "all") list = list.filter((n) => n.category === activeFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((n) => n.title.toLowerCase().includes(q) || n.message.toLowerCase().includes(q));
    }
    return list;
  }, [notifications, activeFilter, search]);

  const grouped = useMemo(() => groupByDate(filtered), [filtered]);

  const handleMarkRead = useCallback((id) => {
    setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, unread: false } : n));
  }, []);

  const handleDelete = useCallback((id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const handleMarkAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  }, []);

  const handleClearAll = useCallback(() => {
    setNotifications([]);
  }, []);

  return (
    <div style={{ maxWidth: 860, margin: "0 auto", paddingBottom: 48 }}>

      {/* ── Header ── */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        style={{ marginBottom: 28 }}
      >
        {/* Title row */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 5 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: T.goldDim, border: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Bell size={16} color={T.gold} />
              </div>
              <h1 style={{ fontSize: 24, fontWeight: 800, color: T.text, margin: 0, letterSpacing: "-0.03em" }}>
                Notifications
              </h1>
              {stats.unread > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  style={{ fontSize: 11, fontWeight: 800, color: "#0d0d10", background: T.gold, borderRadius: 20, padding: "2px 9px" }}
                >
                  {stats.unread} new
                </motion.span>
              )}
            </div>
            <p style={{ fontSize: 13, color: T.muted, margin: 0, lineHeight: 1.5 }}>
              Real-time dealership activity across all channels
            </p>
          </div>
          <LiveIndicator T={T} />
        </div>

        {/* Stat cards */}
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <StatCard icon={Bell}       label="Total"       value={stats.total}  color={T.muted}   dim={T.iconBg}   delay={0}    T={T} />
          <StatCard icon={Activity}   label="Unread"      value={stats.unread} color={T.gold}    dim={T.goldDim}  delay={0.05} T={T} />
          <StatCard icon={AlertTriangle} label="High Priority" value={stats.high} color={T.danger} dim={T.dangerDim} delay={0.1} T={T} />
          <StatCard icon={Clock}      label="Today"       value={stats.today}  color={T.blue}    dim={T.blueDim}  delay={0.15} T={T} />
        </div>
      </motion.div>

      {/* ── Controls ── */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
        style={{
          display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center",
          marginBottom: 20, padding: "14px 16px",
          background: T.surface, border: `1px solid ${T.border}`,
          borderRadius: 14,
        }}
      >
        {/* Search */}
        <div style={{ position: "relative", flex: "1 1 200px", minWidth: 160 }}>
          <Search size={13} color={T.muted} style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notifications…"
            style={{
              width: "100%", height: 40, paddingLeft: 32, paddingRight: search ? 32 : 12,
              borderRadius: 10, border: `1px solid ${T.iconBorder}`,
              background: T.bg, color: T.text,
              fontSize: 13, fontFamily: "inherit", outline: "none",
              transition: "border-color 0.18s",
            }}
            onFocus={(e) => (e.target.style.borderColor = T.gold)}
            onBlur={(e) => (e.target.style.borderColor = T.iconBorder)}
          />
          {search && (
            <button onClick={() => setSearch("")} style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: T.muted, display: "flex", padding: 2 }}>
              <X size={12} />
            </button>
          )}
        </div>

        <FilterDropdown active={activeFilter} onChange={setActiveFilter} T={T} />

        <div style={{ display: "flex", gap: 8, marginLeft: "auto", flexWrap: "wrap" }}>
          <motion.button
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            onClick={handleMarkAllRead}
            style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "0 14px", height: 40, borderRadius: 10,
              border: `1px solid ${T.border}`, background: T.goldDim,
              cursor: "pointer", color: T.gold, fontFamily: "inherit",
              fontSize: 12, fontWeight: 700, transition: "all 0.18s",
            }}
          >
            <CheckCheck size={13} />
            <span>Mark All Read</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            onClick={handleClearAll}
            style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "0 14px", height: 40, borderRadius: 10,
              border: `1px solid ${T.dangerDim || T.border}`, background: "transparent",
              cursor: "pointer", color: T.danger, fontFamily: "inherit",
              fontSize: 12, fontWeight: 700, transition: "all 0.18s",
            }}
          >
            <Trash2 size={13} />
            <span>Clear All</span>
          </motion.button>
        </div>
      </motion.div>

      {/* ── Feed ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25, duration: 0.35 }}
      >
        {loading ? (
          <div>
            {[...Array(5)].map((_, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.07 }}>
                <SkeletonCard T={T} />
              </motion.div>
            ))}
          </div>
        ) : grouped.length === 0 ? (
          <EmptyState T={T} />
        ) : (
          grouped.map((group) => (
            <div key={group.label}>
              <GroupLabel label={group.label} count={group.items.length} T={T} />
              <AnimatePresence mode="popLayout">
                {group.items.map((notif, i) => (
                  <NotifCard
                    key={notif.id}
                    notif={notif}
                    index={i}
                    onMarkRead={handleMarkRead}
                    onDelete={handleDelete}
                    T={T}
                  />
                ))}
              </AnimatePresence>
            </div>
          ))
        )}
      </motion.div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        input::placeholder { color: ${T.muted}; opacity: 0.7; }
        * { box-sizing: border-box; }
      `}</style>
    </div>
  );
}