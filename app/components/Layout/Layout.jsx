"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter, usePathname } from "next/navigation";
import { clearSession } from "../../lib/auth";
import { useTheme } from "../../lib/ThemeContext";
import {
  LayoutDashboard,
  Car,
  MessageSquare,
  DollarSign,
  Route,
  BarChart3,
  CalendarDays,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  RefreshCw,
  User,
  Shield,
  HelpCircle,
  LogOut,
  ChevronRight,
  Menu,
  X,
  Bell,
  CheckCircle2,
  Clock,
  Flame,
  Users,
  Sparkles,
  Sun,
  Moon,
  Plus,
  Zap,
  TrendingUp,
  Activity,
} from "lucide-react";
import Link from "next/link";

// ─── Nav config ────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
  },
  { id: "listings", label: "Listings", icon: Car, href: "/listing", badge: 24 },
  {
    id: "inquiries",
    label: "Inquiries",
    icon: MessageSquare,
    href: "/inquiries",
    badge: 7,
  },
  {
    id: "valuations",
    label: "Valuations",
    icon: DollarSign,
    href: "/valuations",
  },
  { id: "routes", label: "Routes", icon: Route, href: "/routes" },
  { id: "schedule", label: "Schedule", icon: CalendarDays, href: "/schedule" },
  { id: "workers", label: "Workers", icon: Users, href: "/workers" },
  {
    id: "ai-assistant",
    label: "AI Assistant",
    icon: Sparkles,
    href: "/ai-assistant",
  },
  { id: "settings", label: "Settings", icon: Settings, href: "/setting" },
];

const DROP_ITEMS = [
  { icon: User, label: "My Profile", href: "/profile" },
  { icon: Settings, label: "Preferences", href: "/setting" },
  { icon: Shield, label: "Security", href: "/security" },
  { icon: HelpCircle, label: "Help & Support", href: "/help" },
];

const NOTIFS = [
  {
    icon: Bell,
    color: "gold",
    text: "New inquiry on Lamborghini Urus",
    time: "2m",
    unread: true,
  },
  {
    icon: CheckCircle2,
    color: "green",
    text: "Porsche 911 listing approved",
    time: "18m",
    unread: true,
  },
  {
    icon: Flame,
    color: "gold",
    text: "Lamborghini Urus hit 4K views",
    time: "1h",
    unread: true,
  },
  {
    icon: Clock,
    color: "muted",
    text: "Schedule reminder: 3 valuations tomorrow",
    time: "3h",
    unread: false,
  },
  {
    icon: MessageSquare,
    color: "blue",
    text: "BMW M5 price alert triggered",
    time: "5h",
    unread: false,
  },
];

function getNotifColor(key, T) {
  return (
    { gold: T.gold, green: T.green, blue: T.blue, muted: T.muted }[key] ||
    T.muted
  );
}
function getNotifDim(key, T) {
  return (
    { gold: T.goldDim, green: T.greenDim, blue: T.blueDim, muted: T.iconBg }[
      key
    ] || T.iconBg
  );
}

// ─── Live Clock ────────────────────────────────────────────────────────────────
function LiveClock({ T }) {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const hh = time.getHours().toString().padStart(2, "0");
  const mm = time.getMinutes().toString().padStart(2, "0");
  const ss = time.getSeconds().toString().padStart(2, "0");
  const dateStr = time.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        lineHeight: 1,
      }}
    >
      <div
        style={{
          fontFamily: "'SF Mono', 'Fira Code', monospace",
          fontSize: 14,
          fontWeight: 600,
          color: T.text,
          letterSpacing: "0.06em",
        }}
      >
        {hh}
        <span
          style={{ color: T.gold, animation: "blink 1s step-end infinite" }}
        >
          :
        </span>
        {mm}
        <span style={{ color: T.muted, fontSize: 11 }}>:{ss}</span>
      </div>
      <div style={{ fontSize: 10, color: T.muted, marginTop: 2 }}>
        {dateStr}
      </div>
    </div>
  );
}

