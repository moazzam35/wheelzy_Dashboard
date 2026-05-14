"use client";
import { createContext, useContext, useState, useEffect, useCallback } from "react";

// ─── Token factory ────────────────────────────────────────────────────────────
export const mkTheme = (dark) =>
  dark
    ? {
        bg: "#0d0d10", surface: "#111115", surface2: "#18181e",
        border: "rgba(201,168,76,0.18)", borderDim: "rgba(255,255,255,0.06)",
        text: "#f0ede8", muted: "#5a5a68", gold: "#c9a84c", goldLight: "#e2c16e",
        goldDim: "rgba(201,168,76,0.13)", iconDim: "#6b6b78",
        headerBg: "rgba(13,13,16,0.96)", iconBg: "rgba(255,255,255,0.05)",
        iconBorder: "rgba(255,255,255,0.09)", dropBg: "#16161b",
        danger: "#e05252", dangerDim: "rgba(224,82,82,0.12)",
        green: "#4ade80", greenDim: "rgba(74,222,128,0.12)",
        blue: "#60a5fa", blueDim: "rgba(96,165,250,0.12)",
        violet: "#a78bfa", violetDim: "rgba(167,139,250,0.12)",
        yellow: "#fbbf24", yellowDim: "rgba(251,191,36,0.12)",
        // listing-page extras
        card: "#141318", cardHi: "#1A1820",
        borderHi: "rgba(255,255,255,0.12)", borderGold: "rgba(212,168,83,0.4)",
        white: "#F5F0E8", hi: "#D8D0BF", mid: "#6B6560", dim: "#2E2B28",
        goldBright: "#E2C06A", goldLo: "#2A1F08", goldGlow: "rgba(201,168,76,0.18)",
        red: "#C0392B", redLo: "rgba(192,57,43,0.1)",
        emerald: "#2ECC71", emerLo: "#0D2E1A",
        shadow: "0 4px 24px rgba(0,0,0,0.6)", shadowLg: "0 16px 48px rgba(0,0,0,0.85)",
        // dashboard-page extras
        bgGrad: "linear-gradient(135deg, #0d0d10 0%, #111115 60%, #0a0a0d 100%)",
        glass: "rgba(17,17,21,0.88)", glassHi: "rgba(22,22,28,0.94)", glassDim: "rgba(13,13,16,0.75)",
        borderHiGold: "rgba(201,168,76,0.32)", borderLoGold: "rgba(201,168,76,0.08)",
        hi2: "#f0ede8", mid2: "#5a5a68", dim2: "#3d3d48", dimmer: "#252528",
        blueGlow: "rgba(96,165,250,0.22)",
        cyan: "#c9a84c", cyanDim: "rgba(201,168,76,0.11)",
        // ai-assistant extras
        inputBg: "rgba(255,255,255,0.04)", aiBubble: "rgba(255,255,255,0.04)",
        aiBorder: "rgba(255,255,255,0.08)",
        userBubble: "linear-gradient(135deg,#c9a84c,#a8873a)", glow: "rgba(201,168,76,0.15)",
      }
    : {
        bg: "#f2f0eb", surface: "#ffffff", surface2: "#f5f3ee",
        border: "rgba(184,150,63,0.22)", borderDim: "rgba(0,0,0,0.07)",
        text: "#1a1a1a", muted: "#888880", gold: "#b8963f", goldLight: "#c9a84c",
        goldDim: "rgba(184,150,63,0.11)", iconDim: "#888880",
        headerBg: "rgba(242,240,235,0.96)", iconBg: "rgba(0,0,0,0.04)",
        iconBorder: "rgba(0,0,0,0.09)", dropBg: "#ffffff",
        danger: "#dc2626", dangerDim: "rgba(220,38,38,0.09)",
        green: "#16a34a", greenDim: "rgba(22,163,74,0.10)",
        blue: "#2563eb", blueDim: "rgba(37,99,235,0.10)",
        violet: "#7c3aed", violetDim: "rgba(124,58,237,0.10)",
        yellow: "#d97706", yellowDim: "rgba(217,119,6,0.10)",
        // listing-page extras
        card: "#ffffff", cardHi: "#f5f3ee",
        borderHi: "rgba(0,0,0,0.12)", borderGold: "rgba(184,150,63,0.35)",
        white: "#1a1a1a", hi: "#333333", mid: "#888880", dim: "#d1cfc9",
        goldBright: "#c9a84c", goldLo: "rgba(184,150,63,0.08)", goldGlow: "rgba(184,150,63,0.12)",
        red: "#dc2626", redLo: "rgba(220,38,38,0.08)",
        emerald: "#16a34a", emerLo: "rgba(22,163,74,0.08)",
        shadow: "0 4px 24px rgba(0,0,0,0.08)", shadowLg: "0 16px 48px rgba(0,0,0,0.12)",
        // dashboard-page extras
        bgGrad: "linear-gradient(135deg, #f2f0eb 0%, #f5f3ee 60%, #eeece7 100%)",
        glass: "rgba(255,255,255,0.88)", glassHi: "rgba(255,255,255,0.94)", glassDim: "rgba(242,240,235,0.75)",
        borderHiGold: "rgba(184,150,63,0.32)", borderLoGold: "rgba(184,150,63,0.08)",
        hi2: "#1a1a1a", mid2: "#888880", dim2: "#aaa89f", dimmer: "#d1cfc9",
        blueGlow: "rgba(37,99,235,0.15)",
        cyan: "#b8963f", cyanDim: "rgba(184,150,63,0.11)",
        // ai-assistant extras
        inputBg: "rgba(0,0,0,0.03)", aiBubble: "rgba(0,0,0,0.03)",
        aiBorder: "rgba(0,0,0,0.07)",
        userBubble: "linear-gradient(135deg,#b8963f,#9a7d34)", glow: "rgba(184,150,63,0.12)",
      };

// ─── Context ──────────────────────────────────────────────────────────────────
export const ThemeContext = createContext({
  isDark: true,
  T: mkTheme(true),
  setIsDark: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

// ─── Provider ─────────────────────────────────────────────────────────────────
export function ThemeProvider({ children }) {
  const [isDark, setIsDarkState] = useState(true);

  // Load persisted theme on mount
  useEffect(() => {
    const saved = localStorage.getItem("wheelzy-theme");
    if (saved === "light") setIsDarkState(false);
    else if (saved === "dark") setIsDarkState(true);
  }, []);

  // Listen for theme changes dispatched from any page (same tab cross-component sync)
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === "wheelzy-theme") {
        setIsDarkState(e.newValue !== "light");
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const setIsDark = useCallback((value) => {
    setIsDarkState(value);
    localStorage.setItem("wheelzy-theme", value ? "dark" : "light");
    // Notify all other components listening in the same tab
    window.dispatchEvent(
      new StorageEvent("storage", { key: "wheelzy-theme", newValue: value ? "dark" : "light" })
    );
  }, []);

  const T = mkTheme(isDark);

  return (
    <ThemeContext.Provider value={{ isDark, T, setIsDark }}>
      {children}
    </ThemeContext.Provider>
  );
}
