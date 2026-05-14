"use client"
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../lib/ThemeContext";
import {
  User, Building2, Bell, Palette, Shield, CreditCard,
  Plug, Settings2, Search, Save, Check, Camera, Eye,
  EyeOff, Smartphone, Monitor, Sun, Moon, ChevronRight,
  Slack, MapPin, Phone, Globe, Clock, DollarSign,
  AlertTriangle, X, Plus, Trash2, ExternalLink, Zap,
  Activity, LogOut, Key, Lock, Mail, MessageSquare,
  TrendingUp, FileText, BarChart2, Layers, ChevronDown,
  Keyboard, Laptop, Wifi, RefreshCw, Link2
} from "lucide-react";

// ─── Sidebar nav items ────────────────────────────────────────────────────────
const NAV = [
  { id: "profile",       label: "Profile",       icon: User },
  { id: "company",       label: "Company",       icon: Building2 },
  { id: "appearance",    label: "Appearance",    icon: Palette },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security",      label: "Security",      icon: Shield },
  { id: "billing",       label: "Billing",       icon: CreditCard },
  { id: "integrations",  label: "Integrations",  icon: Plug },
  { id: "preferences",   label: "Preferences",   icon: Settings2 },
];

// ─── Reusable primitives ──────────────────────────────────────────────────────
const Toggle = ({ value, onChange, c }) => (
  <button
    onClick={() => onChange(!value)}
    style={{
      width: 44, height: 24, borderRadius: 12,
      background: value ? c.gold : c.borderDim,
      border: `1.5px solid ${value ? c.gold : c.border}`,
      position: "relative", cursor: "pointer",
      transition: "background 0.25s, border 0.25s", flexShrink: 0,
    }}
  >
    <motion.span
      animate={{ x: value ? 21 : 2 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      style={{
        position: "absolute", top: 2, width: 16, height: 16,
        borderRadius: "50%", background: value ? "#fff" : c.muted,
        display: "block",
      }}
    />
  </button>
);

const Input = ({ label, value, onChange, type = "text", placeholder, c, icon: Icon, rows }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
    {label && <label style={{ fontSize: 12, fontWeight: 500, color: c.muted, letterSpacing: "0.04em", textTransform: "uppercase" }}>{label}</label>}
    <div style={{ position: "relative" }}>
      {Icon && <Icon size={15} style={{ position: "absolute", left: 12, top: rows ? 14 : "50%", transform: rows ? "none" : "translateY(-50%)", color: c.iconDim, pointerEvents: "none" }} />}
      {rows ? (
        <textarea
          rows={rows} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
          style={{
            width: "100%", padding: `12px ${Icon ? 36 : 14}px`, borderRadius: 10,
            background: c.surface2, border: `1.5px solid ${c.borderDim}`,
            color: c.text, fontSize: 14, fontFamily: "inherit", resize: "vertical",
            outline: "none", transition: "border 0.2s", lineHeight: 1.6, boxSizing: "border-box",
          }}
          onFocus={e => e.target.style.borderColor = c.gold}
          onBlur={e => e.target.style.borderColor = c.borderDim}
        />
      ) : (
        <input
          type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
          style={{
            width: "100%", padding: `11px ${Icon ? 36 : 14}px`, borderRadius: 10,
            background: c.surface2, border: `1.5px solid ${c.borderDim}`,
            color: c.text, fontSize: 14, fontFamily: "inherit",
            outline: "none", transition: "border 0.2s", boxSizing: "border-box",
          }}
          onFocus={e => e.target.style.borderColor = c.gold}
          onBlur={e => e.target.style.borderColor = c.borderDim}
        />
      )}
    </div>
  </div>
);

const Card = ({ children, c, style = {} }) => (
  <div style={{
    background: c.surface, border: `1.5px solid ${c.borderDim}`,
    borderRadius: 14, padding: "22px 24px", ...style,
  }}>
    {children}
  </div>
);

const SectionTitle = ({ title, subtitle, c }) => (
  <div style={{ marginBottom: 24 }}>
    <h2 style={{ fontSize: 18, fontWeight: 600, color: c.text, margin: 0 }}>{title}</h2>
    {subtitle && <p style={{ fontSize: 13, color: c.muted, margin: "4px 0 0" }}>{subtitle}</p>}
  </div>
);

const NotifRow = ({ label, sub, value, onChange, c }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 0", borderBottom: `1px solid ${c.borderDim}` }}>
    <div>
      <div style={{ fontSize: 14, fontWeight: 500, color: c.text }}>{label}</div>
      {sub && <div style={{ fontSize: 12, color: c.muted, marginTop: 2 }}>{sub}</div>}
    </div>
    <Toggle value={value} onChange={onChange} c={c} />
  </div>
);

// ─── Sections ─────────────────────────────────────────────────────────────────
const ProfileSection = ({ c }) => {
  const [name, setName] = useState("moazzam pasha");
  const [email, setEmail] = useState("moazzam@wheelzy.com");
  const [phone, setPhone] = useState("+92 3000000000");
  const [role, setRole] = useState("Fleet Operations Manager");
  const [bio, setBio] = useState("Overseeing vehicle logistics, driver coordination, and route optimization across the Western corridor.");

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <SectionTitle title="Profile" subtitle="Manage your personal information and public-facing details." c={c} />
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {/* Avatar */}
        <Card c={c}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
            <div style={{ position: "relative" }}>
              <div style={{
                width: 72, height: 72, borderRadius: "50%",
                background: `linear-gradient(135deg, ${c.gold}33, ${c.gold}66)`,
                border: `2px solid ${c.border}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 26, fontWeight: 700, color: c.gold, flexShrink: 0,
              }}>MD</div>
              <button style={{
                position: "absolute", bottom: 0, right: 0,
                width: 26, height: 26, borderRadius: "50%",
                background: c.gold, border: "none", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}><Camera size={12} color="#fff" /></button>
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600, color: c.text }}>{name}</div>
              <div style={{ fontSize: 13, color: c.muted, marginTop: 2 }}>{email}</div>
              <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                <button style={{ fontSize: 12, padding: "6px 14px", borderRadius: 8, background: c.goldDim, border: `1px solid ${c.border}`, color: c.gold, cursor: "pointer", fontFamily: "inherit" }}>Upload Photo</button>
                <button style={{ fontSize: 12, padding: "6px 14px", borderRadius: 8, background: "transparent", border: `1px solid ${c.borderDim}`, color: c.muted, cursor: "pointer", fontFamily: "inherit" }}>Remove</button>
              </div>
            </div>
          </div>
        </Card>

        <Card c={c}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
            <Input label="Full Name" value={name} onChange={setName} c={c} icon={User} />
            <Input label="Email Address" value={email} onChange={setEmail} type="email" c={c} icon={Mail} />
            <Input label="Phone Number" value={phone} onChange={setPhone} c={c} icon={Phone} />
            <Input label="Role / Title" value={role} onChange={setRole} c={c} />
          </div>
          <div style={{ marginTop: 16 }}>
            <Input label="Bio" value={bio} onChange={setBio} rows={3} c={c} placeholder="Tell your team a bit about yourself..." />
          </div>
        </Card>
      </div>
    </motion.div>
  );
};

const CompanySection = ({ c }) => {
  const [company, setCompany] = useState("Wheelzy Logistics Inc.");
  const [website, setWebsite] = useState("https://wheelzy.com");
  const [address, setAddress] = useState("4820 Cargo Blvd, Houston, TX 77001");
  const [timezone, setTimezone] = useState("America/Chicago");
  const [currency, setCurrency] = useState("USD");

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <SectionTitle title="Company" subtitle="Your organization details and regional settings." c={c} />
      <Card c={c}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
          <Input label="Company Name" value={company} onChange={setCompany} c={c} icon={Building2} />
          <Input label="Website" value={website} onChange={setWebsite} c={c} icon={Globe} />
          <Input label="Timezone" value={timezone} onChange={setTimezone} c={c} icon={Clock} />
          <Input label="Currency" value={currency} onChange={setCurrency} c={c} icon={DollarSign} />
        </div>
        <div style={{ marginTop: 16 }}>
          <Input label="Business Address" value={address} onChange={setAddress} c={c} icon={MapPin} />
        </div>
      </Card>
    </motion.div>
  );
};

const AppearanceSection = ({ c, themeMode, setThemeMode, compact, setCompact, sidebarCollapsed, setSidebarCollapsed }) => {
  const modes = [
    { id: "dark", label: "Dark", icon: Moon, desc: "Low-light interface" },
    { id: "light", label: "Light", icon: Sun, desc: "Bright & clean" },
    { id: "system", label: "System", icon: Monitor, desc: "Follows your OS" },
  ];
  const accents = ["#c9a84c", "#60a5fa", "#4ade80", "#e05252", "#a78bfa", "#fb923c"];
  const [accent, setAccent] = useState("#c9a84c");

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <SectionTitle title="Appearance" subtitle="Customize how the dashboard looks and feels." c={c} />
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Card c={c}>
          <div style={{ fontSize: 13, fontWeight: 500, color: c.muted, letterSpacing: "0.04em", textTransform: "uppercase", marginBottom: 14 }}>Theme Mode</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
            {modes.map(m => {
              const Icon = m.icon;
              const active = themeMode === m.id;
              return (
                <motion.button key={m.id} onClick={() => setThemeMode(m.id)}
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  style={{
                    padding: "16px 12px", borderRadius: 12, cursor: "pointer",
                    background: active ? c.goldDim : c.surface2,
                    border: `1.5px solid ${active ? c.gold : c.borderDim}`,
                    display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
                    fontFamily: "inherit",
                  }}>
                  <Icon size={20} color={active ? c.gold : c.iconDim} />
                  <div style={{ fontSize: 13, fontWeight: 600, color: active ? c.gold : c.text }}>{m.label}</div>
                  <div style={{ fontSize: 11, color: c.muted }}>{m.desc}</div>
                </motion.button>
              );
            })}
          </div>
        </Card>

        <Card c={c}>
          <div style={{ fontSize: 13, fontWeight: 500, color: c.muted, letterSpacing: "0.04em", textTransform: "uppercase", marginBottom: 14 }}>Accent Color</div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {accents.map(a => (
              <button key={a} onClick={() => setAccent(a)}
                style={{
                  width: 32, height: 32, borderRadius: "50%", background: a, border: "none",
                  cursor: "pointer", position: "relative",
                  boxShadow: accent === a ? `0 0 0 3px ${c.bg}, 0 0 0 5px ${a}` : "none",
                  transition: "box-shadow 0.2s",
                }}
              />
            ))}
          </div>
        </Card>

        <Card c={c}>
          <NotifRow label="Compact Mode" sub="Reduce spacing for denser information display" value={compact} onChange={setCompact} c={c} />
          <NotifRow label="Collapse Sidebar by Default" sub="Start with a minimized navigation panel" value={sidebarCollapsed} onChange={setSidebarCollapsed} c={c} />
        </Card>
      </div>
    </motion.div>
  );
};

const NotificationsSection = ({ c }) => {
  const [notifs, setNotifs] = useState({
    email: true, sms: false, driver: true, route: true, weekly: true, marketing: false,
  });
  const toggle = k => setNotifs(p => ({ ...p, [k]: !p[k] }));
  const rows = [
    { k: "email",   label: "Email Notifications", sub: "Receive updates to your inbox" },
    { k: "sms",     label: "SMS Alerts",           sub: "Text messages for critical events" },
    { k: "driver",  label: "Driver Updates",       sub: "Status changes and check-ins" },
    { k: "route",   label: "Route Alerts",         sub: "Delays, detours, and ETA changes" },
    { k: "weekly",  label: "Weekly Reports",       sub: "Fleet summary every Monday morning" },
    { k: "marketing", label: "Marketing Emails",   sub: "Product updates and tips from Wheelzy" },
  ];
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <SectionTitle title="Notifications" subtitle="Control what you get notified about and how." c={c} />
      <Card c={c}>
        {rows.map((r, i) => (
          <div key={r.k} style={{ borderBottom: i < rows.length - 1 ? `1px solid ${c.borderDim}` : "none" }}>
            <NotifRow label={r.label} sub={r.sub} value={notifs[r.k]} onChange={() => toggle(r.k)} c={c} />
          </div>
        ))}
      </Card>
    </motion.div>
  );
};

const SecuritySection = ({ c }) => {
  const [showPass, setShowPass] = useState(false);
  const [twoFA, setTwoFA] = useState(true);
  const [current, setCurrent] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirm, setConfirm] = useState("");

  const sessions = [
    { device: "MacBook Pro", loc: "Houston, TX", last: "Active now", current: true },
    { device: "iPhone 15 Pro", loc: "Dallas, TX", last: "2 hours ago", current: false },
    { device: "Chrome / Windows", loc: "Austin, TX", last: "Yesterday", current: false },
  ];
  const activity = [
    { action: "Login", device: "MacBook Pro", time: "Today 9:14 AM", ok: true },
    { action: "Password Changed", device: "MacBook Pro", time: "3 days ago", ok: true },
    { action: "Failed Login", device: "Unknown", time: "5 days ago", ok: false },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <SectionTitle title="Security" subtitle="Manage your password, 2FA, and active sessions." c={c} />
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Card c={c}>
          <div style={{ fontSize: 14, fontWeight: 600, color: c.text, marginBottom: 16 }}>Change Password</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Input label="Current Password" value={current} onChange={setCurrent} type={showPass ? "text" : "password"} c={c} icon={Lock} />
            <Input label="New Password" value={newPass} onChange={setNewPass} type={showPass ? "text" : "password"} c={c} icon={Key} />
            <Input label="Confirm New Password" value={confirm} onChange={setConfirm} type={showPass ? "text" : "password"} c={c} icon={Key} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 14 }}>
            <button onClick={() => setShowPass(!showPass)} style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", color: c.muted, cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>
              {showPass ? <EyeOff size={14} /> : <Eye size={14} />} {showPass ? "Hide" : "Show"} passwords
            </button>
            <div style={{ flex: 1 }} />
            <button style={{ padding: "9px 20px", borderRadius: 9, background: c.gold, border: "none", color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Update Password</button>
          </div>
        </Card>

        <Card c={c} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ width: 42, height: 42, borderRadius: 10, background: twoFA ? c.greenDim : c.goldDim, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${twoFA ? c.green + "44" : c.border}` }}>
              <Smartphone size={18} color={twoFA ? c.green : c.gold} />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: c.text }}>Two-Factor Authentication</div>
              <div style={{ fontSize: 12, color: twoFA ? c.green : c.muted, marginTop: 2 }}>{twoFA ? "Enabled — Authenticator App" : "Not configured"}</div>
            </div>
          </div>
          <Toggle value={twoFA} onChange={setTwoFA} c={c} />
        </Card>

        <Card c={c}>
          <div style={{ fontSize: 14, fontWeight: 600, color: c.text, marginBottom: 14 }}>Active Sessions</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {sessions.map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 12px", borderRadius: 10, background: s.current ? c.goldDim : c.surface2, border: `1px solid ${s.current ? c.border : c.borderDim}` }}>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <Monitor size={15} color={s.current ? c.gold : c.iconDim} />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500, color: c.text }}>{s.device}</div>
                    <div style={{ fontSize: 12, color: c.muted }}>{s.loc} · {s.last}</div>
                  </div>
                </div>
                {s.current ? <span style={{ fontSize: 11, color: c.gold, background: c.goldDim, padding: "2px 8px", borderRadius: 6, border: `1px solid ${c.border}` }}>This device</span>
                  : <button style={{ fontSize: 12, color: c.danger, background: "none", border: "none", cursor: "pointer", fontFamily: "inherit" }}>Revoke</button>}
              </div>
            ))}
          </div>
        </Card>

        <Card c={c}>
          <div style={{ fontSize: 14, fontWeight: 600, color: c.text, marginBottom: 14 }}>Recent Login Activity</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {activity.map((a, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 0", borderBottom: i < activity.length - 1 ? `1px solid ${c.borderDim}` : "none" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: a.ok ? c.green : c.danger, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: 13, color: c.text, fontWeight: 500 }}>{a.action}</span>
                  <span style={{ fontSize: 12, color: c.muted }}> · {a.device}</span>
                </div>
                <div style={{ fontSize: 12, color: c.muted }}>{a.time}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </motion.div>
  );
};

const BillingSection = ({ c }) => {
  const invoices = [
    { id: "INV-2284", date: "Apr 1, 2025", amount: "$149.00", status: "Paid" },
    { id: "INV-2201", date: "Mar 1, 2025", amount: "$149.00", status: "Paid" },
    { id: "INV-2118", date: "Feb 1, 2025", amount: "$149.00", status: "Paid" },
  ];
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <SectionTitle title="Billing" subtitle="Manage your plan, usage, and payment information." c={c} />
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Card c={c}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
            <div>
              <div style={{ fontSize: 12, color: c.muted, fontWeight: 500, letterSpacing: "0.04em", textTransform: "uppercase" }}>Current Plan</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: c.gold, marginTop: 6 }}>Pro Fleet</div>
              <div style={{ fontSize: 13, color: c.muted, marginTop: 4 }}>Renews May 1, 2026 · $149/mo</div>
            </div>
            <button style={{ padding: "9px 18px", borderRadius: 9, background: c.goldDim, border: `1px solid ${c.border}`, color: c.gold, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Upgrade Plan</button>
          </div>
          <div style={{ marginTop: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 12, color: c.muted }}>Vehicles Used</span>
              <span style={{ fontSize: 12, color: c.text, fontWeight: 500 }}>38 / 50</span>
            </div>
            <div style={{ height: 6, borderRadius: 4, background: c.surface2, overflow: "hidden" }}>
              <motion.div initial={{ width: 0 }} animate={{ width: "76%" }} transition={{ delay: 0.3, duration: 0.8 }} style={{ height: "100%", background: c.gold, borderRadius: 4 }} />
            </div>
          </div>
        </Card>

        <Card c={c} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ width: 42, height: 42, borderRadius: 10, background: c.blueDim, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${c.blue}33` }}>
              <CreditCard size={18} color={c.blue} />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: c.text }}>Visa ending in 4821</div>
              <div style={{ fontSize: 12, color: c.muted, marginTop: 2 }}>Expires 09/27 · Default</div>
            </div>
          </div>
          <button style={{ fontSize: 13, color: c.gold, background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", fontWeight: 500 }}>Update</button>
        </Card>

        <Card c={c}>
          <div style={{ fontSize: 14, fontWeight: 600, color: c.text, marginBottom: 14 }}>Recent Invoices</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {invoices.map((inv, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: i < invoices.length - 1 ? `1px solid ${c.borderDim}` : "none" }}>
                <FileText size={14} color={c.iconDim} />
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: 13, color: c.text, fontWeight: 500 }}>{inv.id}</span>
                  <span style={{ fontSize: 12, color: c.muted }}> · {inv.date}</span>
                </div>
                <span style={{ fontSize: 13, color: c.text, fontWeight: 500 }}>{inv.amount}</span>
                <span style={{ fontSize: 11, color: c.green, background: c.greenDim, padding: "2px 8px", borderRadius: 6 }}>{inv.status}</span>
                <ExternalLink size={13} color={c.iconDim} style={{ cursor: "pointer" }} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </motion.div>
  );
};

const IntegrationsSection = ({ c }) => {
  const [connected, setConnected] = useState({ slack: true, stripe: true, maps: false, twilio: false });
  const integrations = [
    { id: "slack",  name: "Slack",        desc: "Driver alerts and route updates in your workspace.", color: "#E01E5A", icon: "SL" },
    { id: "stripe", name: "Stripe",       desc: "Process payments and manage billing automatically.",  color: "#635BFF", icon: "ST" },
    { id: "maps",   name: "Google Maps",  desc: "Real-time routing, geocoding, and ETA calculation.",  color: "#4285F4", icon: "GM" },
    { id: "twilio", name: "Twilio",       desc: "SMS notifications for drivers and customers.",         color: "#F22F46", icon: "TW" },
  ];
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <SectionTitle title="Integrations" subtitle="Connect Wheelzy with your favorite tools and services." c={c} />
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {integrations.map((item, idx) => {
          const on = connected[item.id];
          return (
            <motion.div key={item.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.07 }}>
              <Card c={c} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
                <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                  <div style={{ width: 42, height: 42, borderRadius: 10, background: item.color + "22", display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${item.color}44`, fontSize: 12, fontWeight: 700, color: item.color }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: c.text, display: "flex", alignItems: "center", gap: 8 }}>
                      {item.name}
                      {on && <span style={{ fontSize: 10, color: c.green, background: c.greenDim, padding: "1px 7px", borderRadius: 5 }}>Connected</span>}
                    </div>
                    <div style={{ fontSize: 12, color: c.muted, marginTop: 3 }}>{item.desc}</div>
                  </div>
                </div>
                <button onClick={() => setConnected(p => ({ ...p, [item.id]: !p[item.id] }))}
                  style={{
                    padding: "8px 18px", borderRadius: 9, cursor: "pointer", fontFamily: "inherit",
                    background: on ? c.dangerDim : c.goldDim,
                    border: `1px solid ${on ? c.danger + "44" : c.border}`,
                    color: on ? c.danger : c.gold, fontSize: 13, fontWeight: 600,
                  }}>
                  {on ? "Disconnect" : "Connect"}
                </button>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

