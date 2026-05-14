"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../lib/ThemeContext";
import {
  Calendar, ChevronLeft, ChevronRight, Plus, RefreshCw,
  Clock, Car, User, MapPin, FileText, X, Check, AlertTriangle,
  Edit2, Trash2, ChevronDown, Filter, Users, Zap, Bell,
  ArrowRight, Circle, MoreHorizontal, Search, Menu,
} from "lucide-react";

// ─── EVENT TYPE CONFIG (computed from theme) ──────────────────────────────────
const getEventTypes = (T) => ({
  "Test Drive":  { color: T.blue,   dim: T.blueDim,   icon: Car },
  "Delivery":    { color: T.green,  dim: T.greenDim,  icon: ArrowRight },
  "Service":     { color: T.violet, dim: T.violetDim, icon: Zap },
  "Meeting":     { color: T.gold,   dim: T.goldDim,   icon: Users },
  "Conflict":    { color: T.danger, dim: T.dangerDim, icon: AlertTriangle },
});

const getStatusConfig = (T) => ({
  "Confirmed": { color: T.green,  bg: T.greenDim },
  "Pending":   { color: T.yellow, bg: T.yellowDim },
  "Completed": { color: T.muted,  bg: T.iconBg },
  "Conflict":  { color: T.danger, bg: T.dangerDim },
});

// ─── MOCK DATA ─────────────────────────────────────────────────────────────────
const TODAY = new Date(2025, 4, 12);

const mkDate = (dayOffset, h, m) => {
  const d = new Date(TODAY);
  d.setDate(d.getDate() + dayOffset);
  d.setHours(h, m, 0, 0);
  return d;
};

const INITIAL_EVENTS = [
  { id: 1,  title: "Test Drive – Porsche 911 GT3",       type: "Test Drive", status: "Confirmed", start: mkDate(0,  9, 0),  end: mkDate(0, 10, 0),  customer: "James Whitfield",    staff: "Alex Chen",    vehicle: "2023 Porsche 911 GT3",      location: "Main Showroom",    notes: "Customer requested highway test route." },
  { id: 2,  title: "Delivery – Bentley Continental",      type: "Delivery",   status: "Confirmed", start: mkDate(0, 11, 0), end: mkDate(0, 12, 0),  customer: "Sarah Okonkwo",      staff: "Maria Santos", vehicle: "2022 Bentley Continental GT",location: "Customer Address", notes: "Gift wrap requested. Champagne arranged." },
  { id: 3,  title: "Service – Mercedes AMG",              type: "Service",    status: "Pending",   start: mkDate(0, 13, 30),end: mkDate(0, 15, 0),  customer: "David Larsson",      staff: "Tom Rivera",   vehicle: "2021 Mercedes AMG GT",      location: "Service Bay 2",    notes: "Annual inspection + oil change." },
  { id: 4,  title: "Sales Meeting – Q2 Review",           type: "Meeting",    status: "Confirmed", start: mkDate(0, 15, 0), end: mkDate(0, 16, 0),  customer: "Internal",           staff: "Alex Chen",    vehicle: "—",                         location: "Conference Room A",notes: "Quarterly performance review." },
  { id: 5,  title: "Test Drive – BMW M5",                 type: "Test Drive", status: "Conflict",  start: mkDate(0, 10, 0), end: mkDate(0, 11, 0),  customer: "Rachel Kim",         staff: "Maria Santos", vehicle: "2024 BMW M5 xDrive",        location: "Main Showroom",    notes: "Overlaps with Bentley delivery. Reassign staff." },
  { id: 6,  title: "Delivery – Lamborghini Urus",         type: "Delivery",   status: "Confirmed", start: mkDate(1, 10, 0), end: mkDate(1, 11, 30), customer: "Hassan Al-Farsi",    staff: "Tom Rivera",   vehicle: "2023 Lamborghini Urus S",   location: "Port Warehouse",   notes: "VIP client. Full detail + documentation kit." },
  { id: 7,  title: "Test Drive – Ferrari Roma",           type: "Test Drive", status: "Pending",   start: mkDate(1, 14, 0), end: mkDate(1, 15, 0),  customer: "Elaine Dupont",      staff: "Alex Chen",    vehicle: "2022 Ferrari Roma",         location: "Track Circuit A",  notes: "" },
  { id: 8,  title: "Service – Audi RS7",                  type: "Service",    status: "Pending",   start: mkDate(2, 9, 0),  end: mkDate(2, 11, 0),  customer: "Peter Novak",        staff: "Tom Rivera",   vehicle: "2023 Audi RS7",             location: "Service Bay 1",    notes: "Brake pad replacement + alignment." },
  { id: 9,  title: "Staff Briefing",                      type: "Meeting",    status: "Confirmed", start: mkDate(2, 8, 0),  end: mkDate(2, 8, 30),  customer: "Internal",           staff: "Maria Santos", vehicle: "—",                         location: "Break Room",       notes: "Weekly staff morning brief." },
  { id: 10, title: "Test Drive – Aston Martin DB12",      type: "Test Drive", status: "Confirmed", start: mkDate(3, 11, 0), end: mkDate(3, 12, 0),  customer: "Claudia Mendez",     staff: "Alex Chen",    vehicle: "2024 Aston Martin DB12",    location: "Main Showroom",    notes: "First-time luxury buyer." },
  { id: 11, title: "Delivery – Rolls-Royce Ghost",        type: "Delivery",   status: "Confirmed", start: mkDate(4, 13, 0), end: mkDate(4, 14, 0),  customer: "Thomas Hunt",        staff: "Maria Santos", vehicle: "2024 Rolls-Royce Ghost",    location: "Client Estate",    notes: "White glove delivery. Personal concierge." },
  { id: 12, title: "Service – Porsche Taycan",            type: "Service",    status: "Completed", start: mkDate(-1,10, 0), end: mkDate(-1,12, 0),  customer: "Nina Reyes",         staff: "Tom Rivera",   vehicle: "2023 Porsche Taycan 4S",    location: "Service Bay 3",    notes: "Software update + tire rotation." },
];

const STAFF = ["All Staff", "Alex Chen", "Maria Santos", "Tom Rivera"];
const HOURS = Array.from({ length: 11 }, (_, i) => i + 8);

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const fmtTime  = d => d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });
const fmtDate  = d => d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
const fmtFull  = d => d.toLocaleDateString("en-US", { weekday: "long",  month: "long",  day: "numeric", year: "numeric" });
const isSameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const toHHMM   = d => `${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`;

const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 14 },
  animate:    { opacity: 1, y: 0 },
  transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1], delay },
});

