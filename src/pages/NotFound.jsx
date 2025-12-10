// src/pages/NotFound.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{
      minHeight: "70vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "3rem",
      background: "transparent",
    }}>
      <div style={{
        maxWidth: 760,
        textAlign: "center",
        color: "var(--alice, #f0f8ff)"
      }}>
        <h1 style={{ fontSize: "2.2rem", margin: 0 }}>Page not found</h1>
        <p style={{ opacity: 0.85, marginTop: 12 }}>
          The page you requested doesn't exist or was moved.
        </p>
        <div style={{ marginTop: 18 }}>
          <Link to="/library" className="btn btn-primary">Back to Library</Link>
          <Link to="/login" style={{ marginLeft: 12 }} className="btn btn-secondary">Sign in</Link>
        </div>
      </div>
    </div>
  );
}