// ─── Quick Action Button ───────────────────────────────────────────────────────
function QuickAdd({ T, isMobile }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const fn = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  const actions = [
    { icon: Car, label: "New Listing", color: T.gold },
    { icon: MessageSquare, label: "New Inquiry", color: T.blue },
    { icon: DollarSign, label: "New Valuation", color: T.green },
    { icon: CalendarDays, label: "Schedule Run", color: "#a78bfa" },
  ];

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.04, y: -1 }}
        whileTap={{ scale: 0.96 }}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: isMobile ? "0" : "0 14px",
          width: isMobile ? 34 : "auto",
          height: 34,
          borderRadius: 9,
          background: open
            ? T.gold
            : `linear-gradient(135deg, ${T.gold}, ${T.goldLight})`,
          border: "none",
          color: "#0d0d10",
          fontSize: 12,
          fontWeight: 700,
          cursor: "pointer",
          fontFamily: "inherit",
          justifyContent: "center",
          boxShadow: `0 2px 12px ${T.goldDim}`,
        }}
      >
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <Plus size={14} />
        </motion.div>
        {!isMobile && <span>Quick Add</span>}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "absolute",
              top: "calc(100% + 10px)",
              right: 0,
              width: 200,
              background: T.dropBg,
              border: `1px solid ${T.border}`,
              borderRadius: 14,
              boxShadow: "0 20px 60px rgba(0,0,0,0.24)",
              overflow: "hidden",
              zIndex: 100,
            }}
          >
            <div
              style={{
                padding: "8px 12px 6px",
                borderBottom: `1px solid ${T.borderDim}`,
              }}
            >
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: T.muted,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                Quick Actions
              </span>
            </div>
            <div style={{ padding: 6 }}>
              {actions.map((a, i) => {
                const Icon = a.icon;
                return (
                  <motion.button
                    key={i}
                    whileHover={{ background: T.iconBg, x: 2 }}
                    onClick={() => setOpen(false)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      width: "100%",
                      padding: "9px 10px",
                      borderRadius: 8,
                      border: "none",
                      background: "transparent",
                      cursor: "pointer",
                      fontFamily: "inherit",
                      transition: "all 0.15s",
                    }}
                  >
                    <div
                      style={{
                        width: 26,
                        height: 26,
                        borderRadius: 7,
                        background: a.color + "22",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: `1px solid ${a.color}33`,
                      }}
                    >
                      <Icon size={12} color={a.color} />
                    </div>
                    <span
                      style={{ fontSize: 13, color: T.text, fontWeight: 500 }}
                    >
                      {a.label}
                    </span>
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

// ─── Status Pill ──────────────────────────────────────────────────────────────
function StatusPill({ T }) {
  return <></>;
}

// ─── Sidebar ─────────────────────────────────────────────────────────────────
function Sidebar({ T, collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
  const router = useRouter();
  const pathname = usePathname();

  const getActiveId = () => {
    const match = NAV_ITEMS.slice()
      .reverse()
      .find((item) => {
        if (item.href === "/") return pathname === "/";
        return pathname.startsWith(item.href);
      });
    return match?.id || "dashboard";
  };

  const activeId = getActiveId();

  return (
    <>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.6)",
              zIndex: 9,
            }}
          />
        )}
      </AnimatePresence>

      <motion.aside
        animate={{ width: collapsed ? 60 : 224 }}
        transition={{ type: "spring", stiffness: 340, damping: 36 }}
        style={{
          height: "100vh",
          flexShrink: 0,
          position: "relative",
          zIndex: 10,
          background: T.surface,
          borderRight: `1px solid ${T.border}`,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Gold top bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 2,
            background: `linear-gradient(90deg, transparent, ${T.gold}, transparent)`,
            opacity: 0.55,
          }}
        />

        {/* Logo */}
        <div
          style={{
            height: 60,
            flexShrink: 0,
            borderBottom: `1px solid ${T.borderDim}`,
            display: "flex",
            alignItems: "center",
            padding: collapsed ? "0 14px" : "0 12px",
            gap: 10,
            justifyContent: collapsed ? "center" : "flex-start",
            position: "relative",
          }}
        >
          <motion.div
            whileHover={{ scale: 1.06 }}
            style={{
              width: 32,
              height: 32,
              borderRadius: 9,
              flexShrink: 0,
              background: `linear-gradient(135deg, ${T.gold}, ${T.goldLight})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `0 0 18px ${T.goldDim}`,
            }}
          >
            <Car size={15} color="#0d0d10" />
          </motion.div>

          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.16 }}
                style={{
                  flex: 1,
                  minWidth: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ overflow: "hidden" }}>
                  <div
                    style={{
                      fontFamily: "Georgia, serif",
                      fontSize: 16,
                      fontWeight: 700,
                      color: T.text,
                      letterSpacing: "0.04em",
                      lineHeight: 1,
                      whiteSpace: "nowrap",
                    }}
                  >
                    Wheelzy
                  </div>
                  <div
                    style={{
                      fontSize: 8,
                      color: T.gold,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      marginTop: 3,
                      fontWeight: 600,
                      whiteSpace: "nowrap",
                    }}
                  >
                    Automotive Suite
                  </div>
                </div>
                <motion.button
                  onClick={() => setCollapsed(true)}
                  whileHover={{ background: T.goldDim }}
                  whileTap={{ scale: 0.93 }}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 7,
                    border: `1px solid ${T.border}`,
                    background: "transparent",
                    color: T.gold,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    flexShrink: 0,
                    transition: "background 0.18s",
                  }}
                >
                  <PanelLeftClose size={14} />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {collapsed && (
            <motion.button
              onClick={() => setCollapsed(false)}
              whileHover={{ background: T.goldDim }}
              whileTap={{ scale: 0.93 }}
              style={{
                position: "absolute",
                bottom: 5,
                right: 5,
                width: 22,
                height: 22,
                borderRadius: 5,
                border: `1px solid ${T.border}`,
                background: "transparent",
                color: T.gold,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "background 0.18s",
              }}
            >
              <PanelLeftOpen size={11} />
            </motion.button>
          )}
        </div>

        {/* Nav label */}
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                padding: "14px 16px 6px",
                fontSize: 9,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: T.muted,
                fontWeight: 700,
              }}
            >
              Navigation
            </motion.div>
          )}
        </AnimatePresence>

        {/* Nav items */}
        <nav
          style={{
            flex: 1,
            overflowY: "auto",
            overflowX: "hidden",
            padding: "4px 8px",
          }}
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            return (
              <motion.button
                key={item.id}
                onClick={() => {
                  router.push(item.href);
                  setMobileOpen(false);
                }}
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.97 }}
                title={collapsed ? item.label : undefined}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  width: "100%",
                  padding: collapsed ? "10px 0" : "10px 12px",
                  borderRadius: 10,
                  border: "none",
                  cursor: "pointer",
                  marginBottom: 2,
                  position: "relative",
                  background: isActive ? T.goldDim : "transparent",
                  justifyContent: collapsed ? "center" : "flex-start",
                  transition: "background 0.18s",
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    style={{
                      position: "absolute",
                      left: 0,
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: 3,
                      height: 20,
                      borderRadius: 2,
                      background: `linear-gradient(180deg, ${T.goldLight}, ${T.gold})`,
                    }}
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <motion.div
                  animate={{ color: isActive ? T.gold : T.iconDim }}
                  transition={{ duration: 0.15 }}
                  style={{ flexShrink: 0, display: "flex" }}
                >
                  <Icon size={16} />
                </motion.div>
                <AnimatePresence>
                  {!collapsed && (
                    <motion.div
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -6 }}
                      transition={{ duration: 0.15 }}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        flex: 1,
                        overflow: "hidden",
                      }}
                    >
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: isActive ? 600 : 450,
                          color: isActive ? T.text : T.muted,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {item.label}
                      </span>
                      {item.badge && (
                        <span
                          style={{
                            fontSize: 9,
                            fontWeight: 700,
                            color: T.gold,
                            background: T.goldDim,
                            border: `1px solid ${T.border}`,
                            borderRadius: 20,
                            padding: "1px 6px",
                          }}
                        >
                          {item.badge}
                        </span>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </nav>

        {/* User card */}
        <div
          style={{ padding: "10px 8px", borderTop: `1px solid ${T.borderDim}` }}
        >
          <motion.div
            whileHover={{ background: T.iconBg }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "9px 12px",
              borderRadius: 10,
              cursor: "pointer",
              justifyContent: collapsed ? "center" : "flex-start",
              transition: "background 0.18s",
            }}
          >
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: "50%",
                flexShrink: 0,
                background: `linear-gradient(135deg, ${T.gold}, ${T.goldLight})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 10,
                fontWeight: 700,
                color: "#0d0d10",
              }}
            >
              MP
            </div>
            <AnimatePresence>
              {!collapsed && (
                <motion.div
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -6 }}
                  transition={{ duration: 0.15 }}
                  style={{ overflow: "hidden" }}
                >
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: T.text,
                      whiteSpace: "nowrap",
                    }}
                  >
                    Moazzam pasha
                  </div>
                  <div style={{ fontSize: 10, color: T.gold, fontWeight: 500 }}>
                    Fleet Manager
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </motion.aside>
    </>
  );
}