// ─── RESPONSIVE HOOK ──────────────────────────────────────────────────────────
function useBreakpoint() {
  const [bp, setBp] = useState({ isMobile: false, isTablet: false, width: 1200 });
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setBp({ isMobile: w < 640, isTablet: w >= 640 && w < 1024, width: w });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return bp;
}

// ─── SMALL UI ATOMS ───────────────────────────────────────────────────────────
const Badge = ({ label, color, bg }) => (
  <span style={{
    fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 20,
    color, background: bg, letterSpacing: "0.02em", whiteSpace: "nowrap",
  }}>{label}</span>
);

const IconBtn = ({ icon: Icon, label, onClick, gold, compact }) => {
  const { T } = useTheme();
  return (
  <button onClick={onClick} style={{
    display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
    padding: compact ? "8px" : "7px 14px", borderRadius: 9, cursor: "pointer",
    background: gold ? T.gold : T.iconBg,
    border: `1px solid ${gold ? T.gold : T.iconBorder}`,
    fontSize: 12, fontWeight: 600,
    color: gold ? "#0d0d10" : T.text,
    transition: "all 0.15s",
    minWidth: compact ? 36 : "auto",
    minHeight: compact ? 36 : "auto",
  }}>
    <Icon size={13} />
    {!compact && label}
  </button>
)};

