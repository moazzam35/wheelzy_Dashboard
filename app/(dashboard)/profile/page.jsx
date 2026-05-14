"use client"
import { useState } from "react";
import { useTheme } from "../../lib/ThemeContext";
import {
  User, Mail, Phone, MapPin, Building2, Shield, Bell,
  Activity, Edit3, Save, Check, Route, Briefcase,
  Monitor, Smartphone, Lock, TrendingUp, Award,
  Calendar, Camera, Globe, ChevronRight, Star,
  AlertCircle, BarChart2
} from "lucide-react";

const ProgressBar = ({ value, color }) => {
  const { T } = useTheme();
  return (
    <div style={{ height: 4, background: T.surface2, borderRadius: 2, overflow: "hidden" }}>
      <div style={{ width: `${value}%`, height: "100%", background: color || T.gold, borderRadius: 2, transition: "width 0.8s ease" }} />
    </div>
  );
};

const Card = ({ children, style = {} }) => {
  const { T } = useTheme();
  return (
    <div style={{ background: T.surface, border: `1px solid ${T.borderDim}`, borderRadius: 12, padding: 24, marginBottom: 20, ...style }}>
      {children}
    </div>
  );
};

const SectionTitle = ({ children, sub }) => {
  const { T } = useTheme();
  return (
    <div style={{ marginBottom: 20 }}>
      <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: T.text, letterSpacing: "-0.01em" }}>{children}</h3>
      {sub && <p style={{ margin: "4px 0 0", fontSize: 13, color: T.muted }}>{sub}</p>}
    </div>
  );
};

const FieldInput = ({ label, value, type = "text", readOnly }) => {
  const { T } = useTheme();
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: "block", fontSize: 10.5, fontWeight: 600, letterSpacing: "0.09em", color: T.muted, textTransform: "uppercase", marginBottom: 6 }}>{label}</label>
      <input
        type={type}
        defaultValue={value}
        readOnly={readOnly}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: "100%", background: T.surface2,
          border: `1px solid ${focused ? T.gold + "55" : T.borderDim}`,
          borderRadius: 8, padding: "9px 13px", color: T.text, fontSize: 13.5,
          outline: "none", fontFamily: "Inter, sans-serif", boxSizing: "border-box",
          transition: "border-color 0.18s, box-shadow 0.18s",
          boxShadow: focused ? `0 0 0 3px ${T.goldDim}` : "none",
          opacity: readOnly ? 0.6 : 1,
        }}
      />
    </div>
  );
};

const Toggle = ({ label, desc, on: defaultOn }) => {
  const { T } = useTheme();
  const [on, setOn] = useState(defaultOn);
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "13px 0", borderBottom: `1px solid ${T.borderDim}` }}>
      <div>
        <div style={{ fontSize: 13.5, color: T.text, fontWeight: 500 }}>{label}</div>
        <div style={{ fontSize: 12, color: T.muted, marginTop: 2 }}>{desc}</div>
      </div>
      <button onClick={() => setOn(!on)} style={{ width: 42, height: 23, borderRadius: 12, background: on ? T.gold : T.surface2, border: `1px solid ${on ? T.gold : T.borderDim}`, cursor: "pointer", position: "relative", transition: "all 0.2s", flexShrink: 0, padding: 0 }}>
        <div style={{ position: "absolute", top: 2, left: on ? 21 : 2, width: 17, height: 17, borderRadius: "50%", background: on ? "#0d0d10" : T.muted, transition: "left 0.2s" }} />
      </button>
    </div>
  );
};