const PreferencesSection = ({ c }) => {
  const [prefs, setPrefs] = useState({ animations: true, sounds: false, autoSave: true, beta: false });
  const toggle = k => setPrefs(p => ({ ...p, [k]: !p[k] }));
  const shortcuts = [
    { keys: ["⌘", "K"], label: "Command Palette" },
    { keys: ["⌘", "S"], label: "Save Changes" },
    { keys: ["⌘", "/"], label: "Toggle Sidebar" },
    { keys: ["⌘", "?"], label: "Show Shortcuts" },
  ];
  const devices = [
    { name: "MacBook Pro 16\"", type: "desktop", last: "Active now" },
    { name: "iPhone 15 Pro",    type: "mobile",  last: "2 hrs ago" },
  ];
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <SectionTitle title="Preferences" subtitle="Fine-tune your Wheelzy experience." c={c} />
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Card c={c}>
          <div style={{ fontSize: 14, fontWeight: 600, color: c.text, marginBottom: 14 }}>General</div>
          {Object.entries({ animations: ["UI Animations", "Smooth transitions and motion effects"], sounds: ["Sound Effects", "Audio feedback for key actions"], autoSave: ["Auto-Save", "Automatically save changes as you type"], beta: ["Beta Features", "Access experimental features early"] }).map(([k, [l, s]], i, arr) => (
            <div key={k} style={{ borderBottom: i < arr.length - 1 ? `1px solid ${c.borderDim}` : "none" }}>
              <NotifRow label={l} sub={s} value={prefs[k]} onChange={() => toggle(k)} c={c} />
            </div>
          ))}
        </Card>

        <Card c={c}>
          <div style={{ fontSize: 14, fontWeight: 600, color: c.text, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}><Keyboard size={15} color={c.gold} /> Keyboard Shortcuts</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {shortcuts.map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: 13, color: c.muted }}>{s.label}</span>
                <div style={{ display: "flex", gap: 4 }}>
                  {s.keys.map((k, ki) => (
                    <span key={ki} style={{ fontSize: 12, color: c.text, background: c.surface2, border: `1px solid ${c.borderDim}`, borderRadius: 6, padding: "2px 8px", fontWeight: 600 }}>{k}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card c={c}>
          <div style={{ fontSize: 14, fontWeight: 600, color: c.text, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}><Laptop size={15} color={c.gold} /> Connected Devices</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {devices.map((d, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 12px", borderRadius: 10, background: c.surface2, border: `1px solid ${c.borderDim}` }}>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  {d.type === "desktop" ? <Monitor size={15} color={c.iconDim} /> : <Smartphone size={15} color={c.iconDim} />}
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500, color: c.text }}>{d.name}</div>
                    <div style={{ fontSize: 12, color: c.muted }}>{d.last}</div>
                  </div>
                </div>
                <button style={{ fontSize: 12, color: c.danger, background: "none", border: "none", cursor: "pointer", fontFamily: "inherit" }}>Remove</button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </motion.div>
  );
};

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function SettingsPage() {
  const { isDark, T: globalT, setIsDark } = useTheme();
  // themeMode for the Appearance section UI (dark/light/system)
  const [themeMode, setThemeModeState] = useState(isDark ? "dark" : "light");
  const [active, setActive] = useState("profile");
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState(false);
  const [unsaved, setUnsaved] = useState(false);
  const [compact, setCompact] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Keep local themeMode in sync with global isDark
  useEffect(() => {
    setThemeModeState(isDark ? "dark" : "light");
  }, [isDark]);

  // When user picks a mode in Appearance section, update global theme
  const setThemeMode = (mode) => {
    setThemeModeState(mode);
    const dark = mode === "dark" || (mode === "system" && typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches);
    setIsDark(dark);
  };

  const c = globalT;

  // Simulate unsaved changes
  useEffect(() => { setUnsaved(true); }, [active]);

  const handleSave = () => {
    setSaved(true);
    setUnsaved(false);
    setTimeout(() => setSaved(false), 2500);
  };

  const filteredNav = NAV.filter(n => n.label.toLowerCase().includes(search.toLowerCase()));

  const renderSection = () => {
    switch (active) {
      case "profile":       return <ProfileSection c={c} />;
      case "company":       return <CompanySection c={c} />;
      case "appearance":    return <AppearanceSection c={c} themeMode={themeMode} setThemeMode={setThemeMode} compact={compact} setCompact={setCompact} sidebarCollapsed={sidebarCollapsed} setSidebarCollapsed={setSidebarCollapsed} />;
      case "notifications": return <NotificationsSection c={c} />;
      case "security":      return <SecuritySection c={c} />;
      case "billing":       return <BillingSection c={c} />;
      case "integrations":  return <IntegrationsSection c={c} />;
      case "preferences":   return <PreferencesSection c={c} />;
      default: return null;
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: c.bg, fontFamily: "'Inter', sans-serif", color: c.text, transition: "background 0.3s, color 0.3s" }}>

      {/* ── Header ── */}
      <motion.header initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        style={{
           zIndex: 1,
          background: c.headerBg, borderBottom: `1px solid ${c.borderDim}`,
          backdropFilter: "blur(12px)", padding: "0 24px",
          display: "flex", alignItems: "center", gap: 16, height: 60,
        }}>
       
        <div style={{ width: 1, height: 20, background: c.borderDim, margin: "0 4px" }} />

        <div>
          <div style={{ fontSize: 15, fontWeight: 600, color: c.text }}>Settings</div>
          <div style={{ fontSize: 11, color: c.muted }}>Manage your account & preferences</div>
        </div>

        <div style={{ flex: 1 }} />

        {/* Search */}
        <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
          <Search size={13} style={{ position: "absolute", left: 11, color: c.iconDim, pointerEvents: "none" }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search settings…"
            style={{
              padding: "8px 12px 8px 30px", borderRadius: 9, width: 190,
              background: c.surface2, border: `1px solid ${c.borderDim}`,
              color: c.text, fontSize: 13, fontFamily: "inherit", outline: "none",
            }}
            onFocus={e => e.target.style.borderColor = c.gold}
            onBlur={e => e.target.style.borderColor = c.borderDim}
          />
        </div>

        {/* Unsaved dot */}
        <AnimatePresence>
          {unsaved && (
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: c.muted }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#f59e0b" }} />
              Unsaved
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={handleSave}
          style={{
            display: "flex", alignItems: "center", gap: 7, padding: "9px 18px",
            borderRadius: 9, background: c.gold, border: "none", color: "#fff",
            fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", flexShrink: 0,
          }}>
          <AnimatePresence mode="wait">
            {saved ? (
              <motion.span key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Check size={14} /> Saved!
              </motion.span>
            ) : (
              <motion.span key="save" style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Save size={14} /> Save Changes
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </motion.header>

      {/* ── Body ── */}
      <div style={{ display: "flex", maxWidth: 1140, margin: "0 auto", padding: "32px 20px", gap: 24 }}>

        {/* ── Sidebar ── */}
        <motion.aside initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.1 }}
          style={{
            width: 210, flexShrink: 0,
            position: "sticky", top: 76, alignSelf: "flex-start",
          }}>
          <nav style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {filteredNav.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.id;
              return (
                <motion.button key={item.id} onClick={() => setActive(item.id)} whileHover={{ x: 2 }}
                  style={{
                    display: "flex", alignItems: "center", gap: 11,
                    padding: "10px 14px", borderRadius: 10, cursor: "pointer", border: "none",
                    background: isActive ? c.goldDim : "transparent",
                    color: isActive ? c.gold : c.muted,
                    fontFamily: "inherit", fontSize: 13, fontWeight: isActive ? 600 : 400,
                    textAlign: "left", width: "100%", position: "relative",
                    transition: "background 0.18s, color 0.18s",
                  }}>
                  {isActive && (
                    <motion.div layoutId="activeBar"
                      style={{ position: "absolute", left: 0, top: "20%", width: 3, height: "60%", borderRadius: 2, background: c.gold }}
                    />
                  )}
                  <Icon size={15} />
                  {item.label}
                </motion.button>
              );
            })}
          </nav>

          <div style={{ marginTop: 24, padding: "14px", borderRadius: 12, background: c.surface, border: `1px solid ${c.borderDim}` }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: c.goldDim, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: c.gold, border: `1px solid ${c.border}` }}>MD</div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: c.text }}>Moazzam pasha</div>
                <div style={{ fontSize: 11, color: c.muted }}>Pro Fleet</div>
              </div>
            </div>
          </div>
        </motion.aside>

        {/* ── Content ── */}
        <main style={{ flex: 1, minWidth: 0 }}>
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              {renderSection()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <style>{`
        * { box-sizing: border-box; }
        input::placeholder, textarea::placeholder { color: ${c.muted}; }
        button:focus-visible { outline: 2px solid ${c.gold}; outline-offset: 2px; }
        @media (max-width: 640px) {
          aside { display: none !important; }
        }
      `}</style>
    </div>
  );
}