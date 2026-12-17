"use client";

import React from "react";

export default function HardwareSection() {
  return (
    <section id="hardware" style={{ padding: "100px 0", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="site-wrapper">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="tag-badge tag-badge-center">
            <span>[</span> 05 / HARDWARE <span>]</span>
          </div>
          <h2 className="section-title section-title-center">
            Your machine, unleashed.
          </h2>
        </div>

        {/* 6-Card 3x2 Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "24px",
            marginBottom: "64px",
          }}
        >
          {[
            {
              tag: "01",
              title: "Apple Silicon Native",
              desc: "Optimized for Metal 3 and Apple Unified Memory. Reaches peak memory bandwidth on M1, M2, M3, and M4 Max & Ultra chips.",
            },
            {
              tag: "02",
              title: "NVIDIA TensorRT & CUDA",
              desc: "High-throughput CUDA acceleration for RTX 30-series, 40-series, and dedicated workstation GPUs with FP16/INT8 kernels.",
            },
            {
              tag: "03",
              title: "AVX-512 & CPU Fallback",
              desc: "High-speed quantized execution via SIMD and AMX instructions on modern x86 and ARM CPUs when GPU is unavailable.",
            },
            {
              tag: "04",
              title: "Quantized 4-bit / 8-bit Models",
              desc: "Advanced Q4_K_M and Q8 quantization fits 7B to 14B state-of-the-art coding models comfortably in 8GB to 16GB RAM.",
            },
            {
              tag: "05",
              title: "Zero Telemetry by Default",
              desc: "Engineered with strict network isolation. Zero background diagnostics, phone-home sockets, or metadata collection.",
            },
            {
              tag: "06",
              title: "Single Binary Deployment",
              desc: "Self-contained executable with bundled runtime. No Python environment conflicts, conda packages, or driver mismatches.",
            },
          ].map((card, idx) => (
            <div
              key={idx}
              className="enterprise-card"
              style={{
                padding: "28px 24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "16px",
                borderRadius: "14px",
              }}
            >

              <div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    fontWeight: 700,
                    color: "var(--accent)",
                    marginBottom: "12px",
                  }}
                >
                  [ {card.tag} ]
                </div>
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: 700,
                    color: "var(--ink)",
                    marginBottom: "8px",
                  }}
                >
                  {card.title}
                </h3>
                <p
                  style={{
                    fontSize: "13px",
                    lineHeight: "1.6",
                    color: "var(--ink-2)",
                  }}
                >
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 4-Metric Stat Bar */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            border: "1px solid var(--border-dark)",
            borderRadius: "12px",
            backgroundColor: "var(--ground-soft)",
            overflow: "hidden",
          }}
        >
          {[
            { tag: "PING", value: "0ms", label: "Network Latency" },
            { tag: "LOCAL", value: "100%", label: "Air-Gapped Execution" },
            { tag: "COST", value: "$0", label: "Monthly API Bills" },
            { tag: "PEAK", value: "120+", label: "Tokens Per Second" },
          ].map((stat, idx) => (
            <div
              key={idx}
              style={{
                padding: "28px 24px",
                borderRight: idx < 3 ? "1px solid var(--border-dark)" : "none",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "var(--accent)",
                }}
              >
                [ {stat.tag} ]
              </div>
              <div
                style={{
                  fontSize: "36px",
                  fontWeight: 800,
                  color: "var(--ink)",
                  fontFamily: "var(--font-mono)",
                  letterSpacing: "-0.03em",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: "13px",
                  color: "var(--ink-3)",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