const StatMini = ({ label, value, icon: Icon, color }) => {
  const { T } = useTheme();
  return (
    <div style={{ background: T.surface2, border: `1px solid ${T.borderDim}`, borderRadius: 10, padding: "13px 14px", flex: 1 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 7 }}>
        <div style={{ width: 26, height: 26, borderRadius: 6, background: `${color}1a`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon size={13} color={color} />
        </div>
        <span style={{ fontSize: 10, color: T.muted, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>{label}</span>
      </div>
      <div style={{ fontSize: 22, fontWeight: 700, color: T.text, letterSpacing: "-0.02em" }}>{value}</div>
    </div>
  );
};

/* ── SECTION: Personal ── */
const PersonalSection = () => {
  const { T } = useTheme();
  return (
  <Card>
    <SectionTitle sub="Update your contact and personal details">Personal Information</SectionTitle>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>
      <FieldInput label="Full Name" value="Moazzam Pasha" />
      <FieldInput label="Username" value="@moazzam.pasha" />
      <FieldInput label="Email Address" value="moazzam@wheelzy.com" type="email" />
      <FieldInput label="Phone Number" value="+92 3000000000" type="tel" />
      <FieldInput label="Date of Birth" value="1990-03-14" type="date" />
      <FieldInput label="Location" value="Bhawalnagr, Pakistan" />
    </div>
    <div>
      <label style={{ display: "block", fontSize: 10.5, fontWeight: 600, letterSpacing: "0.09em", color: T.muted, textTransform: "uppercase", marginBottom: 6 }}>Bio</label>
      <textarea defaultValue="Senior logistics coordinator with 8+ years in fleet management. Specialized in optimizing route efficiency and cross-regional vehicle dispatch." style={{ width: "100%", background: T.surface2, border: `1px solid ${T.borderDim}`, borderRadius: 8, padding: "9px 13px", color: T.text, fontSize: 13.5, outline: "none", fontFamily: "Inter, sans-serif", boxSizing: "border-box", resize: "vertical", minHeight: 76 }} />
    </div>
  </Card>
  );
};

/* ── SECTION: Professional ── */
const ProfessionalSection = () => {
  const { T } = useTheme();
  return (
  <>
    <Card>
      <SectionTitle sub="Your role and organizational details">Professional Details</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>
        <FieldInput label="Department" value="Operations & Logistics" />
        <FieldInput label="Role" value="Senior Coordinator" />
        <FieldInput label="Employee ID" value="WLZ-00419" readOnly />
        <FieldInput label="Experience Level" value="Senior (8 yrs)" />
        <FieldInput label="Joined Date" value="2016-07-11" type="date" readOnly />
        <FieldInput label="Reports To" value="Nadia Okafor" />
      </div>
    </Card>
    <Card>
      <SectionTitle>Certifications & Badges</SectionTitle>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {["Fleet Manager Pro", "Route Optimizer", "Safety First", "Q4 Top Performer", "DOT Certified", "EV Transition Ready"].map(b => (
          <span key={b} style={{ background: T.goldDim, border: `1px solid ${T.border}`, color: T.gold, fontSize: 12, padding: "5px 12px", borderRadius: 20, fontWeight: 500 }}>{b}</span>
        ))}
      </div>
    </Card>
  </>
  );
};

/* ── SECTION: Security ── */
const SecuritySection = () => {
  const { T } = useTheme();
  return (
  <>
    <Card>
      <SectionTitle sub="Manage your account security settings">Security Settings</SectionTitle>
      {[
        { icon: Lock, color: T.blue, colorDim: T.blueDim, title: "Password", sub: "Last changed 42 days ago", action: "Change" },
        { icon: Shield, color: T.green, colorDim: T.greenDim, title: "Two-Factor Authentication", sub: "Enabled via Authenticator App", badge: true },
        { icon: Mail, color: T.gold, colorDim: T.goldDim, title: "Recovery Email", sub: "m.reid.backup@gmail.com", action: "Update" },
      ].map((r, i) => (
        <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: i < 2 ? `1px solid ${T.borderDim}` : "none" }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div style={{ width: 36, height: 36, background: r.colorDim, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <r.icon size={15} color={r.color} />
            </div>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 500, color: T.text }}>{r.title}</div>
              <div style={{ fontSize: 12, color: r.badge ? T.green : T.muted }}>{r.sub}</div>
            </div>
          </div>
          {r.badge
            ? <span style={{ background: T.greenDim, color: T.green, fontSize: 11, padding: "3px 10px", borderRadius: 20, fontWeight: 600 }}>Active</span>
            : <button style={{ background: T.surface2, border: `1px solid ${T.borderDim}`, color: T.text, padding: "7px 14px", borderRadius: 7, fontSize: 13, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>{r.action}</button>
          }
        </div>
      ))}
    </Card>
    <Card>
      <SectionTitle sub="Devices currently logged in">Active Sessions</SectionTitle>
      {[
        { label: "MacBook Pro 14″", location: "Los Angeles, CA", time: "Now", icon: Monitor, current: true },
        { label: "iPhone 15 Pro", location: "Los Angeles, CA", time: "2h ago", icon: Smartphone, current: false },
        { label: "Chrome · Windows", location: "Phoenix, AZ", time: "3d ago", icon: Globe, current: false },
      ].map((s, i) => (
        <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "13px 0", borderBottom: i < 2 ? `1px solid ${T.borderDim}` : "none" }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div style={{ width: 35, height: 35, background: T.iconBg, border: `1px solid ${T.iconBorder}`, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <s.icon size={14} color={T.iconDim} />
            </div>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 500, color: T.text, display: "flex", alignItems: "center", gap: 8 }}>
                {s.label}
                {s.current && <span style={{ background: T.greenDim, color: T.green, fontSize: 10, padding: "2px 7px", borderRadius: 10 }}>Current</span>}
              </div>
              <div style={{ fontSize: 12, color: T.muted }}>{s.location} · {s.time}</div>
            </div>
          </div>
          {!s.current && <button style={{ background: T.dangerDim, border: "none", color: T.danger, padding: "6px 12px", borderRadius: 7, fontSize: 12, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>Revoke</button>}
        </div>
      ))}
    </Card>
    <Card>
      <SectionTitle sub="Login and security events">Recent Activity</SectionTitle>
      {[
        { event: "Successful login", detail: "Los Angeles, CA · Chrome", time: "Today, 9:14 AM", ok: true },
        { event: "Password changed", detail: "Los Angeles, CA · MacBook Pro", time: "12 days ago", ok: true },
        { event: "Failed login attempt", detail: "Unknown · Phoenix, AZ", time: "14 days ago", ok: false },
        { event: "2FA verified", detail: "Los Angeles, CA · iPhone", time: "21 days ago", ok: true },
      ].map((a, i) => (
        <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 0", borderBottom: i < 3 ? `1px solid ${T.borderDim}` : "none" }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: a.ok ? T.green : T.danger, flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 13, color: T.text }}>{a.event}</div>
              <div style={{ fontSize: 12, color: T.muted }}>{a.detail}</div>
            </div>
          </div>
          <div style={{ fontSize: 12, color: T.muted, whiteSpace: "nowrap" }}>{a.time}</div>
        </div>
      ))}
    </Card>
  </>
  );
};

/* ── SECTION: Notifications ── */
const NotificationsSection = () => (
  <Card>
    <SectionTitle sub="Choose how and when you get notified">Notification Preferences</SectionTitle>
    <Toggle label="Email Notifications" desc="Receive important updates to your inbox" on={true} />
    <Toggle label="SMS Alerts" desc="Text messages for urgent route changes" on={true} />
    <Toggle label="Route Updates" desc="Live notifications when routes are modified" on={true} />
    <Toggle label="Weekly Reports" desc="Performance summary every Monday morning" on={false} />
    <Toggle label="System Alerts" desc="Maintenance windows and platform updates" on={true} />
    <Toggle label="Marketing Emails" desc="Product news and feature announcements" on={false} />
  </Card>
);

/* ── SECTION: Activity ── */
const ActivitySection = () => {
  const { T } = useTheme();
  const items = [
    { icon: Route, color: T.green, dim: T.greenDim, title: "Route #4821 Completed", detail: "LA → Phoenix · 372 miles · 5h 14m", time: "2h ago" },
    { icon: User, color: T.blue, dim: T.blueDim, title: "Profile Updated", detail: "Phone number and bio updated", time: "Yesterday" },
    { icon: Lock, color: T.gold, dim: T.goldDim, title: "Password Changed", detail: "Security update via settings", time: "12 days ago" },
    { icon: Mail, color: T.muted, dim: T.iconBg, title: "Inquiry Handled", detail: "Client #18844 — Kia Sorento pickup", time: "2 weeks ago" },
    { icon: Calendar, color: T.blue, dim: T.blueDim, title: "New Schedule Added", detail: "Weekly dispatch block — Tues/Thurs", time: "3 weeks ago" },
  ];
  return (
    <Card>
      <SectionTitle sub="Your recent actions on the platform">Activity Timeline</SectionTitle>
      {items.map((item, i) => (
        <div key={i} style={{ display: "flex", gap: 14, paddingBottom: i < items.length - 1 ? 20 : 0, position: "relative" }}>
          {i < items.length - 1 && <div style={{ position: "absolute", left: 17, top: 37, bottom: 0, width: 1, background: T.borderDim }} />}
          <div style={{ width: 36, height: 36, borderRadius: 9, background: item.dim, border: `1px solid ${item.color}22`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, zIndex: 1 }}>
            <item.icon size={14} color={item.color} />
          </div>
          <div style={{ flex: 1, paddingTop: 3 }}>
            <div style={{ fontSize: 13.5, fontWeight: 500, color: T.text }}>{item.title}</div>
            <div style={{ fontSize: 12, color: T.muted, marginTop: 3 }}>{item.detail}</div>
          </div>
          <div style={{ fontSize: 12, color: T.muted, whiteSpace: "nowrap", paddingTop: 3 }}>{item.time}</div>
        </div>
      ))}
    </Card>
  );
};

/* ── SECTION: Skills ── */
const SkillsSection = () => {
  const { T } = useTheme();
  return (
  <>
    <Card>
      <SectionTitle sub="Your core competencies and performance scores">Skills & Performance</SectionTitle>
      {[
        { name: "Route Planning", score: 94, color: T.gold },
        { name: "Customer Handling", score: 88, color: T.blue },
        { name: "Fleet Management", score: 91, color: T.green },
        { name: "Analytics & Reporting", score: 79, color: T.gold },
        { name: "Dispatching", score: 96, color: T.green },
      ].map((s, i, arr) => (
        <div key={i} style={{ marginBottom: i < arr.length - 1 ? 18 : 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
            <span style={{ fontSize: 13, color: T.text, fontWeight: 500 }}>{s.name}</span>
            <span style={{ fontSize: 13, color: s.color, fontWeight: 700 }}>{s.score}%</span>
          </div>
          <ProgressBar value={s.score} color={s.color} />
        </div>
      ))}
    </Card>
    <Card>
      <SectionTitle>Performance Metrics</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {[
          { val: "98.2%", label: "On-Time Delivery", color: T.gold },
          { val: "4.9 ★", label: "Client Rating", color: T.green },
          { val: "312", label: "Routes This Year", color: T.blue },
          { val: "0", label: "Incidents Reported", color: T.text },
        ].map((m, i) => (
          <div key={i} style={{ background: T.surface2, border: `1px solid ${T.borderDim}`, borderRadius: 10, padding: "18px 16px", textAlign: "center" }}>
            <div style={{ fontSize: 27, fontWeight: 700, color: m.color, letterSpacing: "-0.03em" }}>{m.val}</div>
            <div style={{ fontSize: 12, color: T.muted, marginTop: 5 }}>{m.label}</div>
          </div>
        ))}
      </div>
    </Card>
  </>
  );
};

/* ── SECTION: Connected ── */
const ConnectedSection = () => {
  const { T } = useTheme();
  const [conn, setConn] = useState({ google: true, slack: true, github: false, microsoft: false });
  const apps = [
    { key: "google", name: "Google Workspace", desc: "Calendar, Drive & Meet sync", letter: "G", color: "#ea4335" },
    { key: "slack", name: "Slack", desc: "Team notifications and alerts", letter: "S", color: "#7c3aed" },
    { key: "github", name: "GitHub", desc: "Developer integrations", letter: "GH", color: "#e0e0e0" },
    { key: "microsoft", name: "Microsoft 365", desc: "Outlook and Teams", letter: "M", color: "#00a4ef" },
  ];
  return (
    <Card>
      <SectionTitle sub="Manage your third-party integrations">Connected Accounts</SectionTitle>
      {apps.map((app, i) => (
        <div key={app.key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "15px 0", borderBottom: i < apps.length - 1 ? `1px solid ${T.borderDim}` : "none" }}>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: `${app.color}1a`, border: `1px solid ${app.color}2a`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: app.color }}>
              {app.letter}
            </div>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 500, color: T.text }}>{app.name}</div>
              <div style={{ fontSize: 12, color: T.muted }}>{app.desc}</div>
            </div>
          </div>
          <button onClick={() => setConn(p => ({ ...p, [app.key]: !p[app.key] }))} style={{ background: conn[app.key] ? T.dangerDim : T.goldDim, border: `1px solid ${conn[app.key] ? T.danger + "44" : T.border}`, color: conn[app.key] ? T.danger : T.gold, padding: "7px 14px", borderRadius: 7, fontSize: 13, cursor: "pointer", fontFamily: "Inter, sans-serif", fontWeight: 500, transition: "all 0.18s" }}>
            {conn[app.key] ? "Disconnect" : "Connect"}
          </button>
        </div>
      ))}
    </Card>
  );
};

/* ── TABS config ── */
const TABS = [
  { id: "personal", label: "Personal" },
  { id: "professional", label: "Professional" },
  { id: "security", label: "Security" },
  { id: "notifications", label: "Notifications" },
  { id: "activity", label: "Activity" },
  { id: "skills", label: "Skills" },
  { id: "connected", label: "Connected" },
];

/* ── ROOT ── */
export default function ProfilePage() {
  const { T } = useTheme();
  const [tab, setTab] = useState("personal");
  const [saved, setSaved] = useState(false);
  const [editing, setEditing] = useState(false);

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2200); };

  const completion = 80;

  return (
    <div style={{ fontFamily: "Inter, -apple-system, sans-serif", background: T.bg, minHeight: "100vh", color: T.text }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: #222228; border-radius: 2px; }
        input, textarea, select { color-scheme: dark; }
        @keyframes fadeSlideUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .anim { animation: fadeSlideUp 0.28s ease forwards; }
        .tab-btn:hover { background: rgba(255,255,255,0.04) !important; }
        .icon-btn:hover { opacity: 0.78; }
        .save-btn:hover { filter: brightness(1.1); }
      `}</style>

      {/* ── HEADER ── */}
      <header style={{  zIndex: 1, background: T.headerBg, borderBottom: `1px solid ${T.borderDim}`, backdropFilter: "blur(14px)", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 }}>
        <div>
          <h1 style={{ fontSize: 15, fontWeight: 700, color: T.text, letterSpacing: "-0.01em" }}>My Profile</h1>
          <p style={{ fontSize: 12, color: T.muted, marginTop: 1 }}>Manage your account and preferences</p>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <span style={{ fontSize: 12, color: T.muted }}>Updated 2h ago</span>
          <button onClick={() => setEditing(!editing)} className="icon-btn" style={{ display: "flex", alignItems: "center", gap: 6, background: T.iconBg, border: `1px solid ${T.iconBorder}`, color: T.text, padding: "7px 14px", borderRadius: 8, fontSize: 13, cursor: "pointer", fontFamily: "Inter, sans-serif", transition: "opacity 0.15s" }}>
            <Edit3 size={13} /> {editing ? "Cancel" : "Edit Profile"}
          </button>
          <button onClick={save} className="save-btn" style={{ display: "flex", alignItems: "center", gap: 6, background: saved ? T.green : T.gold, border: "none", color: "#0a0a0c", padding: "7px 16px", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "Inter, sans-serif", transition: "all 0.2s", letterSpacing: "-0.01em" }}>
            {saved ? <><Check size={13} /> Saved!</> : <><Save size={13} /> Save Changes</>}
          </button>
        </div>
      </header>

      {/* ── BODY ── */}
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "28px 24px", display: "grid", gridTemplateColumns: "272px 1fr", gap: 22, alignItems: "start" }}>

        {/* ── SIDEBAR ── */}
        <aside style={{ position: "sticky", top: 76 }}>
          {/* Profile Card */}
          <div style={{ background: T.surface, border: `1px solid ${T.borderDim}`, borderRadius: 14, padding: "22px 20px", marginBottom: 14 }}>
            {/* Avatar */}
            <div style={{ textAlign: "center", marginBottom: 16 }}>
              <div style={{ position: "relative", display: "inline-block" }}>
                <div style={{ width: 76, height: 76, borderRadius: "50%", background: `${T.gold}1c`, border: `2px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 700, color: T.gold }}>MR</div>
                <div style={{ position: "absolute", bottom: 3, right: 3, width: 13, height: 13, borderRadius: "50%", background: T.green, border: `2px solid ${T.surface}` }} />
                <button style={{ position: "absolute", top: 0, right: -2, width: 22, height: 22, borderRadius: "50%", background: T.surface2, border: `1px solid ${T.borderDim}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                  <Camera size={10} color={T.muted} />
                </button>
              </div>
              <div style={{ marginTop: 12 }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: T.text, letterSpacing: "-0.01em" }}>Moazzam Pasha</div>
                <span style={{ display: "inline-block", marginTop: 5, background: T.goldDim, border: `1px solid ${T.border}`, color: T.gold, fontSize: 11, padding: "3px 10px", borderRadius: 20, fontWeight: 600, letterSpacing: "0.01em" }}>Senior Coordinator</span>
              </div>
            </div>

            {/* Info rows */}
            <div style={{ borderTop: `1px solid ${T.borderDim}`, paddingTop: 14 }}>
              {[
                { Icon: Mail, val: "moazzam@wheelzy.com" },
                { Icon: Phone, val: "+92 3000000000" },
                { Icon: MapPin, val: "bhawalnagr, Pakistan" },
                { Icon: Building2, val: "Wheelzy Logistics" },
              ].map(({ Icon, val }, i, arr) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 9, padding: "7px 0", borderBottom: i < arr.length - 1 ? `1px solid ${T.borderDim}` : "none" }}>
                  <Icon size={12} color={T.iconDim} style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: T.muted, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{val}</span>
                </div>
              ))}
            </div>

            {/* Completion */}
            <div style={{ marginTop: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
                <span style={{ fontSize: 11.5, color: T.muted }}>Profile Completion</span>
                <span style={{ fontSize: 11.5, color: T.gold, fontWeight: 700 }}>{completion}%</span>
              </div>
              <ProgressBar value={completion} />
              <div style={{ marginTop: 8, display: "flex", gap: 5, flexWrap: "wrap" }}>
                {[{ l: "Photo", d: true }, { l: "Bio", d: true }, { l: "Phone", d: true }, { l: "2FA", d: true }, { l: "Recovery", d: false }].map(({ l, d }) => (
                  <span key={l} style={{ fontSize: 10.5, padding: "2px 7px", borderRadius: 12, background: d ? T.greenDim : T.surface2, color: d ? T.green : T.muted, fontWeight: 500 }}>{l}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
              <StatMini label="Routes" value="312" icon={Route} color={T.gold} />
              <StatMini label="Jobs" value="289" icon={Briefcase} color={T.green} />
            </div>
            <StatMini label="Performance Score" value="94.1" icon={TrendingUp} color={T.blue} />
          </div>

          {/* Verified badge */}
          <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 10, padding: "11px 14px", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: T.goldDim, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Award size={14} color={T.gold} />
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: T.text }}>Verified Account</div>
              <div style={{ fontSize: 11, color: T.muted }}>ID & credentials confirmed</div>
            </div>
          </div>
        </aside>

        {/* ── MAIN CONTENT ── */}
        <main>
          {/* Tabs */}
          <div style={{ display: "flex", gap: 2, background: T.surface, border: `1px solid ${T.borderDim}`, borderRadius: 10, padding: "4px", marginBottom: 20, overflowX: "auto" }}>
            {TABS.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} className="tab-btn" style={{
                padding: "7px 13px", borderRadius: 7, border: "none",
                background: tab === t.id ? T.surface2 : "transparent",
                color: tab === t.id ? T.text : T.muted,
                fontSize: 13, fontWeight: tab === t.id ? 600 : 400,
                cursor: "pointer", fontFamily: "Inter, sans-serif", whiteSpace: "nowrap",
                transition: "all 0.14s",
                borderBottom: tab === t.id ? `2px solid ${T.gold}` : "2px solid transparent",
              }}>{t.label}</button>
            ))}
          </div>

          {/* Section */}
          <div className="anim" key={tab}>
            {tab === "personal" && <PersonalSection />}
            {tab === "professional" && <ProfessionalSection />}
            {tab === "security" && <SecuritySection />}
            {tab === "notifications" && <NotificationsSection />}
            {tab === "activity" && <ActivitySection />}
            {tab === "skills" && <SkillsSection />}
            {tab === "connected" && <ConnectedSection />}
          </div>
        </main>
      </div>
    </div>
  );
}