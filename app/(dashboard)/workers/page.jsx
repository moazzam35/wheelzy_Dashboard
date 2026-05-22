"use client";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../lib/ThemeContext";
import { Reveal, StaggerList, StaggerItem, AnimatedProgressBar } from "../../components/motion";
import { modalVariant, scaleIn, drawerRight, fadeUp as fadeUpVariant, staggerList } from "../../lib/animations/variants";
import { spring } from "../../lib/animations/transitions";
import {
  Users, Plus, Upload, Search, ChevronDown, X, Check,
  Star, MapPin, Phone, Mail, Briefcase, Clock, Car,
  FileText, TrendingUp, Filter, MoreHorizontal, Edit2,
  Trash2, Shield, Zap, ArrowRight, CheckCircle, AlertCircle,
  Calendar, Activity, User, ChevronRight,
} from "lucide-react";

// ─── CONFIG (computed from theme at render time) ───────────────────────────────
const ROLES = ["All Roles", "Sales Agent", "Driver", "Inspector", "Manager", "Logistics"];
const STATUSES = ["All", "Active", "On Leave", "Inactive"];
const SORTS = ["Name", "Performance", "Workload", "Role"];

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const getWorkers = (T) => [
  {
    id: 1, name: "Alex Chen",        role: "Manager",     status: "Active",
    email: "alex.chen@wheelzy.com",  phone: "+1 (212) 555-0182",
    location: "New York, NY",        tasks: 8,  completed: 142,
    rating: 4.9, perf: 96, shift: "9:00 AM – 6:00 PM",
    initials: "AC", color: T.green,
    activity: [
      { icon: CheckCircle, color: T.green,  text: "Closed Q2 sales review",       time: "10 min ago" },
      { icon: Car,         color: T.blue,   text: "Assigned delivery to Tom R.",   time: "1 hr ago"   },
      { icon: FileText,    color: T.muted,  text: "Updated staff performance log", time: "3 hr ago"   },
    ],
    tasks_list: [
      { title: "Q3 Target Review",      type: "Meeting",  status: "In Progress", due: "Today, 4 PM"   },
      { title: "New Staff Onboarding",  type: "Admin",    status: "Pending",     due: "Tomorrow"       },
      { title: "VIP Client Debrief",    type: "Call",     status: "Completed",   due: "Yesterday"      },
    ],
    notes: "Senior team lead. Handles escalations and VIP account management.",
  },
  {
    id: 2, name: "Maria Santos",     role: "Sales Agent", status: "Active",
    email: "maria.s@wheelzy.com",   phone: "+1 (310) 555-0241",
    location: "Los Angeles, CA",     tasks: 5,  completed: 98,
    rating: 4.7, perf: 88, shift: "8:00 AM – 5:00 PM",
    initials: "MS", color: T.blue,
    activity: [
      { icon: Car,         color: T.gold,   text: "Completed test drive – Ferrari Roma",      time: "25 min ago" },
      { icon: CheckCircle, color: T.green,  text: "Closed sale – Bentley Continental",       time: "2 hr ago"   },
      { icon: Phone,       color: T.blue,   text: "Client inquiry – Porsche 911",            time: "4 hr ago"   },
    ],
    tasks_list: [
      { title: "Test Drive – Aston Martin", type: "Test Drive", status: "In Progress", due: "Today, 2 PM" },
      { title: "Follow-up – Hassan Al-F.",  type: "Call",       status: "Pending",     due: "Today, 5 PM" },
      { title: "Listing review – M5",      type: "Admin",      status: "Completed",   due: "Yesterday"   },
    ],
    notes: "Top-performing sales agent. Specializes in European luxury brands.",
  },
  {
    id: 3, name: "Tom Rivera",       role: "Driver",      status: "Active",
    email: "tom.r@wheelzy.com",     phone: "+1 (305) 555-0398",
    location: "Miami, FL",           tasks: 6,  completed: 211,
    rating: 4.8, perf: 91, shift: "7:00 AM – 4:00 PM",
    initials: "TR", color: T.gold,
    activity: [
      { icon: Car,         color: T.blue,   text: "Delivered – Lamborghini Urus to client",  time: "1 hr ago"  },
      { icon: CheckCircle, color: T.green,  text: "Pickup complete – Rolls-Royce Ghost",     time: "3 hr ago"  },
      { icon: MapPin,      color: T.muted,  text: "En route – Mercedes AMG service bay",     time: "5 hr ago"  },
    ],
    tasks_list: [
      { title: "Pickup – Ferrari SF90",     type: "Delivery",  status: "In Progress", due: "Today, 1 PM" },
      { title: "Delivery – Audi RS7",       type: "Delivery",  status: "Pending",     due: "Today, 3 PM" },
      { title: "Port pickup – RR Ghost",    type: "Pickup",    status: "Completed",   due: "Yesterday"   },
    ],
    notes: "Certified transport specialist. Handles luxury and oversized vehicles.",
  },
  {
    id: 4, name: "Nina Reyes",       role: "Inspector",   status: "Active",
    email: "nina.r@wheelzy.com",    phone: "+1 (773) 555-0174",
    location: "Chicago, IL",         tasks: 4,  completed: 176,
    rating: 4.6, perf: 84, shift: "8:30 AM – 5:30 PM",
    initials: "NR", color: T.violet,
    activity: [
      { icon: Shield,      color: T.violet, text: "Inspection complete – Porsche Taycan",    time: "30 min ago" },
      { icon: FileText,    color: T.muted,  text: "Submitted condition report – BMW M5",     time: "2 hr ago"   },
      { icon: AlertCircle, color: T.yellow, text: "Flagged issue – Audi RS7 brake wear",     time: "4 hr ago"   },
    ],
    tasks_list: [
      { title: "Pre-sale Inspection – GLE", type: "Inspection", status: "In Progress", due: "Today, 11 AM" },
      { title: "Condition Report – Taycan", type: "Report",     status: "Completed",   due: "Yesterday"    },
      { title: "Fleet Audit – 6 vehicles",  type: "Audit",      status: "Pending",     due: "Friday"       },
    ],
    notes: "ASE-certified. Strict QA standards. Reports submitted same-day.",
  },
  {
    id: 5, name: "Peter Novak",      role: "Logistics",   status: "On Leave",
    email: "peter.n@wheelzy.com",   phone: "+1 (617) 555-0329",
    location: "Boston, MA",          tasks: 0,  completed: 134,
    rating: 4.4, perf: 79, shift: "9:00 AM – 6:00 PM",
    initials: "PN", color: T.yellow,
    activity: [
      { icon: Calendar,    color: T.yellow, text: "Leave started – returns May 19",           time: "2 days ago" },
      { icon: CheckCircle, color: T.green,  text: "Handover complete – logistics queue",      time: "3 days ago" },
    ],
    tasks_list: [],
    notes: "Currently on approved medical leave. Returns May 19.",
  },
  {
    id: 6, name: "Elaine Dupont",    role: "Sales Agent", status: "Active",
    email: "elaine.d@wheelzy.com",  phone: "+1 (415) 555-0511",
    location: "San Francisco, CA",   tasks: 7,  completed: 87,
    rating: 4.5, perf: 82, shift: "10:00 AM – 7:00 PM",
    initials: "ED", color: T.blue,
    activity: [
      { icon: Car,         color: T.blue,   text: "Test drive booked – Ferrari Roma",        time: "1 hr ago"  },
      { icon: Phone,       color: T.green,  text: "Client call – Hassan Al-Farsi",           time: "3 hr ago"  },
      { icon: FileText,    color: T.muted,  text: "Listed 3 new vehicles",                   time: "5 hr ago"  },
    ],
    tasks_list: [
      { title: "Client Meeting – Claudia M.", type: "Meeting",   status: "In Progress", due: "Today, 3 PM" },
      { title: "Follow-up – Ferrari Roma",   type: "Call",      status: "Pending",     due: "Today, 5 PM" },
      { title: "Listing update – M5 & RS7",  type: "Admin",     status: "Completed",   due: "Yesterday"   },
    ],
    notes: "Strong closer. Focuses on West Coast VIP and tech executive clientele.",
  },
  {
    id: 7, name: "Hassan Al-Farsi",  role: "Logistics",   status: "Active",
    email: "hassan.a@wheelzy.com",  phone: "+1 (212) 555-0743",
    location: "New York, NY",        tasks: 9,  completed: 158,
    rating: 4.7, perf: 89, shift: "6:00 AM – 3:00 PM",
    initials: "HA", color: "#f97316",
    activity: [
      { icon: Zap,         color: "#f97316", text: "Coordinated port clearance – 4 vehicles", time: "45 min ago" },
      { icon: CheckCircle, color: T.green,   text: "Import docs processed – Urus S",          time: "2 hr ago"   },
      { icon: MapPin,      color: T.muted,   text: "Customs cleared – Phantom",               time: "4 hr ago"   },
    ],
    tasks_list: [
      { title: "Port Pickup – 3 vehicles",    type: "Pickup",   status: "In Progress", due: "Today, 9 AM" },
      { title: "Import clearance – Phantom",  type: "Logistics",status: "Completed",   due: "Yesterday"   },
      { title: "Warehouse audit",             type: "Audit",    status: "Pending",     due: "Thursday"    },
    ],
    notes: "Logistics coordinator for international vehicle imports and port operations.",
  },
  {
    id: 8, name: "Rachel Kim",       role: "Inspector",   status: "Inactive",
    email: "rachel.k@wheelzy.com",  phone: "+1 (310) 555-0862",
    location: "Los Angeles, CA",     tasks: 0,  completed: 63,
    rating: 3.9, perf: 61, shift: "—",
    initials: "RK", color: T.danger,
    activity: [
      { icon: AlertCircle, color: T.danger, text: "Account suspended – compliance review",  time: "5 days ago" },
    ],
    tasks_list: [],
    notes: "Account currently inactive. Under compliance review.",
  },
];

