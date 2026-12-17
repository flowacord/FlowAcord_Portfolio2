"use client";

import React from "react";
import { Zap, ShieldCheck, WifiOff } from "lucide-react";

export default function OfflineSection() {
  return (
    <section id="offline" style={{ padding: "100px 0", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="site-wrapper">
        {/* Top Split: Dial HUD on Left, Headline on Right */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "54px",
            alignItems: "center",
            marginBottom: "80px",
          }}
        >
          {/* Left: Orbital Dial / Gauge HUD */}
          <div
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "380px",
              aspectRatio: "1/1",
              margin: "0 auto",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 360 360"
              style={{ overflow: "visible" }}
            >
              {/* Concentric Gauge Arcs */}
              <circle cx="180" cy="180" r="160" fill="none" stroke="#1A1838" strokeWidth="2" strokeDasharray="4 4" />
              <circle cx="180" cy="180" r="130" fill="none" stroke="#25224A" strokeWidth="1" />
              <path
                d="M 60 180 A 120 120 0 0 1 300 180"
                fill="none"
                stroke="var(--brand-primary)"
                strokeWidth="2.5"
                strokeDasharray="6 3"
                opacity="0.85"
              />
              <circle cx="180" cy="180" r="90" fill="none" stroke="#1F1B3E" strokeWidth="1.5" />

              {/* Radial Calibration Lines */}
              {[...Array(36)].map((_, i) => {
                const angle = (i * 10 * Math.PI) / 180;
                const r1 = i % 3 === 0 ? 140 : 148;
                const r2 = 158;
                const x1 = Math.round((180 + r1 * Math.cos(angle)) * 100) / 100;
                const y1 = Math.round((180 + r1 * Math.sin(angle)) * 100) / 100;
                const x2 = Math.round((180 + r2 * Math.cos(angle)) * 100) / 100;
                const y2 = Math.round((180 + r2 * Math.sin(angle)) * 100) / 100;
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={i % 9 === 0 ? "var(--accent)" : "#2E2A5C"}
                    strokeWidth={i % 9 === 0 ? "2" : "1"}
                  />
                );
              })}

              {/* Central Telemetry readout */}
              <circle cx="180" cy="180" r="50" fill="#0C0A24" stroke="var(--brand-border)" strokeWidth="1" />
              <text x="180" y="174" textAnchor="middle" fill="#f5f5f5" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)">
                OFFLINE
              </text>
              <text x="180" y="192" textAnchor="middle" fill="var(--state-good)" fontSize="10" fontFamily="var(--font-mono)">
                AIR-GAPPED
              </text>

              {/* Clean abstract data ring */}
            </svg>
          </div>

          {/* Right: Headline & Description */}
          <div>
            <div className="tag-badge">
              <span>[</span> 03 / OFFLINE <span>]</span>
            </div>
            <h2 className="section-title">
              Work offline.
            </h2>
            <p className="section-subtitle" style={{ marginTop: "20px", fontSize: "18px" }}>
              On a flight at 35,000 feet, in a remote cabin, or in a high-security air-gapped facility.
              Flowacord requires zero internet connection to function at full capacity.
            </p>
          </div>
        </div>

        {/* 3 Column Feature Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "28px",
          }}
        >
          {[
            {
              icon: Zap,
              tag: "ZERO LATENCY",
              title: "Sub-10ms token generation",
              desc: "Tokens generate immediately from local unified VRAM, eliminating packet transport lag completely.",
            },
            {
              icon: ShieldCheck,
              tag: "AIR-GAPPED",
              title: "Strict privacy compliance",
              desc: "Deploy in restricted government, financial, or defense environments with zero egress.",
            },
            {
              icon: WifiOff,
              tag: "NO DOWNTIME",
              title: "Immune to cloud outages",
              desc: "When cloud APIs suffer global service disruptions, your editor stays responsive and productive.",
            },
          ].map((col, idx) => (
            <div
              key={idx}
              className="enterprise-card"
              style={{
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
                borderRadius: "14px",
              }}
            >

              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "var(--accent)",
                  letterSpacing: "0.08em",
                }}
              >
                [ {col.tag} ]
              </div>

              <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--ink)" }}>
                {col.title}
              </h3>

              <p style={{ fontSize: "13px", lineHeight: "1.6", color: "var(--ink-2)" }}>
                {col.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
