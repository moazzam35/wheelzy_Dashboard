/**
 * Auth utilities for Wheelzy Dashboard
 * localStorage-based session management (client-side only)
 */

export const DEMO_CREDENTIALS = {
  admin: {
    email: "admin@wheelzy.com",
    password: "Admin@2025",
  },
  worker: {
    email: "driver@wheelzy.com",
    password: "Driver@2025",
  },
};

/** Returns true if a valid session exists in localStorage */
export function isLoggedIn() {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("isLoggedIn") === "true";
}

/** Returns the stored role ("admin" | "worker" | null) */
export function getUserRole() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("userRole");
}

/** Persist a successful login */
export function setSession(role) {
  if (typeof window === "undefined") return;
  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("userRole", role);
}

/** Clear the session (logout) */
export function clearSession() {
  if (typeof window === "undefined") return;
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("userRole");
}

/**
 * Validate credentials against demo data.
 * Returns the matched role ("admin" | "worker") or null.
 */
export function validateCredentials(email, password) {
  for (const [role, creds] of Object.entries(DEMO_CREDENTIALS)) {
    if (
      email.trim().toLowerCase() === creds.email.toLowerCase() &&
      password === creds.password
    ) {
      return role;
    }
  }
  return null;
}