const TASK_POOL = [
  { title: "Vehicle Pickup – Ferrari SF90",  type: "Pickup",    due: "Today, 2 PM"   },
  { title: "Delivery – Rolls-Royce Ghost",   type: "Delivery",  due: "Today, 4 PM"   },
  { title: "Test Drive Support – AMG GT",    type: "Test Drive",due: "Tomorrow, 10 AM"},
  { title: "Inspection – Porsche 911",       type: "Inspection",due: "Tomorrow, 1 PM" },
];

// ─── UTILS ────────────────────────────────────────────────────────────────────
// Kept for backward compat with any remaining spread usage during migration.
// New code should use <Reveal delay={x}> or <StaggerList> instead.
const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 12 },
  animate:    { opacity: 1, y: 0  },
  transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1], delay },
});

// ─── ATOMS ────────────────────────────────────────────────────────────────────
const StatusBadge = ({ status }) => {
  const { T } = useTheme();
  const STATUS_CFG = {
    "Active":   { color: T.green,  bg: T.greenDim,  dot: T.green  },
    "On Leave": { color: T.yellow, bg: T.yellowDim, dot: T.yellow },
    "Inactive": { color: T.danger, bg: T.dangerDim, dot: T.danger },
  };
  const cfg = STATUS_CFG[status] || STATUS_CFG["Inactive"];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      fontSize: 10, fontWeight: 600, padding: "3px 9px", borderRadius: 20,
      color: cfg.color, background: cfg.bg,
    }}>
      <span style={{ width: 5, height: 5, borderRadius: "50%", background: cfg.dot }} />
      {status}
    </span>
  );
};

