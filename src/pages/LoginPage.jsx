// src/pages/LoginPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function LoginPage() {
  const { login } = useAuth();
  const nav = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);

    // simulate small delay for UX
    setTimeout(() => {
      const res = login({ name: name.trim(), email: email.trim() });
      setLoading(false);
      if (!res.ok) {
        setErr(res.reason || "Failed to log in");
        return;
      }
      // navigate to the main library/home after successful login
      nav("/library", { replace: true });
    }, 450);
  };

  return (
    <div className="login-page library-page">
      <div className="login-hero" style={{ display: "grid", gridTemplateColumns: "1fr 420px", gap: 40, alignItems: "center" }}>
        {/* Left: decorative / animated area */}
        <div style={{ padding: "2rem" }}>
          <div className="logo-hero">
            <div className="logo-bubble">
              <div className="logo-inner">RT</div>
            </div>
            <h1 style={{ marginTop: 20, fontSize: "2.2rem" }}>Welcome to Rhythmic Tunes</h1>
            <p style={{ marginTop: 8, color: "rgba(240,248,255,0.8)" }}>
              Your melodic companion — sign in to continue and access your library & playlists.
            </p>

            <div className="login-animation" aria-hidden style={{ marginTop: 28 }}>
              {/* simple visualizer-like animated bars */}
              <div className="bars">
                <span className="bar b1" />
                <span className="bar b2" />
                <span className="bar b3" />
                <span className="bar b4" />
                <span className="bar b5" />
              </div>
            </div>
          </div>
        </div>

        {/* Right: login card */}
        <div className="login-card glass-card">
          <h2 className="login-title" style={{ marginTop: 0 }}>Sign in</h2>
          <p className="login-sub">Enter a display name and email to begin (demo-only).</p>

          <form onSubmit={handleSubmit} className="login-form" style={{ marginTop: 12 }}>
            <label className="field" style={{ display: "block", marginBottom: 10 }}>
              <div className="field-label">Display name</div>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Sarah"
                className="field-input"
                autoFocus
              />
            </label>

            <label className="field" style={{ display: "block", marginBottom: 8 }}>
              <div className="field-label">Email</div>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="field-input"
                type="email"
              />
            </label>

            {err && <div className="login-error" style={{ color: "#ff8a8a", marginTop: 6 }}>{err}</div>}

            <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
              <button className="btn btn-primary" type="submit" disabled={loading}>
                {loading ? "Signing in…" : "Sign in"}
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setName("");
                  setEmail("");
                  setErr("");
                }}
              >
                Clear
              </button>
            </div>

            <p className="login-legal" style={{ marginTop: 12, fontSize: 12, opacity: 0.8 }}>
              By entering you agree to a demo-only session (no real auth).
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}