// ─── Header ──────────────────────────────────────────────────────────────────
function Header({
  T,
  isDark,
  setIsDark,
  onRefresh,
  refreshing,
  dropOpen,
  setDropOpen,
  notifOpen,
  setNotifOpen,
  mobileOpen,
  setMobileOpen,
  isMobile,
}) {
  const dropRef = useRef(null);
  const notifRef = useRef(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const fn = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target))
        setDropOpen(false);
      if (notifRef.current && !notifRef.current.contains(e.target))
        setNotifOpen(false);
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, [setDropOpen, setNotifOpen]);

  const unreadCount = NOTIFS.filter((n) => n.unread).length;

  // Breadcrumb from pathname
  const crumb = NAV_ITEMS.find((item) => {
    if (item.href === "/") return pathname === "/";
    return pathname.startsWith(item.href);
  });

  return (
    <header
      style={{
        height: 60,
        display: "flex",
        alignItems: "center",
        padding: "0 20px",
        background: T.headerBg,
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: `1px solid ${T.border}`,
        gap: 10,
        position: "sticky",
        top: 0,
        zIndex: 20,
        flexShrink: 0,
      }}
    >
      {/* Mobile hamburger */}
      {isMobile && (
        <motion.button
          whileTap={{ scale: 0.93 }}
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            width: 34,
            height: 34,
            borderRadius: 9,
            border: `1px solid ${T.iconBorder}`,
            background: T.iconBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: T.iconDim,
            flexShrink: 0,
          }}
        >
          {mobileOpen ? <X size={15} /> : <Menu size={15} />}
        </motion.button>
      )}

      {/* Page breadcrumb */}
      {!isMobile && crumb && (
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: T.goldDim,
              border: `1px solid ${T.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {crumb && <crumb.icon size={13} color={T.gold} />}
          </div>
          <div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 700,
                color: T.text,
                lineHeight: 1,
              }}
            >
              {crumb?.label || "Dashboard"}
            </div>
            <div style={{ fontSize: 10, color: T.muted, marginTop: 1 }}>
              Wheelzy Automotive Suite
            </div>
          </div>
          <div
            style={{
              width: 1,
              height: 20,
              background: T.borderDim,
              margin: "0 6px",
            }}
          />
        </div>
      )}

      {/* Status pill */}
      {!isMobile && <StatusPill T={T} />}

      <div style={{ flex: 1 }} />

      {/* Live Clock */}
      {!isMobile && <LiveClock T={T} />}

      <div
        style={{
          width: 1,
          height: 20,
          background: T.borderDim,
          margin: "0 4px",
        }}
      />

      {/* Theme toggle */}
      <motion.button
        onClick={() => setIsDark(!isDark)}
        whileHover={{ scale: 1.08, y: -1 }}
        whileTap={{ scale: 0.93 }}
        title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        style={{
          width: 34,
          height: 34,
          borderRadius: 9,
          border: `1px solid ${T.iconBorder}`,
          background: T.iconBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          color: T.iconDim,
          flexShrink: 0,
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={isDark ? "moon" : "sun"}
            initial={{ rotate: -30, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 30, opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {isDark ? <Sun size={14} /> : <Moon size={14} />}
          </motion.div>
        </AnimatePresence>
      </motion.button>

      {/* Quick Add */}
      <QuickAdd T={T} isMobile={isMobile} />

      {/* Refresh */}
      <motion.button
        onClick={onRefresh}
        whileHover={{ scale: 1.08, y: -1 }}
        whileTap={{ scale: 0.93 }}
        title="Refresh data"
        style={{
          width: 34,
          height: 34,
          borderRadius: 9,
          border: `1px solid ${refreshing ? T.border : T.iconBorder}`,
          background: refreshing ? T.goldDim : T.iconBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          color: refreshing ? T.gold : T.iconDim,
          flexShrink: 0,
        }}
      >
        <motion.div
          animate={{ rotate: refreshing ? 360 : 0 }}
          transition={{
            repeat: refreshing ? Infinity : 0,
            duration: 0.7,
            ease: "linear",
          }}
        >
          <RefreshCw size={14} />
        </motion.div>
      </motion.button>

      {/* Notifications */}
      <div ref={notifRef} style={{ position: "relative" }}>
        <motion.button
          onClick={() => {
            setNotifOpen(!notifOpen);
            setDropOpen(false);
          }}
          whileHover={{ scale: 1.08, y: -1 }}
          whileTap={{ scale: 0.93 }}
          style={{
            width: 34,
            height: 34,
            borderRadius: 9,
            border: `1px solid ${notifOpen ? T.border : T.iconBorder}`,
            background: notifOpen ? T.goldDim : T.iconBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: notifOpen ? T.gold : T.iconDim,
            position: "relative",
            flexShrink: 0,
          }}
        >
          <Bell size={14} />
          {unreadCount > 0 && (
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{
                repeat: Infinity,
                duration: 2.2,
                ease: "easeInOut",
              }}
              style={{
                position: "absolute",
                top: 7,
                right: 7,
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: T.gold,
                border: `1.5px solid ${T.surface}`,
              }}
            />
          )}
        </motion.button>

        <AnimatePresence>
          {notifOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: isMobile ? "fixed" : "absolute",
                top: isMobile ? 70 : "calc(100% + 10px)",
                left: isMobile ? 16 : "auto",
                right: isMobile ? 16 : 0,
                width: isMobile ? "auto" : 300,
                background: T.dropBg,
                border: `1px solid ${T.border}`,
                borderRadius: 14,
                boxShadow: "0 20px 60px rgba(0,0,0,0.22)",
                overflow: "hidden",
                zIndex: 100,
              }}
            >
              <div
                style={{
                  padding: "12px 16px 10px",
                  borderBottom: `1px solid ${T.borderDim}`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background: T.goldDim,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{ fontSize: 13, fontWeight: 700, color: T.text }}
                  >
                    Notifications
                  </span>
                  {unreadCount > 0 && (
                    <span
                      style={{
                        fontSize: 9,
                        fontWeight: 700,
                        color: T.gold,
                        background: T.goldDim,
                        border: `1px solid ${T.border}`,
                        borderRadius: 20,
                        padding: "1px 6px",
                      }}
                    >
                      {unreadCount} new
                    </span>
                  )}
                </div>
                <span
                  style={{
                    fontSize: 10,
                    color: T.gold,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Mark all read
                </span>
              </div>
              {NOTIFS.map((n, i) => {
                const Icon = n.icon;
                const col = getNotifColor(n.color, T);
                const dim = getNotifDim(n.color, T);
                return (
                  <motion.div
                    key={i}
                    whileHover={{ background: T.iconBg }}
                    style={{
                      padding: "11px 16px",
                      display: "flex",
                      gap: 10,
                      alignItems: "flex-start",
                      cursor: "pointer",
                      transition: "background 0.15s",
                      background: n.unread ? `${T.goldDim}55` : "transparent",
                      borderBottom:
                        i < NOTIFS.length - 1
                          ? `1px solid ${T.borderDim}`
                          : "none",
                    }}
                  >
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 7,
                        background: dim,
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon size={12} color={col} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: 12,
                          color: n.unread ? T.text : T.muted,
                          lineHeight: 1.4,
                        }}
                      >
                        {n.text}
                      </div>
                      <div
                        style={{ fontSize: 10, color: T.muted, marginTop: 2 }}
                      >
                        {n.time} ago
                      </div>
                    </div>
                    {n.unread && (
                      <div
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: T.gold,
                          flexShrink: 0,
                          marginTop: 5,
                        }}
                      />
                    )}
                  </motion.div>
                );
              })}
              <div
                style={{
                  padding: "10px 16px",
                  borderTop: `1px solid ${T.borderDim}`,
                }}
              >
                <Link href="/notifications" style={{ textDecoration: "none" }}>
                
                <motion.button
                  whileHover={{ color: T.goldLight }}
                  style={{
                    width: "100%",
                    padding: 7,
                    borderRadius: 8,
                    border: `1px solid ${T.border}`,
                    background: "transparent",
                    color: T.gold,
                    fontSize: 11,
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.18s",
                    fontFamily: "inherit",
                  }}
                  >
                  View All Notifications
                </motion.button>
                  </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Profile dropdown */}
      <div ref={dropRef} style={{ position: "relative" }}>
        <motion.button
          onClick={() => {
            setDropOpen(!dropOpen);
            setNotifOpen(false);
          }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "4px 8px 4px 4px",
            borderRadius: 9,
            border: `1px solid ${dropOpen ? T.border : T.iconBorder}`,
            background: dropOpen ? T.goldDim : T.iconBg,
            cursor: "pointer",
            transition: "all 0.18s",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: "50%",
              background: `linear-gradient(135deg, ${T.gold}, ${T.goldLight})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 9,
              fontWeight: 700,
              color: "#0d0d10",
            }}
          >
            MP
          </div>
          {!isMobile && (
            <span style={{ fontSize: 12, fontWeight: 600, color: T.text }}>
              moazzam
            </span>
          )}
          <motion.div
            animate={{ rotate: dropOpen ? 90 : 0 }}
            transition={{ duration: 0.15 }}
          >
            <ChevronRight size={12} color={T.muted} />
          </motion.div>
        </motion.button>

        <AnimatePresence>
          {dropOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: "absolute",
                top: "calc(100% + 10px)",
                right: 0,
                width: 220,
                background: T.dropBg,
                border: `1px solid ${T.border}`,
                borderRadius: 14,
                boxShadow: "0 20px 60px rgba(0,0,0,0.22)",
                overflow: "hidden",
                zIndex: 100,
              }}
            >
              <div
                style={{
                  padding: "13px 15px",
                  borderBottom: `1px solid ${T.borderDim}`,
                  background: T.goldDim,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: "50%",
                      background: `linear-gradient(135deg, ${T.gold}, ${T.goldLight})`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 12,
                      fontWeight: 700,
                      color: "#0d0d10",
                    }}
                  >
                    MP
                  </div>
                  <div>
                    <div
                      style={{ fontSize: 13, fontWeight: 700, color: T.text }}
                    >
                      Moazzam Pasha
                    </div>
                    <div style={{ fontSize: 10, color: T.muted }}>
                      moazzam@wheelzy.com
                    </div>
                  </div>
                </div>
              </div>
              <div style={{ padding: 6 }}>
                {DROP_ITEMS.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.button
                      onClick={() => router.push(item.href)}
                      key={i}
                      whileHover={{ background: T.iconBg, x: 2 }}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        width: "100%",
                        padding: "9px 10px",
                        borderRadius: 8,
                        border: "none",
                        background: "transparent",
                        cursor: "pointer",
                        fontSize: 13,
                        transition: "all 0.15s",
                        fontFamily: "inherit",
                      }}
                    >
                      <Icon size={14} color={T.muted} />
                      <span style={{ color: T.text }}>{item.label}</span>
                    </motion.button>
                  );
                })}
              </div>
              <div
                style={{ padding: 6, borderTop: `1px solid ${T.borderDim}` }}
              >
                <motion.button
                  onClick={() => {
                    clearSession();
                    router.push("/login");
                  }}
                  whileHover={{ background: T.dangerDim, x: 2 }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    width: "100%",
                    padding: "9px 10px",
                    borderRadius: 8,
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    fontSize: 13,
                    color: T.danger,
                    transition: "all 0.15s",
                    fontFamily: "inherit",
                  }}
                >
                  <LogOut size={14} />
                  <span>Log out</span>
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