const Stars = ({ rating }) => {
  const { T } = useTheme();
  return (
  <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
    <Star size={11} color={T.gold} fill={T.gold} />
    <span style={{ fontSize: 11, fontWeight: 600, color: T.text }}>{rating.toFixed(1)}</span>
  </div>
  );
};

const IconBtn = ({ icon: Icon, label, onClick, gold, small }) => {
  const { T } = useTheme();
  return (
  <button onClick={onClick} style={{
    display: "flex", alignItems: "center", gap: 6,
    padding: small ? "5px 11px" : "7px 14px",
    borderRadius: 9, cursor: "pointer",
    background: gold ? T.gold : T.iconBg,
    border: `1px solid ${gold ? T.gold : T.iconBorder}`,
    fontSize: 12, fontWeight: 600,
    color: gold ? "#0d0d10" : T.text,
    transition: "opacity 0.15s", fontFamily: "inherit",
  }}
    onMouseEnter={e => e.currentTarget.style.opacity = "0.82"}
    onMouseLeave={e => e.currentTarget.style.opacity = "1"}
  >
    <Icon size={13} />{label && label}
  </button>
  );
};

// ─── STAT CARD ────────────────────────────────────────────────────────────────
function StatCard({ label, value, color, icon: Icon, sub }) {
  const { T } = useTheme();
  return (
    <div style={{
      background: T.surface, border: `1px solid ${T.borderDim}`,
      borderRadius: 12, padding: "16px 18px",
      display: "flex", alignItems: "center", gap: 14,
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: 9, flexShrink: 0,
        background: `color-mix(in srgb, ${color} 13%, transparent)`,
        border: `1px solid ${color}28`,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <Icon size={16} color={color} />
      </div>
      <div>
        <p style={{ fontSize: 20, fontWeight: 700, color: T.text, letterSpacing: "-0.5px" }}>{value}</p>
        <p style={{ fontSize: 11, color: T.muted }}>{label}</p>
        {sub && <p style={{ fontSize: 10, color, marginTop: 2 }}>{sub}</p>}
      </div>
    </div>
  );
}

// ─── WORKER CARD (grid view) ──────────────────────────────────────────────────
function WorkerCard({ worker, selected, onClick }) {
  const { T } = useTheme();
  const ROLE_CFG = {
    "Sales Agent": { color: T.blue,   icon: TrendingUp },
    "Driver":      { color: T.gold,   icon: Car        },
    "Inspector":   { color: T.violet, icon: Shield     },
    "Manager":     { color: T.green,  icon: Briefcase  },
    "Logistics":   { color: "#f97316",icon: Zap        },
  };
  const roleCfg = ROLE_CFG[worker.role] || ROLE_CFG["Manager"];
  const RoleIcon = roleCfg.icon;
  return (
    <motion.div
      whileHover={{ y: -2, transition: { duration: 0.18 } }}
      onClick={() => onClick(worker)}
      style={{
        background: selected ? T.surface2 : T.surface,
        border: `1px solid ${selected ? T.border : T.borderDim}`,
        borderRadius: 13, padding: "18px", cursor: "pointer",
        transition: "all 0.18s", position: "relative",
      }}
      onMouseEnter={e => !selected && (e.currentTarget.style.borderColor = T.borderDim.replace("0.06","0.14"))}
      onMouseLeave={e => !selected && (e.currentTarget.style.borderColor = T.borderDim)}
    >
      {selected && (
        <div style={{
          position: "absolute", top: 0, left: "15%", right: "15%", height: 1,
          background: `linear-gradient(90deg, transparent, ${T.gold}88, transparent)`,
        }} />
      )}

      {/* avatar + status */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12, flexShrink: 0,
          background: `color-mix(in srgb, ${worker.color} 18%, ${T.surface2})`,
          border: `1px solid ${worker.color}30`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 14, fontWeight: 700, color: worker.color,
        }}>
          {worker.initials}
        </div>
        <StatusBadge status={worker.status} />
      </div>

      <p style={{ fontSize: 13, fontWeight: 700, color: T.text, marginBottom: 3 }}>{worker.name}</p>
      <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 12 }}>
        <RoleIcon size={11} color={roleCfg.color} />
        <p style={{ fontSize: 11, color: roleCfg.color, fontWeight: 500 }}>{worker.role}</p>
      </div>

      {/* metrics row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Stars rating={worker.rating} />
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <div style={{ fontSize: 10, color: T.muted }}>{worker.tasks} tasks</div>
        </div>
        {/* perf bar */}
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ width: 40, height: 3, background: T.borderDim, borderRadius: 2, overflow: "hidden" }}>
            <div style={{ width: `${worker.perf}%`, height: "100%", background: worker.perf > 85 ? T.green : worker.perf > 70 ? T.gold : T.danger, borderRadius: 2 }} />
          </div>
          <span style={{ fontSize: 10, color: T.muted }}>{worker.perf}%</span>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 10 }}>
        <MapPin size={10} color={T.muted} />
        <p style={{ fontSize: 10, color: T.muted }}>{worker.location}</p>
      </div>
    </motion.div>
  );
}

