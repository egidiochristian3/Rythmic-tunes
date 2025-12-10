// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Load user from localStorage safely
  const getInitialUser = () => {
    try {
      const raw = localStorage.getItem("rt_user");
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      // if parsing fails, clear the bad data and return null
      try { localStorage.removeItem("rt_user"); } catch {}
      return null;
    }
  };

  const [user, setUser] = useState(getInitialUser);

  // Persist user to localStorage whenever it changes
  useEffect(() => {
    try {
      if (user) localStorage.setItem("rt_user", JSON.stringify(user));
      else localStorage.removeItem("rt_user");
    } catch (err) {
      // silently ignore storage errors (e.g. private mode)
      console.warn("Auth: could not persist user", err);
    }
  }, [user]);

  // Login function (returns object for status like your code)
  const login = ({ name, email }) => {
    if (!name || !email) {
      return { ok: false, reason: "Enter name and email" };
    }

    const newUser = { name: String(name).trim(), email: String(email).trim() };
    setUser(newUser);
    return { ok: true };
  };

  // Logout function
  const logout = () => {
    setUser(null);
    try { localStorage.removeItem("rt_user"); } catch {}
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook to consume auth context
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an <AuthProvider>");
  }
  return ctx;
}