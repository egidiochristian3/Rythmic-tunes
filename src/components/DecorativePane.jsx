// src/components/DecorativePane.jsx
import React from "react";
import "./decorative.css";

export default function DecorativePane() {
  return (
    <div className="decorative-pane" aria-hidden="true">
      <div className="decorative-gradient" />
      <svg className="decorative-blobs" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="rgba(155, 81, 224, 0.15)" />
            <stop offset="100%" stopColor="rgba(255, 107, 198, 0.12)" />
          </linearGradient>
        </defs>

        <g fill="url(#g1)">
          <ellipse className="blob blob-1" cx="620" cy="120" rx="260" ry="100" />
          <ellipse className="blob blob-2" cx="720" cy="360" rx="220" ry="130" />
          <ellipse className="blob blob-3" cx="480" cy="480" rx="160" ry="90" />
        </g>
      </svg>
    </div>
  );
}