// ─── WORKER ROW (table view) ──────────────────────────────────────────────────
function WorkerRow({ worker, selected, onClick, isLast }) {
  const { T } = useTheme();
  const ROLE_CFG = {
    "Sales Agent": { color: T.blue,   icon: TrendingUp },
    "Driver":      { color: T.gold,   icon: Car        },
    "Inspector":   { color: T.violet, icon: Shield     },
    "Manager":     { color: T.green,  icon: Briefcase  },
    "Logistics":   { color: "#f97316",icon: Zap        },
  };
  const roleCfg = ROLE_CFG[worker.role] || ROLE_CFG["Manager"];
  const RoleIcon = roleCfg.icon;
  return (
    <div
      onClick={() => onClick(worker)}
      style={{
        display: "grid", gridTemplateColumns: "44px 1fr 120px 90px 70px 80px 40px",
        gap: 12, alignItems: "center",
        padding: "11px 16px", cursor: "pointer",
        borderBottom: isLast ? "none" : `1px solid ${T.borderDim}`,
        background: selected ? T.surface2 : "transparent",
        transition: "background 0.15s",
      }}
      onMouseEnter={e => !selected && (e.currentTarget.style.background = `${T.surface2}88`)}
      onMouseLeave={e => !selected && (e.currentTarget.style.background = "transparent")}
    >
      {/* avatar */}
      <div style={{
        width: 34, height: 34, borderRadius: 9,
        background: `color-mix(in srgb, ${worker.color} 18%, ${T.surface2})`,
        border: `1px solid ${worker.color}28`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 11, fontWeight: 700, color: worker.color,
      }}>{worker.initials}</div>

      {/* name + role */}
      <div>
        <p style={{ fontSize: 12, fontWeight: 600, color: T.text }}>{worker.name}</p>
        <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
          <RoleIcon size={10} color={roleCfg.color} />
          <p style={{ fontSize: 10, color: roleCfg.color }}>{worker.role}</p>
        </div>
      </div>

      {/* location */}
      <p style={{ fontSize: 11, color: T.muted, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{worker.location}</p>

      {/* status */}
      <StatusBadge status={worker.status} />

      {/* tasks */}
      <p style={{ fontSize: 12, fontWeight: 600, color: T.text, textAlign: "center" }}>{worker.tasks}</p>

      {/* perf */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <div style={{ flex: 1, height: 3, background: T.borderDim, borderRadius: 2, overflow: "hidden" }}>
          <div style={{ width: `${worker.perf}%`, height: "100%", background: worker.perf > 85 ? T.green : worker.perf > 70 ? T.gold : T.danger, borderRadius: 2 }} />
        </div>
        <span style={{ fontSize: 10, color: T.muted, width: 26 }}>{worker.perf}%</span>
      </div>

      <ChevronRight size={14} color={T.muted} />
    </div>
  );
}

// ─── TASK CARD ────────────────────────────────────────────────────────────────
function TaskCard({ task }) {
  const { T } = useTheme();
  const statusColor = task.status === "Completed" ? T.green : task.status === "In Progress" ? T.blue : T.yellow;
  const statusBg    = task.status === "Completed" ? T.greenDim : task.status === "In Progress" ? T.blueDim : T.yellowDim;
  return (
    <div style={{
      display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: "10px 0",
      borderBottom: `1px solid ${T.borderDim}`,
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontSize: 12, fontWeight: 600, color: T.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{task.title}</p>
        <div style={{ display: "flex", gap: 8, marginTop: 3 }}>
          <span style={{ fontSize: 10, color: T.muted }}>{task.type}</span>
          <span style={{ fontSize: 10, color: T.iconDim }}>·</span>
          <span style={{ fontSize: 10, color: T.muted }}>{task.due}</span>
        </div>
      </div>
      <span style={{
        fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 20,
        color: statusColor, background: statusBg, marginLeft: 10, flexShrink: 0,
      }}>{task.status}</span>
    </div>
  );
}

// ─── ACTIVITY ITEM ────────────────────────────────────────────────────────────
function ActivityItem({ item, isLast }) {
  const { T } = useTheme();
  const IconComp = item.icon;
  return (
    <div style={{
      display: "flex", gap: 10, alignItems: "flex-start",
      paddingBottom: isLast ? 0 : 12,
      marginBottom: isLast ? 0 : 12,
      borderBottom: isLast ? "none" : `1px solid ${T.borderDim}`,
    }}>
      <div style={{
        width: 28, height: 28, borderRadius: 7, flexShrink: 0,
        background: `color-mix(in srgb, ${item.color} 12%, transparent)`,
        border: `1px solid ${item.color}25`,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <IconComp size={12} color={item.color} />
      </div>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 11, fontWeight: 500, color: T.text }}>{item.text}</p>
        <p style={{ fontSize: 10, color: T.muted, marginTop: 2 }}>{item.time}</p>
      </div>
    </div>
  );
}

// ─── WORKER MODAL (add/edit) ──────────────────────────────────────────────────
function WorkerModal({ initial, onClose, onSave }) {
  const { T } = useTheme();
  const isEdit = !!initial?.id;
  const [form, setForm] = useState(initial || {
    name: "", role: "Sales Agent", email: "", phone: "",
    location: "", status: "Active", shift: "", notes: "",
  });
  const [errors, setErrors] = useState({});

  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v }));
    if (errors[k]) setErrors(e => ({ ...e, [k]: null }));
  };

  const validate = () => {
    const e = {};
    if (!form.name)     e.name  = "Required";
    if (!form.email || !form.email.includes("@")) e.email = "Valid email required";
    if (!form.phone)    e.phone = "Required";
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSave = () => {
    if (!validate()) return;
    onSave({
      ...form,
      id: initial?.id || Date.now(),
      tasks: initial?.tasks ?? 0,
      completed: initial?.completed ?? 0,
      rating: initial?.rating ?? 4.0,
      perf: initial?.perf ?? 75,
      initials: form.name.split(" ").map(n => n[0]).join("").slice(0,2).toUpperCase(),
      color: T.blue,
      activity: initial?.activity ?? [],
      tasks_list: initial?.tasks_list ?? [],
    });
  };

  const inputStyle = (err) => ({
    padding: "8px 11px", borderRadius: 8, fontSize: 12,
    background: T.surface2, border: `1px solid ${err ? T.danger : T.borderDim}`,
    color: T.text, outline: "none", width: "100%", fontFamily: "inherit",
  });

  const field = (label, key, type = "text", opts = null) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      <label style={{ fontSize: 11, color: T.muted, fontWeight: 500 }}>{label}</label>
      {opts ? (
        <select value={form[key] || ""} onChange={e => set(key, e.target.value)} style={inputStyle()}>
          {opts.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input type={type} value={form[key] || ""} onChange={e => set(key, e.target.value)} style={inputStyle(errors[key])} />
      )}
      {errors[key] && <p style={{ fontSize: 10, color: T.danger }}>{errors[key]}</p>}
    </div>
  );

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.72)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1,    y: 0  }}
          exit={{   opacity: 0, scale: 0.96, y: 12  }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          onClick={e => e.stopPropagation()}
          style={{ background: T.surface, border: `1px solid ${T.borderDim}`, borderRadius: 16, width: "100%", maxWidth: 520, maxHeight: "90vh", overflowY: "auto" }}
        >
          {/* header */}
          <div style={{ padding: "20px 24px 16px", borderBottom: `1px solid ${T.borderDim}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <p style={{ fontSize: 15, fontWeight: 700, color: T.text }}>{isEdit ? "Edit Worker" : "Add Worker"}</p>
              <p style={{ fontSize: 11, color: T.muted, marginTop: 2 }}>Staff profile and assignment details</p>
            </div>
            <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer" }}>
              <X size={17} color={T.muted} />
            </button>
          </div>

          {/* body */}
          <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 14 }}>
            {field("Full Name", "name")}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {field("Role", "role", "text", ROLES.slice(1))}
              {field("Status", "status", "text", STATUSES.slice(1))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {field("Email", "email", "email")}
              {field("Phone", "phone", "tel")}
            </div>
            {field("Location", "location")}
            {field("Shift Timing", "shift")}
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              <label style={{ fontSize: 11, color: T.muted, fontWeight: 500 }}>Notes</label>
              <textarea
                value={form.notes || ""}
                onChange={e => set("notes", e.target.value)}
                rows={3}
                style={{ padding: "8px 11px", borderRadius: 8, fontSize: 12, resize: "vertical", background: T.surface2, border: `1px solid ${T.borderDim}`, color: T.text, outline: "none", width: "100%", fontFamily: "inherit" }}
              />
            </div>
          </div>

          {/* footer */}
          <div style={{ padding: "14px 24px 20px", borderTop: `1px solid ${T.borderDim}`, display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <IconBtn icon={X}     label="Cancel" onClick={onClose} />
            <IconBtn icon={Check} label={isEdit ? "Update Worker" : "Add Worker"} gold onClick={handleSave} />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── ASSIGN TASK MODAL ────────────────────────────────────────────────────────
function AssignTaskModal({ worker, onClose, onAssign }) {
  const { T } = useTheme();
  const [selected, setSelected] = useState(null);
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.72)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          onClick={e => e.stopPropagation()}
          style={{ background: T.surface, border: `1px solid ${T.borderDim}`, borderRadius: 16, width: "100%", maxWidth: 440 }}
        >
          <div style={{ padding: "20px 22px 16px", borderBottom: `1px solid ${T.borderDim}`, display: "flex", justifyContent: "space-between" }}>
            <div>
              <p style={{ fontSize: 14, fontWeight: 700, color: T.text }}>Assign Task</p>
              <p style={{ fontSize: 11, color: T.muted, marginTop: 2 }}>Assigning to {worker.name}</p>
            </div>
            <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={16} color={T.muted} /></button>
          </div>
          <div style={{ padding: "16px 22px", display: "flex", flexDirection: "column", gap: 8 }}>
            {TASK_POOL.map((t, i) => (
              <div
                key={i}
                onClick={() => setSelected(i)}
                style={{
                  padding: "12px 14px", borderRadius: 10, cursor: "pointer",
                  background: selected === i ? T.goldDim : T.surface2,
                  border: `1px solid ${selected === i ? T.border : T.borderDim}`,
                  transition: "all 0.15s",
                }}
              >
                <p style={{ fontSize: 12, fontWeight: 600, color: T.text }}>{t.title}</p>
                <div style={{ display: "flex", gap: 8, marginTop: 3 }}>
                  <span style={{ fontSize: 10, color: T.muted }}>{t.type}</span>
                  <span style={{ fontSize: 10, color: T.iconDim }}>·</span>
                  <span style={{ fontSize: 10, color: T.muted }}>{t.due}</span>
                </div>
              </div>
            ))}
          </div>
          <div style={{ padding: "14px 22px 20px", borderTop: `1px solid ${T.borderDim}`, display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <IconBtn icon={X}          label="Cancel" onClick={onClose} />
            <IconBtn icon={ArrowRight} label="Assign"  gold onClick={() => { if (selected !== null) { onAssign(TASK_POOL[selected]); onClose(); } }} />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function WheelzyWorkers() {
  const { T } = useTheme();

  const STATUS_CFG = {
    "Active":   { color: T.green,  bg: T.greenDim,  dot: T.green  },
    "On Leave": { color: T.yellow, bg: T.yellowDim, dot: T.yellow },
    "Inactive": { color: T.danger, bg: T.dangerDim, dot: T.danger },
  };

  const ROLE_CFG = {
    "Sales Agent": { color: T.blue,   icon: TrendingUp },
    "Driver":      { color: T.gold,   icon: Car        },
    "Inspector":   { color: T.violet, icon: Shield     },
    "Manager":     { color: T.green,  icon: Briefcase  },
    "Logistics":   { color: "#f97316",icon: Zap        },
  };

  const [workers,      setWorkers]      = useState(() => getWorkers(T));
  const [selected,     setSelected]     = useState(null);
  const [viewMode,     setViewMode]     = useState("grid"); // grid | table
  const [showModal,    setShowModal]    = useState(false);
  const [editWorker,   setEditWorker]   = useState(null);
  const [showAssign,   setShowAssign]   = useState(false);
  const [searchQ,      setSearchQ]      = useState("");
  const [filterRole,   setFilterRole]   = useState("All Roles");
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortBy,       setSortBy]       = useState("Name");

  // filtered + sorted
  const visible = useMemo(() => {
    let list = workers.filter(w => {
      if (filterRole !== "All Roles" && w.role !== filterRole) return false;
      if (filterStatus !== "All" && w.status !== filterStatus) return false;
      if (searchQ && !w.name.toLowerCase().includes(searchQ.toLowerCase()) &&
                     !w.role.toLowerCase().includes(searchQ.toLowerCase())) return false;
      return true;
    });
    if (sortBy === "Performance") list = [...list].sort((a,b) => b.perf - a.perf);
    else if (sortBy === "Workload") list = [...list].sort((a,b) => b.tasks - a.tasks);
    else if (sortBy === "Role") list = [...list].sort((a,b) => a.role.localeCompare(b.role));
    else list = [...list].sort((a,b) => a.name.localeCompare(b.name));
    return list;
  }, [workers, filterRole, filterStatus, searchQ, sortBy]);

  // kpi
  const totalWorkers = workers.length;
  const activeToday  = workers.filter(w => w.status === "Active").length;
  const onLeave      = workers.filter(w => w.status === "On Leave").length;
  const avgPerf      = Math.round(workers.reduce((s,w) => s + w.perf, 0) / workers.length);

  const handleSave = (data) => {
    if (data.id && workers.find(w => w.id === data.id)) {
      setWorkers(ws => ws.map(w => w.id === data.id ? { ...w, ...data } : w));
      setSelected(prev => prev?.id === data.id ? { ...prev, ...data } : prev);
    } else {
      setWorkers(ws => [...ws, data]);
    }
    setShowModal(false);
    setEditWorker(null);
  };

  const handleDelete = (worker) => {
    setWorkers(ws => ws.filter(w => w.id !== worker.id));
    setSelected(null);
  };

  const handleAssign = (task) => {
    if (!selected) return;
    const newTask = { ...task, status: "Pending" };
    setWorkers(ws => ws.map(w => w.id === selected.id
      ? { ...w, tasks: w.tasks + 1, tasks_list: [newTask, ...w.tasks_list] }
      : w
    ));
    setSelected(prev => prev ? { ...prev, tasks: prev.tasks + 1, tasks_list: [newTask, ...prev.tasks_list] } : prev);
  };

  return (
    <div style={{
      minHeight: "100vh", background: T.bg, color: T.text,
      fontFamily: "'Inter', 'Geist', system-ui, sans-serif",
      paddingBottom: 60,
    }}>

      {/* ── HEADER ─────────────────────────────────────────────────────────── */}
      <header style={{
         zIndex: 1,
        background: T.headerBg, backdropFilter: "blur(14px)",
        borderBottom: `1px solid ${T.borderDim}`, padding: "0 24px",
      }}>
        <div style={{
          maxWidth: 1400, margin: "0 auto",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: 12, padding: "13px 0",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: `linear-gradient(135deg, ${T.gold}, ${T.goldLight})`,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Users size={16} color="#0d0d10" />
            </div>
            <div>
              <p style={{ fontSize: 14, fontWeight: 700, color: T.text, letterSpacing: "-0.3px" }}>Workers Management</p>
              <p style={{ fontSize: 10, color: T.muted }}>Manage staff, performance, and assignments</p>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <IconBtn icon={Upload} label="Import Staff" onClick={() => {}} />
            <IconBtn icon={Plus}   label="Add Worker"  gold onClick={() => { setEditWorker(null); setShowModal(true); }} />
          </div>
        </div>
      </header>

      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "24px 24px 0" }}>

        {/* ── KPI STATS ──────────────────────────────────────────────────────── */}
        <motion.div {...fadeUp(0)}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginBottom: 20 }}>
            <StatCard label="Total Workers"       value={totalWorkers} color={T.blue}   icon={Users}    />
            <StatCard label="Active Today"        value={activeToday}  color={T.green}  icon={Activity} sub={`${Math.round(activeToday/totalWorkers*100)}% of team`} />
            <StatCard label="On Leave"            value={onLeave}      color={T.yellow} icon={Calendar} />
            <StatCard label="Avg. Performance"    value={`${avgPerf}%`}color={T.gold}   icon={TrendingUp} sub="across all staff" />
          </div>
        </motion.div>

        {/* ── FILTER BAR ─────────────────────────────────────────────────────── */}
        <motion.div {...fadeUp(0.06)}>
          <div style={{
            display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap",
            padding: "11px 16px", background: T.surface,
            border: `1px solid ${T.borderDim}`, borderRadius: 12, marginBottom: 18,
          }}>
            <Filter size={12} color={T.muted} />

            {/* search */}
            <div style={{ position: "relative", flex: "1 1 180px", maxWidth: 220 }}>
              <Search size={11} color={T.muted} style={{ position: "absolute", left: 9, top: "50%", transform: "translateY(-50%)" }} />
              <input
                placeholder="Search workers…"
                value={searchQ}
                onChange={e => setSearchQ(e.target.value)}
                style={{
                  width: "100%", padding: "5px 10px 5px 26px",
                  background: T.surface2, border: `1px solid ${T.borderDim}`,
                  borderRadius: 7, color: T.text, fontSize: 12, outline: "none", fontFamily: "inherit",
                }}
              />
            </div>

            {[
              { value: filterRole,   opts: ROLES,    set: setFilterRole   },
              { value: filterStatus, opts: STATUSES, set: setFilterStatus },
              { value: `Sort: ${sortBy}`, opts: SORTS.map(s => `Sort: ${s}`), set: v => setSortBy(v.replace("Sort: ","")) },
            ].map((f, i) => (
              <div key={i} style={{ position: "relative" }}>
                <select
                  value={f.value}
                  onChange={e => f.set(e.target.value)}
                  style={{
                    appearance: "none", padding: "5px 24px 5px 10px",
                    borderRadius: 7, fontSize: 12, fontWeight: 500,
                    background: T.surface2, border: `1px solid ${T.borderDim}`,
                    color: T.text, cursor: "pointer", outline: "none", fontFamily: "inherit",
                  }}
                >
                  {f.opts.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
                <ChevronDown size={10} color={T.muted} style={{ position: "absolute", right: 7, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
              </div>
            ))}

            {/* view toggle */}
            <div style={{ marginLeft: "auto", display: "flex", gap: 4, background: T.surface2, border: `1px solid ${T.borderDim}`, borderRadius: 8, padding: 3 }}>
              {[{ key: "grid", label: "Grid" }, { key: "table", label: "Table" }].map(v => (
                <button key={v.key} onClick={() => setViewMode(v.key)} style={{
                  padding: "4px 12px", borderRadius: 6, fontSize: 11, fontWeight: 600,
                  cursor: "pointer", border: "none", transition: "all 0.15s",
                  background: viewMode === v.key ? T.gold : "transparent",
                  color: viewMode === v.key ? "#0d0d10" : T.muted,
                }}>{v.label}</button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── MAIN LAYOUT ─────────────────────────────────────────────────────── */}
        <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 360px" : "1fr", gap: 18, alignItems: "start" }}>

          {/* LEFT: worker list */}
          <div>
            {viewMode === "grid" ? (
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}
              >
                {visible.map((w, i) => (
                  <motion.div key={w.id} {...fadeUp(i * 0.04)}>
                    <WorkerCard worker={w} selected={selected?.id === w.id} onClick={setSelected} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div style={{ background: T.surface, border: `1px solid ${T.borderDim}`, borderRadius: 13, overflow: "hidden" }}>
                  {/* table header */}
                  <div style={{
                    display: "grid", gridTemplateColumns: "44px 1fr 120px 90px 70px 80px 40px",
                    gap: 12, padding: "10px 16px",
                    borderBottom: `1px solid ${T.borderDim}`,
                    background: T.surface2,
                  }}>
                    {["", "Name", "Location", "Status", "Tasks", "Performance", ""].map((h, i) => (
                      <p key={i} style={{ fontSize: 10, fontWeight: 600, color: T.muted, textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</p>
                    ))}
                  </div>
                  {visible.map((w, i) => (
                    <motion.div key={w.id} {...fadeUp(i * 0.03)}>
                      <WorkerRow worker={w} selected={selected?.id === w.id} onClick={setSelected} isLast={i === visible.length - 1} />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {visible.length === 0 && (
              <div style={{ textAlign: "center", padding: "50px 0", color: T.muted, fontSize: 13 }}>
                No workers match the current filters.
              </div>
            )}
          </div>

          {/* RIGHT: worker detail panel */}
          <AnimatePresence>
            {selected && (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0  }}
                exit={{   opacity: 0, x: 20  }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: "flex", flexDirection: "column", gap: 14 }}
              >
                {/* profile card */}
                <div style={{ background: T.surface, border: `1px solid ${T.borderDim}`, borderRadius: 14, overflow: "hidden" }}>
                  {/* gradient header */}
                  <div style={{
                    padding: "20px 20px 16px",
                    background: `linear-gradient(160deg, color-mix(in srgb, ${selected.color} 10%, ${T.surface2}), ${T.surface})`,
                    borderBottom: `1px solid ${T.borderDim}`,
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                        <div style={{
                          width: 50, height: 50, borderRadius: 13,
                          background: `color-mix(in srgb, ${selected.color} 22%, ${T.surface2})`,
                          border: `2px solid ${selected.color}40`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 17, fontWeight: 700, color: selected.color,
                        }}>{selected.initials}</div>
                        <div>
                          <p style={{ fontSize: 15, fontWeight: 700, color: T.text }}>{selected.name}</p>
                          <p style={{ fontSize: 11, color: T.muted, marginTop: 2 }}>{selected.role}</p>
                        </div>
                      </div>
                      <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
                        <X size={15} color={T.muted} />
                      </button>
                    </div>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      <StatusBadge status={selected.status} />
                      <Stars rating={selected.rating} />
                      <span style={{
                        fontSize: 10, fontWeight: 600, padding: "3px 9px", borderRadius: 20,
                        color: selected.perf > 85 ? T.green : selected.perf > 70 ? T.gold : T.danger,
                        background: selected.perf > 85 ? T.greenDim : selected.perf > 70 ? T.goldDim : T.dangerDim,
                      }}>{selected.perf}% perf</span>
                    </div>
                  </div>

                  {/* details */}
                  <div style={{ padding: "16px 20px" }}>
                    {[
                      { icon: Mail,      val: selected.email    },
                      { icon: Phone,     val: selected.phone    },
                      { icon: MapPin,    val: selected.location },
                      { icon: Clock,     val: selected.shift    },
                    ].filter(r => r.val && r.val !== "—").map((r, i) => {
                      const IconComp = r.icon;
                      return (
                        <div key={i} style={{ display: "flex", gap: 10, alignItems: "center", padding: "7px 0", borderBottom: `1px solid ${T.borderDim}` }}>
                          <IconComp size={12} color={T.muted} />
                          <p style={{ fontSize: 11, color: T.muted }}>{r.val}</p>
                        </div>
                      );
                    })}
                    {selected.notes && (
                      <div style={{ marginTop: 12, padding: "10px 12px", background: T.surface2, borderRadius: 8, border: `1px solid ${T.borderDim}` }}>
                        <p style={{ fontSize: 10, color: T.muted, marginBottom: 3, fontWeight: 600 }}>NOTES</p>
                        <p style={{ fontSize: 11, color: T.text, lineHeight: 1.6 }}>{selected.notes}</p>
                      </div>
                    )}
                  </div>

                  {/* action buttons */}
                  <div style={{ padding: "0 20px 18px", display: "flex", gap: 7 }}>
                    <IconBtn icon={Edit2}  label="Edit"   small onClick={() => { setEditWorker(selected); setShowModal(true); }} />
                    <IconBtn icon={Zap}    label="Assign Task" small onClick={() => setShowAssign(true)} />
                    <button onClick={() => handleDelete(selected)} style={{
                      marginLeft: "auto", display: "flex", alignItems: "center", gap: 5,
                      padding: "5px 11px", borderRadius: 9, cursor: "pointer",
                      background: T.dangerDim, border: `1px solid ${T.danger}30`,
                      fontSize: 12, fontWeight: 600, color: T.danger, fontFamily: "inherit",
                    }}>
                      <Trash2 size={13} /> Remove
                    </button>
                  </div>
                </div>

                {/* tasks */}
                {selected.tasks_list?.length > 0 && (
                  <div style={{ background: T.surface, border: `1px solid ${T.borderDim}`, borderRadius: 14, padding: "18px 20px" }}>
                    <p style={{ fontSize: 12, fontWeight: 700, color: T.text, marginBottom: 4 }}>Assigned Tasks</p>
                    <p style={{ fontSize: 10, color: T.muted, marginBottom: 12 }}>{selected.tasks} active · {selected.completed} completed total</p>
                    {selected.tasks_list.map((t, i) => <TaskCard key={i} task={t} />)}
                  </div>
                )}

                {/* performance */}
                <div style={{ background: T.surface, border: `1px solid ${T.borderDim}`, borderRadius: 14, padding: "18px 20px" }}>
                  <p style={{ fontSize: 12, fontWeight: 700, color: T.text, marginBottom: 14 }}>Performance Snapshot</p>
                  {[
                    { label: "Task Completion", value: `${selected.perf}%`,          bar: selected.perf, color: selected.perf > 85 ? T.green : selected.perf > 70 ? T.gold : T.danger },
                    { label: "Average Rating",  value: `${selected.rating} / 5.0`,   bar: selected.rating / 5 * 100, color: T.gold  },
                    { label: "Tasks Completed", value: `${selected.completed} total`, bar: Math.min(selected.completed / 2.5, 100), color: T.blue  },
                  ].map(m => (
                    <div key={m.label} style={{ marginBottom: 12 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                        <p style={{ fontSize: 11, color: T.muted }}>{m.label}</p>
                        <p style={{ fontSize: 11, fontWeight: 600, color: T.text }}>{m.value}</p>
                      </div>
                      <div style={{ height: 4, background: T.borderDim, borderRadius: 2, overflow: "hidden" }}>
                        <motion.div
                          initial={{ width: 0 }} animate={{ width: `${m.bar}%` }}
                          transition={{ duration: 0.6, ease: "easeOut" }}
                          style={{ height: "100%", background: m.color, borderRadius: 2 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* activity */}
                {selected.activity?.length > 0 && (
                  <div style={{ background: T.surface, border: `1px solid ${T.borderDim}`, borderRadius: 14, padding: "18px 20px" }}>
                    <p style={{ fontSize: 12, fontWeight: 700, color: T.text, marginBottom: 14 }}>Recent Activity</p>
                    {selected.activity.map((a, i) => (
                      <ActivityItem key={i} item={a} isLast={i === selected.activity.length - 1} />
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ── MODALS ───────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {showModal && (
          <WorkerModal
            initial={editWorker}
            onClose={() => { setShowModal(false); setEditWorker(null); }}
            onSave={handleSave}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showAssign && selected && (
          <AssignTaskModal
            worker={selected}
            onClose={() => setShowAssign(false)}
            onAssign={handleAssign}
          />
        )}
      </AnimatePresence>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: ${T.bg}; }
        select option { background: ${T.dropBg}; }
      `}</style>
    </div>
  );
}