// ─── Root Layout ──────────────────────────────────────────────────────────────
export default function WheelzyLayout({ children }) {
  const { isDark, T, setIsDark } = useTheme();
  const [collapsed, setCollapsed] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const handleRefresh = useCallback(() => {
    if (refreshing) return;
    setRefreshing(true);
    // Brief visual feedback then reload the page
    setTimeout(() => window.location.reload(), 400);
  }, [refreshing]);

  useEffect(() => {
    const check = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (!mobile) setMobileOpen(false);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        background: T.bg,
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif",
        overflow: "hidden",
        transition: "background 0.3s, color 0.3s",
      }}
    >
      {/* Desktop sidebar — always in flow */}
      {!isMobile && (
        <Sidebar
          T={T}
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
        />
      )}

      {/* Mobile sidebar — fixed overlay */}
      {isMobile && (
        <>
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileOpen(false)}
                style={{
                  position: "fixed",
                  inset: 0,
                  background: "rgba(0,0,0,0.55)",
                 zIndex: 9996,
                  backdropFilter: "blur(2px)",
                }}
              />
            )}
          </AnimatePresence>
          <motion.div
            animate={{ x: mobileOpen ? 0 : -300 }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              bottom: 0,
              width: 260,
              zIndex: 9997,
            }}
          >
            <Sidebar
              T={T}
              collapsed={false}
              setCollapsed={setCollapsed}
              mobileOpen={mobileOpen}
              setMobileOpen={setMobileOpen}
            />
          </motion.div>
        </>
      )}

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          minWidth: 0,
        }}
      >
        <Header
          T={T}
          isDark={isDark}
          setIsDark={setIsDark}
          onRefresh={handleRefresh}
          refreshing={refreshing}
          dropOpen={dropOpen}
          setDropOpen={setDropOpen}
          notifOpen={notifOpen}
          setNotifOpen={setNotifOpen}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
          isMobile={isMobile}
        />
        <main
          style={{
            flex: 1,
            overflowY: "auto",
            overflowX: "hidden",
            padding: "28px 24px 48px",
            transition: "background 0.3s",
            background: T.bg,
            color: T.text,
          }}
        >
          {children}
        </main>
      </div>

      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${T.borderDim}; border-radius: 4px; }
      `}</style>
    </div>
  );
}