// ─── STAT CARD ────────────────────────────────────────────────────────────────
function StatCard({ label, value, color, icon: Icon }) {
  const { T } = useTheme();
  return (
    <div style={{
      background: T.surface, border: `1px solid ${T.borderDim}`,
      borderRadius: 12, padding: "14px 16px",
      display: "flex", alignItems: "center", gap: 12,
    }}>
      <div style={{
        width: 34, height: 34, borderRadius: 8, flexShrink: 0,
        background: `color-mix(in srgb, ${color} 13%, transparent)`,
        border: `1px solid ${color}28`,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <Icon size={15} color={color} />
      </div>
      <div>
        <p style={{ fontSize: 18, fontWeight: 700, color: T.text, letterSpacing: "-0.4px" }}>{value}</p>
        <p style={{ fontSize: 11, color: T.muted, marginTop: 1 }}>{label}</p>
      </div>
    </div>
  );
}

// ─── EVENT CHIP (calendar cell) ───────────────────────────────────────────────
function EventChip({ event, onClick }) {
  const { T } = useTheme();
  const EVENT_TYPES = getEventTypes(T);
  const cfg = EVENT_TYPES[event.type] || EVENT_TYPES["Meeting"];
  return (
    <motion.div
      whileHover={{ y: -1, transition: { duration: 0.15 } }}
      onClick={(e) => { e.stopPropagation(); onClick(event); }}
      style={{
        background: cfg.dim, border: `1px solid ${cfg.color}28`,
        borderLeft: `2.5px solid ${cfg.color}`,
        borderRadius: 6, padding: "5px 8px", marginBottom: 4,
        cursor: "pointer", overflow: "hidden",
      }}
    >
      <p style={{ fontSize: 11, fontWeight: 600, color: T.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
        {event.title}
      </p>
      <p style={{ fontSize: 10, color: T.muted, marginTop: 1 }}>
        {fmtTime(event.start)} – {fmtTime(event.end)}
      </p>
    </motion.div>
  );
}

// ─── TIMELINE EVENT BLOCK ─────────────────────────────────────────────────────
function TimelineBlock({ event, onClick }) {
  const { T } = useTheme();
  const EVENT_TYPES = getEventTypes(T);
  const STATUS_CONFIG = getStatusConfig(T);
  const cfg = EVENT_TYPES[event.type] || EVENT_TYPES["Meeting"];
  const stCfg = STATUS_CONFIG[event.status] || STATUS_CONFIG["Pending"];
  const IconComp = cfg.icon;
  return (
    <motion.div
      whileHover={{ x: 2, transition: { duration: 0.15 } }}
      onClick={() => onClick(event)}
      style={{
        display: "flex", gap: 12, alignItems: "flex-start",
        background: T.surface, border: `1px solid ${T.borderDim}`,
        borderLeft: `3px solid ${cfg.color}`,
        borderRadius: 10, padding: "12px 14px", cursor: "pointer",
        transition: "border-color 0.15s",
      }}
    >
      <div style={{
        width: 30, height: 30, borderRadius: 7, flexShrink: 0,
        background: cfg.dim, border: `1px solid ${cfg.color}28`,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <IconComp size={13} color={cfg.color} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
          <p style={{ fontSize: 12, fontWeight: 600, color: T.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {event.title}
          </p>
          <Badge label={event.status} color={stCfg.color} bg={stCfg.bg} />
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 4, flexWrap: "wrap" }}>
          <span style={{ fontSize: 10, color: T.muted, display: "flex", alignItems: "center", gap: 3 }}>
            <Clock size={9} /> {fmtTime(event.start)} – {fmtTime(event.end)}
          </span>
          <span style={{ fontSize: 10, color: T.muted, display: "flex", alignItems: "center", gap: 3 }}>
            <User size={9} /> {event.customer}
          </span>
          {event.vehicle !== "—" && (
            <span style={{ fontSize: 10, color: T.muted, display: "flex", alignItems: "center", gap: 3 }}>
              <Car size={9} /> {event.vehicle}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ─── EVENT MODAL ──────────────────────────────────────────────────────────────
function EventModal({ initial, onClose, onSave, events }) {
  const { T } = useTheme();
  const EVENT_TYPES = getEventTypes(T);
  const STATUS_CONFIG = getStatusConfig(T);
  const { isMobile } = useBreakpoint();
  const isEdit = !!initial?.id;
  const [form, setForm] = useState(initial || {
    title: "", customer: "", vehicle: "", type: "Test Drive",
    startTime: "09:00", endTime: "10:00",
    location: "", staff: "Alex Chen", notes: "", status: "Pending",
  });
  const [conflict, setConflict] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isEdit && initial.start) {
      setForm(f => ({
        ...f,
        date: initial.start.toISOString().slice(0,10),
        startTime: toHHMM(initial.start),
        endTime: toHHMM(initial.end),
      }));
    } else {
      setForm(f => ({ ...f, date: TODAY.toISOString().slice(0,10) }));
    }
  }, []);

  const check = (f) => {
    const s = new Date(`${f.date}T${f.startTime}`);
    const e = new Date(`${f.date}T${f.endTime}`);
    const overlap = events.filter(ev =>
      ev.id !== (initial?.id) &&
      ev.staff === f.staff &&
      isSameDay(ev.start, s) &&
      s < ev.end && e > ev.start
    );
    setConflict(overlap.length > 0);
  };

  const set = (k, v) => {
    const next = { ...form, [k]: v };
    setForm(next);
    check(next);
    if (errors[k]) setErrors(er => ({ ...er, [k]: null }));
  };

  const validate = () => {
    const e = {};
    if (!form.title)     e.title = "Required";
    if (!form.customer)  e.customer = "Required";
    if (!form.date)      e.date = "Required";
    if (form.startTime >= form.endTime) e.endTime = "End must be after start";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    const start = new Date(`${form.date}T${form.startTime}`);
    const end   = new Date(`${form.date}T${form.endTime}`);
    onSave({ ...form, start, end, status: conflict ? "Conflict" : (form.status || "Pending") });
  };

  const inputStyle = (err) => ({
    padding: "9px 11px", borderRadius: 8, fontSize: 13,
    background: T.surface2, border: `1px solid ${err ? T.danger : T.borderDim}`,
    color: T.text, outline: "none", width: "100%",
    fontFamily: "inherit",
  });

  const field = (label, key, type = "text", opts = null) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      <label style={{ fontSize: 11, color: T.muted, fontWeight: 500 }}>{label}</label>
      {opts ? (
        <select value={form[key] || ""} onChange={e => set(key, e.target.value)} style={inputStyle(errors[key])}>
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
        style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.72)",
          zIndex: 200, display: "flex",
          alignItems: isMobile ? "flex-end" : "center",
          justifyContent: "center",
          padding: isMobile ? 0 : 20,
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: isMobile ? 1 : 0.95, y: isMobile ? 40 : 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: isMobile ? 1 : 0.95, y: isMobile ? 40 : 12 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={e => e.stopPropagation()}
          style={{
            background: T.surface, border: `1px solid ${T.borderDim}`,
            borderRadius: isMobile ? "20px 20px 0 0" : 16,
            width: "100%", maxWidth: isMobile ? "100%" : 540,
            maxHeight: isMobile ? "92vh" : "90vh",
            overflowY: "auto",
          }}
        >
          {/* drag handle for mobile */}
          {isMobile && (
            <div style={{ display: "flex", justifyContent: "center", padding: "12px 0 4px" }}>
              <div style={{ width: 36, height: 4, borderRadius: 2, background: T.borderDim }} />
            </div>
          )}

          <div style={{
            padding: isMobile ? "12px 20px 14px" : "20px 24px 16px",
            borderBottom: `1px solid ${T.borderDim}`,
            display: "flex", justifyContent: "space-between", alignItems: "center",
          }}>
            <div>
              <p style={{ fontSize: 15, fontWeight: 700, color: T.text }}>
                {isEdit ? "Edit Event" : "New Event"}
              </p>
              <p style={{ fontSize: 11, color: T.muted, marginTop: 2 }}>Schedule a dealership appointment</p>
            </div>
            <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", padding: 6 }}>
              <X size={18} color={T.muted} />
            </button>
          </div>

          {conflict && (
            <div style={{
              margin: "14px 20px 0", padding: "10px 14px", borderRadius: 8,
              background: T.dangerDim, border: `1px solid ${T.danger}30`,
              display: "flex", alignItems: "center", gap: 8,
            }}>
              <AlertTriangle size={13} color={T.danger} />
              <p style={{ fontSize: 11, color: T.danger }}>
                Staff conflict detected — {form.staff} has an overlapping event.
              </p>
            </div>
          )}

          <div style={{ padding: isMobile ? "16px 20px" : "20px 24px", display: "flex", flexDirection: "column", gap: 14 }}>
            {field("Event Title", "title")}
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 12 }}>
              {field("Customer Name", "customer")}
              {field("Event Type", "type", "text", Object.keys(EVENT_TYPES).filter(k => k !== "Conflict"))}
            </div>
            {field("Vehicle", "vehicle")}
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "1fr 1fr 1fr", gap: 12 }}>
              {!isMobile && field("Date", "date", "date")}
              {field("Start Time", "startTime", "time")}
              {field("End Time", "endTime", "time")}
            </div>
            {isMobile && field("Date", "date", "date")}
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 12 }}>
              {field("Location", "location")}
              {field("Assigned Staff", "staff", "text", STAFF.slice(1))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              <label style={{ fontSize: 11, color: T.muted, fontWeight: 500 }}>Notes</label>
              <textarea
                value={form.notes || ""}
                onChange={e => set("notes", e.target.value)}
                rows={3}
                style={{
                  padding: "9px 11px", borderRadius: 8, fontSize: 13, resize: "vertical",
                  background: T.surface2, border: `1px solid ${T.borderDim}`,
                  color: T.text, outline: "none", width: "100%", fontFamily: "inherit",
                }}
              />
            </div>
          </div>

          <div style={{
            padding: isMobile ? "14px 20px 28px" : "14px 24px 20px",
            borderTop: `1px solid ${T.borderDim}`,
            display: "flex", justifyContent: "flex-end", gap: 8,
          }}>
            <IconBtn icon={X} label="Cancel" onClick={onClose} />
            <IconBtn icon={Check} label={isEdit ? "Update Event" : "Create Event"} gold onClick={handleSave} />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── EVENT DRAWER ─────────────────────────────────────────────────────────────
function EventDrawer({ event, onClose, onEdit, onDelete, onStatusChange }) {
  const { T } = useTheme();
  const EVENT_TYPES = getEventTypes(T);
  const STATUS_CONFIG = getStatusConfig(T);
  const { isMobile } = useBreakpoint();
  if (!event) return null;
  const cfg = EVENT_TYPES[event.type] || EVENT_TYPES["Meeting"];
  const stCfg = STATUS_CONFIG[event.status] || STATUS_CONFIG["Pending"];
  const IconComp = cfg.icon;

  const row = (icon, label, val) => val && val !== "—" ? (
    <div style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "10px 0", borderBottom: `1px solid ${T.borderDim}` }}>
      <div style={{ color: T.muted, marginTop: 1, flexShrink: 0 }}>{icon}</div>
      <div>
        <p style={{ fontSize: 10, color: T.muted }}>{label}</p>
        <p style={{ fontSize: 12, color: T.text, marginTop: 2, fontWeight: 500 }}>{val}</p>
      </div>
    </div>
  ) : null;

  const drawerStyle = isMobile ? {
    position: "fixed", left: 0, right: 0, bottom: 0,
    maxHeight: "88vh", borderRadius: "20px 20px 0 0",
    background: T.surface, borderTop: `1px solid ${T.borderDim}`,
    zIndex: 160, overflowY: "auto", display: "flex", flexDirection: "column",
  } : {
    position: "fixed", right: 0, top: 0, bottom: 0, width: 380,
    background: T.surface, borderLeft: `1px solid ${T.borderDim}`,
    zIndex: 160, overflowY: "auto", display: "flex", flexDirection: "column",
  };

  const animProps = isMobile
    ? { initial: { y: "100%" }, animate: { y: 0 }, exit: { y: "100%" } }
    : { initial: { x: "100%" }, animate: { x: 0 }, exit: { x: "100%" } };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 150 }}
        onClick={onClose}
      />
      <motion.div
        {...animProps}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        style={drawerStyle}
      >
        {isMobile && (
          <div style={{ display: "flex", justifyContent: "center", padding: "12px 0 4px" }}>
            <div style={{ width: 36, height: 4, borderRadius: 2, background: T.borderDim }} />
          </div>
        )}

        <div style={{
          padding: "20px 22px 16px", borderBottom: `1px solid ${T.borderDim}`,
          position: "sticky", top: 0, background: T.surface, zIndex: 1,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <div style={{
                width: 34, height: 34, borderRadius: 8,
                background: cfg.dim, border: `1px solid ${cfg.color}28`,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <IconComp size={15} color={cfg.color} />
              </div>
              <div>
                <p style={{ fontSize: 13, fontWeight: 700, color: T.text }}>{event.type}</p>
                <Badge label={event.status} color={stCfg.color} bg={stCfg.bg} />
              </div>
            </div>
            <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", padding: 6 }}>
              <X size={16} color={T.muted} />
            </button>
          </div>
          <p style={{ fontSize: 14, fontWeight: 700, color: T.text, marginTop: 14, lineHeight: 1.4 }}>{event.title}</p>
        </div>

        <div style={{ padding: "4px 22px 20px", flex: 1 }}>
          {row(<Clock size={13}/>, "Time", `${fmtDate(event.start)}, ${fmtTime(event.start)} – ${fmtTime(event.end)}`)}
          {row(<User size={13}/>, "Customer", event.customer)}
          {row(<Car size={13}/>, "Vehicle", event.vehicle)}
          {row(<MapPin size={13}/>, "Location", event.location)}
          {row(<Users size={13}/>, "Assigned Staff", event.staff)}
          {event.notes && row(<FileText size={13}/>, "Notes", event.notes)}
        </div>

        <div style={{ padding: "16px 22px 28px", borderTop: `1px solid ${T.borderDim}` }}>
          <p style={{ fontSize: 10, color: T.muted, marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.06em" }}>Actions</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
            {event.status !== "Completed" && (
              <button onClick={() => onStatusChange(event, "Completed")} style={actionBtnStyle(T.green, T.greenDim)}>
                <Check size={13} /> Mark as Completed
              </button>
            )}
            <button onClick={() => onEdit(event)} style={actionBtnStyle(T.blue, T.blueDim)}>
              <Edit2 size={13} /> Reschedule / Edit
            </button>
            <button onClick={() => onDelete(event)} style={actionBtnStyle(T.danger, T.dangerDim)}>
              <Trash2 size={13} /> Cancel Event
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

const actionBtnStyle = (color, bg) => ({
  display: "flex", alignItems: "center", gap: 8,
  padding: "10px 14px", borderRadius: 9, cursor: "pointer",
  background: bg, border: `1px solid ${color}30`,
  fontSize: 12, fontWeight: 600, color,
  width: "100%", transition: "opacity 0.15s",
});

// ─── DAY CALENDAR (mobile: shows 1 day) ──────────────────────────────────────
function DayCalendar({ day, events, onEventClick }) {
  const { T } = useTheme();
  const dayEvents = events.filter(ev => isSameDay(ev.start, day));
  const isToday = isSameDay(day, new Date());

  return (
    <div>
      {HOURS.map(h => {
        const slotEvts = dayEvents.filter(ev => ev.start.getHours() === h);
        return (
          <div key={h} style={{
            display: "grid", gridTemplateColumns: "44px 1fr",
            borderBottom: `1px solid ${T.borderDim}22`, minHeight: 52,
          }}>
            <div style={{ padding: "8px 8px 0", textAlign: "right" }}>
              <p style={{ fontSize: 9, color: T.muted, lineHeight: 1 }}>
                {h === 12 ? "12pm" : h > 12 ? `${h-12}pm` : `${h}am`}
              </p>
            </div>
            <div style={{
              borderLeft: `1px solid ${T.borderDim}22`,
              padding: "4px 6px 0",
              background: isToday ? "rgba(201,168,76,0.02)" : "transparent",
            }}>
              {slotEvts.map(ev => (
                <EventChip key={ev.id} event={ev} onClick={onEventClick} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── WEEK CALENDAR ─────────────────────────────────────────────────────────────
function WeekCalendar({ weekStart, events, onEventClick, columns = 7 }) {
  const { T } = useTheme();
  const days = Array.from({ length: columns }, (_, i) => {
    const d = new Date(weekStart);
    d.setDate(d.getDate() + i);
    return d;
  });
  const isToday = d => isSameDay(d, new Date());

  return (
    <div style={{ overflowX: columns === 7 ? "auto" : "hidden" }}>
      <div style={{ minWidth: columns === 7 ? 560 : "auto" }}>
        {/* day headers */}
        <div style={{
          display: "grid",
          gridTemplateColumns: `44px repeat(${columns}, 1fr)`,
          borderBottom: `1px solid ${T.borderDim}`,
        }}>
          <div />
          {days.map(d => (
            <div key={d.toISOString()} style={{ padding: "10px 6px", textAlign: "center" }}>
              <p style={{ fontSize: 10, color: T.muted, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                {d.toLocaleDateString("en-US", { weekday: "short" })}
              </p>
              <div style={{
                width: 26, height: 26, borderRadius: "50%", margin: "4px auto 0",
                display: "flex", alignItems: "center", justifyContent: "center",
                background: isToday(d) ? T.gold : "transparent",
              }}>
                <p style={{ fontSize: 12, fontWeight: 700, color: isToday(d) ? "#0d0d10" : T.text }}>
                  {d.getDate()}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* time rows */}
        {HOURS.map(h => (
          <div key={h} style={{
            display: "grid",
            gridTemplateColumns: `44px repeat(${columns}, 1fr)`,
            borderBottom: `1px solid ${T.borderDim}22`,
          }}>
            <div style={{ padding: "8px 8px 0", textAlign: "right" }}>
              <p style={{ fontSize: 9, color: T.muted, lineHeight: 1 }}>
                {h === 12 ? "12pm" : h > 12 ? `${h-12}pm` : `${h}am`}
              </p>
            </div>
            {days.map(d => {
              const slotEvts = events.filter(ev => isSameDay(ev.start, d) && ev.start.getHours() === h);
              return (
                <div key={d.toISOString()} style={{
                  borderLeft: `1px solid ${T.borderDim}22`, minHeight: 52,
                  padding: "4px 4px 0",
                  background: isToday(d) ? "rgba(201,168,76,0.02)" : "transparent",
                }}>
                  {slotEvts.map(ev => (
                    <EventChip key={ev.id} event={ev} onClick={onEventClick} />
                  ))}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SIDEBAR PANEL ─────────────────────────────────────────────────────────────
function SidebarPanel({ events, onSelectEvent, isMobile }) {
  const { T } = useTheme();
  const EVENT_TYPES = getEventTypes(T);
  const STATUS_CONFIG = getStatusConfig(T);
  const todayEvents = events.filter(ev => isSameDay(ev.start, new Date())).sort((a, b) => a.start - b.start);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Today's Agenda */}
      <div style={{ background: T.surface, border: `1px solid ${T.borderDim}`, borderRadius: 14, padding: "18px 18px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
          <Clock size={13} color={T.gold} />
          <p style={{ fontSize: 13, fontWeight: 700, color: T.text }}>Today's Agenda</p>
          <span style={{ marginLeft: "auto", fontSize: 10, color: T.muted, background: T.surface2, padding: "2px 7px", borderRadius: 10, border: `1px solid ${T.borderDim}` }}>
            {todayEvents.length} events
          </span>
        </div>
        {todayEvents.length === 0 ? (
          <p style={{ fontSize: 11, color: T.muted, textAlign: "center", padding: "16px 0" }}>No events today</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column" }}>
            {todayEvents.map((ev, i) => {
              const cfg = EVENT_TYPES[ev.type] || EVENT_TYPES["Meeting"];
              const stCfg = STATUS_CONFIG[ev.status];
              return (
                <div key={ev.id} onClick={() => onSelectEvent(ev)} style={{
                  display: "flex", gap: 10, alignItems: "center",
                  padding: "9px 0", cursor: "pointer",
                  borderBottom: i < todayEvents.length - 1 ? `1px solid ${T.borderDim}` : "none",
                }}>
                  <div style={{ width: 3, height: 32, borderRadius: 2, background: cfg.color, flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 11, fontWeight: 600, color: T.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{ev.title}</p>
                    <p style={{ fontSize: 10, color: T.muted }}>{fmtTime(ev.start)} · {ev.staff}</p>
                  </div>
                  <Badge label={ev.status} color={stCfg?.color} bg={stCfg?.bg} />
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Staff Availability */}
      <div style={{ background: T.surface, border: `1px solid ${T.borderDim}`, borderRadius: 14, padding: "18px 18px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
          <Users size={13} color={T.gold} />
          <p style={{ fontSize: 13, fontWeight: 700, color: T.text }}>Staff Availability</p>
        </div>
        {STAFF.slice(1).map((name, idx) => {
          const todayEvts = events.filter(ev => isSameDay(ev.start, new Date()) && ev.staff === name && ev.status !== "Completed");
          const busy = todayEvts.length > 0;
          return (
            <div key={name} style={{
              display: "flex", alignItems: "center", gap: 10, padding: "9px 0",
              borderBottom: idx < STAFF.length - 2 ? `1px solid ${T.borderDim}` : "none",
            }}>
              <div style={{
                width: 30, height: 30, borderRadius: "50%", flexShrink: 0,
                background: T.surface2, border: `1px solid ${T.borderDim}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 11, fontWeight: 700, color: T.muted,
              }}>
                {name.split(" ").map(n => n[0]).join("")}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 12, fontWeight: 600, color: T.text }}>{name}</p>
                <p style={{ fontSize: 10, color: T.muted }}>{todayEvts.length} event{todayEvts.length !== 1 ? "s" : ""} today</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: busy ? T.yellow : T.green }} />
                <p style={{ fontSize: 10, color: busy ? T.yellow : T.green }}>{busy ? "Busy" : "Free"}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div style={{ background: T.surface, border: `1px solid ${T.borderDim}`, borderRadius: 14, padding: "16px 18px" }}>
        <p style={{ fontSize: 11, fontWeight: 600, color: T.muted, marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.05em" }}>Event Types</p>
        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "1fr",
          gap: 7,
        }}>
          {Object.entries(EVENT_TYPES).filter(([k]) => k !== "Conflict").map(([type, cfg]) => {
            const IconComp = cfg.icon;
            return (
              <div key={type} style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <div style={{
                  width: 22, height: 22, borderRadius: 5,
                  background: cfg.dim, border: `1px solid ${cfg.color}28`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0,
                }}>
                  <IconComp size={11} color={cfg.color} />
                </div>
                <p style={{ fontSize: 11, color: T.muted }}>{type}</p>
                <div style={{ marginLeft: "auto", width: 16, height: 2, background: cfg.color, borderRadius: 2 }} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── FILTER DRAWER (mobile) ───────────────────────────────────────────────────
function FilterDrawer({ open, onClose, filterType, filterStaff, filterStatus, searchQ, setFilterType, setFilterStaff, setFilterStatus, setSearchQ }) {
  const { T } = useTheme();
  const EVENT_TYPES = getEventTypes(T);
  const STATUS_CONFIG = getStatusConfig(T);
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 180 }}
            onClick={onClose}
          />
          <motion.div
            initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "fixed", left: 0, right: 0, bottom: 0,
              background: T.surface, borderRadius: "20px 20px 0 0",
              borderTop: `1px solid ${T.borderDim}`,
              zIndex: 190, padding: "0 0 32px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "center", padding: "12px 0 4px" }}>
              <div style={{ width: 36, height: 4, borderRadius: 2, background: T.borderDim }} />
            </div>
            <div style={{ padding: "8px 20px 16px", borderBottom: `1px solid ${T.borderDim}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <p style={{ fontSize: 15, fontWeight: 700, color: T.text }}>Filters</p>
              <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
                <X size={18} color={T.muted} />
              </button>
            </div>
            <div style={{ padding: "20px 20px", display: "flex", flexDirection: "column", gap: 16 }}>
              {/* Search */}
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label style={{ fontSize: 11, color: T.muted, fontWeight: 500 }}>Search</label>
                <div style={{ position: "relative" }}>
                  <Search size={12} color={T.muted} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)" }} />
                  <input placeholder="Search events…" value={searchQ} onChange={e => setSearchQ(e.target.value)} style={{
                    width: "100%", padding: "10px 12px 10px 30px",
                    background: T.surface2, border: `1px solid ${T.borderDim}`,
                    borderRadius: 9, color: T.text, fontSize: 13, outline: "none", fontFamily: "inherit",
                  }} />
                </div>
              </div>
              {[
                { label: "Event Type", val: filterType, opts: ["All", ...Object.keys(EVENT_TYPES).filter(k => k !== "Conflict")], setter: setFilterType },
                { label: "Staff", val: filterStaff, opts: STAFF, setter: setFilterStaff },
                { label: "Status", val: filterStatus, opts: ["All", ...Object.keys(STATUS_CONFIG)], setter: setFilterStatus },
              ].map(f => (
                <div key={f.label} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <label style={{ fontSize: 11, color: T.muted, fontWeight: 500 }}>{f.label}</label>
                  <select value={f.val} onChange={e => f.setter(e.target.value)} style={{
                    padding: "10px 12px", borderRadius: 9, fontSize: 13, fontWeight: 500,
                    background: T.surface2, border: `1px solid ${T.borderDim}`,
                    color: T.text, outline: "none", fontFamily: "inherit", width: "100%",
                  }}>
                    {f.opts.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              ))}
              <button onClick={onClose} style={{
                padding: "12px", borderRadius: 10, background: T.gold, border: "none",
                fontSize: 13, fontWeight: 700, color: "#0d0d10", cursor: "pointer", marginTop: 4,
              }}>Apply Filters</button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function WheelzySchedule() {
  const { T } = useTheme();
  const EVENT_TYPES = getEventTypes(T);
  const STATUS_CONFIG = getStatusConfig(T);
  const navBtnStyle = {
    display: "flex", alignItems: "center", justifyContent: "center",
    width: 30, height: 30, borderRadius: 7, cursor: "pointer",
    background: T.iconBg, border: `1px solid ${T.iconBorder}`,
    transition: "all 0.15s",
  };
  const { isMobile, isTablet, width } = useBreakpoint();
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [view, setView] = useState("week");
  const [weekOffset, setWeekOffset] = useState(0);
  const [dayOffset, setDayOffset] = useState(0);
  const [selectedEv, setSelectedEv] = useState(null);
  const [modalEv, setModalEv] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [filterType, setFilterType] = useState("All");
  const [filterStaff, setFilterStaff] = useState("All Staff");
  const [filterStatus, setFilterStatus] = useState("All");
  const [searchQ, setSearchQ] = useState("");
  const [showSidebar, setShowSidebar] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  // On mobile, default to timeline view
  useEffect(() => {
    if (isMobile) setView("timeline");
  }, [isMobile]);

  // compute week start (Monday)
  const weekStart = (() => {
    const d = new Date(TODAY);
    const dow = d.getDay();
    const diff = dow === 0 ? -6 : 1 - dow;
    d.setDate(d.getDate() + diff + weekOffset * 7);
    d.setHours(0, 0, 0, 0);
    return d;
  })();

  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 6);

  // current day (mobile day view)
  const currentDay = (() => {
    const d = new Date(TODAY);
    d.setDate(d.getDate() + dayOffset);
    d.setHours(0, 0, 0, 0);
    return d;
  })();

  // filtered events
  const filtered = events.filter(ev => {
    if (filterType !== "All" && ev.type !== filterType) return false;
    if (filterStaff !== "All Staff" && ev.staff !== filterStaff) return false;
    if (filterStatus !== "All" && ev.status !== filterStatus) return false;
    if (searchQ && !ev.title.toLowerCase().includes(searchQ.toLowerCase()) &&
                   !ev.customer.toLowerCase().includes(searchQ.toLowerCase())) return false;
    return true;
  });

  const weekEvents = filtered.filter(ev => ev.start >= weekStart && ev.start <= weekEnd);

  const todayCount     = events.filter(ev => isSameDay(ev.start, new Date())).length;
  const upcomingCount  = events.filter(ev => ev.start > new Date() && ev.status !== "Completed").length;
  const completedCount = events.filter(ev => ev.status === "Completed").length;
  const conflictCount  = events.filter(ev => ev.status === "Conflict").length;

  const handleSave = (data) => {
    if (data.id) {
      setEvents(evs => evs.map(e => e.id === data.id ? { ...e, ...data } : e));
    } else {
      setEvents(evs => [...evs, { ...data, id: Date.now() }]);
    }
    setShowModal(false);
    setModalEv(null);
  };

  const handleEdit = (ev) => {
    setSelectedEv(null);
    setModalEv(ev);
    setShowModal(true);
  };

  const handleDelete = (ev) => {
    setEvents(evs => evs.filter(e => e.id !== ev.id));
    setSelectedEv(null);
  };

  const handleStatusChange = (ev, status) => {
    setEvents(evs => evs.map(e => e.id === ev.id ? { ...e, status } : e));
    setSelectedEv(prev => prev?.id === ev.id ? { ...prev, status } : prev);
  };

  const weekLabel = (() => {
    if (isMobile) {
      return currentDay.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
    }
    const opts = { month: "short", day: "numeric" };
    return `${weekStart.toLocaleDateString("en-US", opts)} – ${weekEnd.toLocaleDateString("en-US", opts)}, ${weekEnd.getFullYear()}`;
  })();

  // How many columns for tablet 3-day view
  const calColumns = isTablet ? 3 : 7;

  // Active filter count
  const activeFilters = [filterType !== "All", filterStaff !== "All Staff", filterStatus !== "All", searchQ !== ""].filter(Boolean).length;

  return (
    <div style={{
      minHeight: "100vh", background: T.bg, color: T.text,
      fontFamily: "'Inter', 'Geist', system-ui, sans-serif",
      paddingBottom: isMobile ? 80 : 60,
    }}>
      {/* ── HEADER ─────────────────────────────────────────────────────────── */}
      <header style={{
         zIndex:1,
        background: T.headerBg, backdropFilter: "blur(14px)",
        borderBottom: `1px solid ${T.borderDim}`,
        padding: "0 16px",
      }}>
        <div style={{
          maxWidth: 1400, margin: "0 auto",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          gap: 12, padding: "12px 0",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8, flexShrink: 0,
              background: `linear-gradient(135deg, ${T.gold}, ${T.goldLight})`,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Calendar size={16} color="#0d0d10" />
            </div>
            <div>
              <p style={{ fontSize: isMobile ? 13 : 14, fontWeight: 700, color: T.text, letterSpacing: "-0.3px" }}>
                {isMobile ? "Schedule" : "Schedule Manager"}
              </p>
              {!isMobile && <p style={{ fontSize: 10, color: T.muted }}>Appointments, deliveries, and test drives</p>}
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {!isMobile && <IconBtn icon={RefreshCw} label="Sync Calendar" onClick={() => {}} />}
            {isMobile ? (
              <button onClick={() => { setModalEv(null); setShowModal(true); }} style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                width: 36, height: 36, borderRadius: 9, cursor: "pointer",
                background: T.gold, border: "none",
              }}>
                <Plus size={16} color="#0d0d10" />
              </button>
            ) : (
              <IconBtn icon={Plus} label="New Event" gold onClick={() => { setModalEv(null); setShowModal(true); }} />
            )}
            {/* Sidebar toggle for tablet */}
            {isTablet && (
              <button onClick={() => setShowSidebar(s => !s)} style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                width: 36, height: 36, borderRadius: 9, cursor: "pointer",
                background: showSidebar ? T.goldDim : T.iconBg,
                border: `1px solid ${showSidebar ? T.gold : T.iconBorder}`,
              }}>
                <Menu size={14} color={showSidebar ? T.gold : T.text} />
              </button>
            )}
          </div>
        </div>
      </header>

      <div style={{ maxWidth: 1400, margin: "0 auto", padding: isMobile ? "16px 12px 0" : "24px 16px 0" }}>

        {/* ── KPI STATS ────────────────────────────────────────────────────── */}
        <motion.div {...fadeUp(0)}>
          <div style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(auto-fit, minmax(160px, 1fr))",
            gap: isMobile ? 8 : 12, marginBottom: isMobile ? 14 : 20,
          }}>
            <StatCard label="Today's Events" value={todayCount} color={T.blue} icon={Calendar} />
            <StatCard label="Upcoming" value={upcomingCount} color={T.gold} icon={Clock} />
            <StatCard label="Completed" value={completedCount} color={T.green} icon={Check} />
            <StatCard label="Conflicts" value={conflictCount} color={T.danger} icon={AlertTriangle} />
          </div>
        </motion.div>

        {/* ── FILTER BAR ───────────────────────────────────────────────────── */}
        <motion.div {...fadeUp(0.06)}>
          <div style={{
            display: "flex", alignItems: "center", gap: 8, flexWrap: "nowrap",
            padding: "10px 12px", background: T.surface,
            border: `1px solid ${T.borderDim}`, borderRadius: 12, marginBottom: 16,
            overflowX: "auto",
          }}>
            {/* Mobile: filter button */}
            {isMobile ? (
              <>
                <button onClick={() => setShowFilters(true)} style={{
                  display: "flex", alignItems: "center", gap: 6,
                  padding: "6px 12px", borderRadius: 8, cursor: "pointer",
                  background: activeFilters > 0 ? T.goldDim : T.surface2,
                  border: `1px solid ${activeFilters > 0 ? T.gold : T.borderDim}`,
                  fontSize: 12, fontWeight: 600, color: activeFilters > 0 ? T.gold : T.text,
                  whiteSpace: "nowrap", flexShrink: 0,
                }}>
                  <Filter size={11} />
                  Filters {activeFilters > 0 ? `(${activeFilters})` : ""}
                </button>
                {searchQ && (
                  <div style={{ display: "flex", alignItems: "center", gap: 6, background: T.surface2, border: `1px solid ${T.borderDim}`, borderRadius: 7, padding: "4px 8px 4px 10px", flexShrink: 0 }}>
                    <p style={{ fontSize: 11, color: T.muted }}>{searchQ}</p>
                    <button onClick={() => setSearchQ("")} style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex" }}>
                      <X size={10} color={T.muted} />
                    </button>
                  </div>
                )}
                {/* view toggle */}
                <div style={{ marginLeft: "auto", display: "flex", gap: 3, background: T.surface2, border: `1px solid ${T.borderDim}`, borderRadius: 8, padding: 3, flexShrink: 0 }}>
                  {[{ key: "timeline", label: "List" }, { key: "week", label: "Day" }].map(v => (
                    <button key={v.key} onClick={() => setView(v.key)} style={{
                      padding: "4px 10px", borderRadius: 6, fontSize: 11, fontWeight: 600,
                      cursor: "pointer", border: "none", transition: "all 0.15s",
                      background: view === v.key ? T.gold : "transparent",
                      color: view === v.key ? "#0d0d10" : T.muted,
                    }}>{v.label}</button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <Filter size={12} color={T.muted} style={{ flexShrink: 0 }} />
                {/* search */}
                <div style={{ position: "relative", flex: "1 1 160px", maxWidth: 220 }}>
                  <Search size={11} color={T.muted} style={{ position: "absolute", left: 9, top: "50%", transform: "translateY(-50%)" }} />
                  <input
                    placeholder="Search events…" value={searchQ}
                    onChange={e => setSearchQ(e.target.value)}
                    style={{
                      width: "100%", padding: "5px 10px 5px 26px",
                      background: T.surface2, border: `1px solid ${T.borderDim}`,
                      borderRadius: 7, color: T.text, fontSize: 12, outline: "none", fontFamily: "inherit",
                    }}
                  />
                </div>
                {[
                  { label: filterType, opts: ["All", ...Object.keys(EVENT_TYPES).filter(k => k !== "Conflict")], set: setFilterType },
                  { label: filterStaff, opts: STAFF, set: setFilterStaff },
                  { label: filterStatus, opts: ["All", ...Object.keys(STATUS_CONFIG)], set: setFilterStatus },
                ].map((f, i) => (
                  <div key={i} style={{ position: "relative", flexShrink: 0 }}>
                    <select value={f.label} onChange={e => f.set(e.target.value)} style={{
                      appearance: "none", padding: "5px 24px 5px 10px",
                      borderRadius: 7, fontSize: 12, fontWeight: 500,
                      background: T.surface2, border: `1px solid ${T.borderDim}`,
                      color: T.text, cursor: "pointer", outline: "none", fontFamily: "inherit",
                    }}>
                      {f.opts.map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                    <ChevronDown size={10} color={T.muted} style={{ position: "absolute", right: 7, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                  </div>
                ))}
                {/* view toggle */}
                <div style={{ marginLeft: "auto", display: "flex", gap: 4, background: T.surface2, border: `1px solid ${T.borderDim}`, borderRadius: 8, padding: 3, flexShrink: 0 }}>
                  {[{ key: "week", label: "Week" }, { key: "timeline", label: "Timeline" }].map(v => (
                    <button key={v.key} onClick={() => setView(v.key)} style={{
                      padding: "4px 12px", borderRadius: 6, fontSize: 11, fontWeight: 600,
                      cursor: "pointer", border: "none", transition: "all 0.15s",
                      background: view === v.key ? T.gold : "transparent",
                      color: view === v.key ? "#0d0d10" : T.muted,
                    }}>{v.label}</button>
                  ))}
                </div>
              </>
            )}
          </div>
        </motion.div>

        {/* ── MAIN CONTENT ─────────────────────────────────────────────────── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : isTablet ? (showSidebar ? "1fr 260px" : "1fr") : "1fr 300px",
          gap: 18, alignItems: "start",
        }}>

          {/* LEFT: calendar / timeline */}
          <div>
            <motion.div {...fadeUp(0.1)}>
              <div style={{
                background: T.surface, border: `1px solid ${T.borderDim}`,
                borderRadius: 14, overflow: "hidden",
              }}>
                {/* calendar nav */}
                <div style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "14px 16px", borderBottom: `1px solid ${T.borderDim}`,
                }}>
                  <p style={{ fontSize: isMobile ? 12 : 13, fontWeight: 700, color: T.text, flex: 1, minWidth: 0 }}>
                    {weekLabel}
                  </p>
                  <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                    <button
                      onClick={() => isMobile ? setDayOffset(d => d-1) : setWeekOffset(w => w-1)}
                      style={navBtnStyle}
                    >
                      <ChevronLeft size={14} color={T.text} />
                    </button>
                    <button
                      onClick={() => { setWeekOffset(0); setDayOffset(0); }}
                      style={{ ...navBtnStyle, fontSize: 11, padding: "4px 10px", color: T.text, fontFamily: "inherit" }}
                    >
                      Today
                    </button>
                    <button
                      onClick={() => isMobile ? setDayOffset(d => d+1) : setWeekOffset(w => w+1)}
                      style={navBtnStyle}
                    >
                      <ChevronRight size={14} color={T.text} />
                    </button>
                  </div>
                </div>

                {/* calendar body */}
                <div style={{ padding: view === "week" ? 0 : (isMobile ? 12 : 20) }}>
                  <AnimatePresence mode="wait">
                    {view === "week" ? (
                      <motion.div key="week" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        {isMobile ? (
                          <DayCalendar day={currentDay} events={filtered} onEventClick={setSelectedEv} />
                        ) : (
                          <WeekCalendar
                            weekStart={isTablet ? currentDay : weekStart}
                            events={isTablet ? filtered : weekEvents}
                            onEventClick={setSelectedEv}
                            columns={isTablet ? calColumns : 7}
                          />
                        )}
                      </motion.div>
                    ) : (
                      <motion.div key="timeline" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                          {filtered
                            .filter(ev => isMobile ? true : (ev.start >= weekStart && ev.start <= weekEnd))
                            .sort((a, b) => a.start - b.start)
                            .map((ev, i) => (
                              <motion.div key={ev.id} {...fadeUp(i * 0.04)}>
                                {isMobile ? (
                                  <TimelineBlock event={ev} onClick={setSelectedEv} />
                                ) : (
                                  <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                                    <div style={{ textAlign: "right", width: 52, flexShrink: 0, paddingTop: 14 }}>
                                      <p style={{ fontSize: 9, color: T.muted }}>{fmtDate(ev.start)}</p>
                                      <p style={{ fontSize: 10, color: T.muted, marginTop: 2 }}>{fmtTime(ev.start)}</p>
                                    </div>
                                    <div style={{ flex: 1 }}>
                                      <TimelineBlock event={ev} onClick={setSelectedEv} />
                                    </div>
                                  </div>
                                )}
                              </motion.div>
                            ))}
                          {filtered.filter(ev => isMobile ? true : (ev.start >= weekStart && ev.start <= weekEnd)).length === 0 && (
                            <p style={{ fontSize: 12, color: T.muted, textAlign: "center", padding: "30px 0" }}>No events found</p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDEBAR (desktop always, tablet toggled, mobile hidden) */}
          {!isMobile && (
            <AnimatePresence>
              {(!isTablet || showSidebar) && (
                <motion.div
                  key="sidebar"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.25 }}
                >
                  <SidebarPanel events={events} onSelectEvent={setSelectedEv} isMobile={false} />
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>

        {/* Mobile sidebar as bottom section */}
        {isMobile && (
          <motion.div {...fadeUp(0.2)} style={{ marginTop: 16 }}>
            <SidebarPanel events={events} onSelectEvent={setSelectedEv} isMobile={true} />
          </motion.div>
        )}
      </div>

      {/* ── MOBILE BOTTOM FAB ────────────────────────────────────────────────── */}
      {isMobile && (
        <div style={{
          position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)",
          display: "flex", gap: 10, zIndex: 90,
          background: T.surface, border: `1px solid ${T.borderDim}`,
          borderRadius: 100, padding: "8px 12px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
        }}>
          <button onClick={() => { setView("timeline"); }} style={{
            padding: "8px 16px", borderRadius: 20, fontSize: 12, fontWeight: 600,
            background: view === "timeline" ? T.gold : "transparent",
            color: view === "timeline" ? "#0d0d10" : T.muted,
            border: "none", cursor: "pointer",
          }}>List</button>
          <button onClick={() => { setView("week"); }} style={{
            padding: "8px 16px", borderRadius: 20, fontSize: 12, fontWeight: 600,
            background: view === "week" ? T.gold : "transparent",
            color: view === "week" ? "#0d0d10" : T.muted,
            border: "none", cursor: "pointer",
          }}>Day</button>
        </div>
      )}

      {/* ── EVENT DRAWER ─────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {selectedEv && (
          <EventDrawer
            event={selectedEv}
            onClose={() => setSelectedEv(null)}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
          />
        )}
      </AnimatePresence>

      {/* ── EVENT MODAL ──────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {showModal && (
          <EventModal
            initial={modalEv}
            events={events}
            onClose={() => { setShowModal(false); setModalEv(null); }}
            onSave={handleSave}
          />
        )}
      </AnimatePresence>

      {/* ── FILTER DRAWER (mobile) ────────────────────────────────────────────── */}
      <FilterDrawer
        open={showFilters}
        onClose={() => setShowFilters(false)}
        filterType={filterType} filterStaff={filterStaff} filterStatus={filterStatus} searchQ={searchQ}
        setFilterType={setFilterType} setFilterStaff={setFilterStaff} setFilterStatus={setFilterStatus} setSearchQ={setSearchQ}
      />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: ${T.bg}; }
        select option { background: ${T.dropBg}; }
        input[type="date"]::-webkit-calendar-picker-indicator,
        input[type="time"]::-webkit-calendar-picker-indicator { filter: invert(0.5); }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${T.borderDim}; border-radius: 4px; }
        @media (max-width: 640px) {
          input, select, textarea { font-size: 16px !important; }
        }
      `}</style>
    </div>
  );
}