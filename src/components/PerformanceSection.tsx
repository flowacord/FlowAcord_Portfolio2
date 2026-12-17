"use client";

import React from "react";

export default function PerformanceSection() {
  return (
    <section id="benchmarks" style={{ padding: "100px 0", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="site-wrapper">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="tag-badge tag-badge-center">
            <span>[</span> 04 / PERFORMANCE <span>]</span>
          </div>
          <h2 className="section-title section-title-center">
            Purpose beats scale.
          </h2>
          <p className="section-subtitle section-subtitle-center" style={{ marginTop: "16px" }}>
            Specialized small models fine-tuned for code outperform bloated generalist
            cloud models while using a fraction of compute.
          </p>
        </div>

        {/* Split: Features on Left, Terminal Benchmark on Right */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: "54px",
            alignItems: "center",
          }}
        >
          {/* Left: 3 Feature highlights */}
          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            {[
              {
                num: "01",
                title: "Code-exclusive training corpora",
                desc: "No conversational filler. Models fine-tuned exclusively on verified syntax trees, unit tests, and production repositories.",
              },
              {
                num: "02",
                title: "Deep repository context indexing",
                desc: "Instant AST symbol graphs and vector indexing computed directly on your NVMe drive with zero cloud uploads.",
              },
              {
                num: "03",
                title: "Zero-loss quantization kernels",
                desc: "Custom 4-bit and 8-bit quantization engines tailored for code generation maintain identical pass@1 accuracy.",
              },
            ].map((feat, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  gap: "18px",
                  padding: "16px 0",
                  borderBottom: idx < 2 ? "1px solid var(--border-subtle)" : "none",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "var(--accent)",
                    paddingTop: "2px",
                  }}
                >
                  [ {feat.num} ]
                </div>
                <div>
                  <h4 style={{ fontSize: "17px", fontWeight: 700, color: "var(--ink)", marginBottom: "6px" }}>
                    {feat.title}
                  </h4>
                  <p style={{ fontSize: "14px", lineHeight: "1.6", color: "var(--ink-2)" }}>
                    {feat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Terminal Benchmark Box */}
          <div
            className="enterprise-card"
            style={{
              padding: "36px 32px",
              borderRadius: "14px",
            }}
          >
            {/* Terminal Title Bar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 18px",
                backgroundColor: "#110E2E",
                borderBottom: "1px solid var(--border-dark)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#FF5F56", display: "inline-block" }} />
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#FFBD2E", display: "inline-block" }} />
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#27C93F", display: "inline-block" }} />
                <span
                  style={{
                    marginLeft: "12px",
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    color: "var(--ink-3)",
                  }}
                >
                  flowacord-cli — benchmark
                </span>
              </div>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "10px",
                  color: "var(--state-good)",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <span className="status-dot-green" />
                ONLINE
              </span>
            </div>

            {/* Terminal Body */}
            <div
              style={{
                padding: "24px",
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
                lineHeight: "1.8",
                color: "#E5E5E5",
              }}
            >
              <div style={{ color: "var(--accent)", marginBottom: "12px" }}>
                $ flowacord bench --model qwen-2.5-coder-7b
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                <span style={{ color: "var(--ink-3)" }}>ACTIVE_MODEL:</span>
                <span style={{ color: "var(--ink)", fontWeight: 600 }}>Qwen 2.5 Coder 7B (Q4_K_M)</span>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                <span style={{ color: "var(--ink-3)" }}>INFERENCE_SPEED:</span>
                <span style={{ color: "var(--state-good)", fontWeight: 700 }}>84.2 tokens / sec</span>
              </div>

              {/* Progress bar visual */}
              <div
                style={{
                  width: "100%",
                  height: "8px",
                  backgroundColor: "#16133B",
                  borderRadius: "4px",
                  overflow: "hidden",
                  margin: "6px 0 14px 0",
                }}
              >
                <div
                  style={{
                    width: "82%",
                    height: "100%",
                    background: "linear-gradient(90deg, var(--brand-primary), var(--accent))",
                    borderRadius: "4px",
                  }}
                />
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                <span style={{ color: "var(--ink-3)" }}>FIRST_TOKEN_LATENCY:</span>
                <span style={{ color: "var(--accent)", fontWeight: 600 }}>18.4 ms</span>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                <span style={{ color: "var(--ink-3)" }}>NETWORK_PING:</span>
                <span style={{ color: "var(--state-good)", fontWeight: 600 }}>0.0 ms (Air-Gapped)</span>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                <span style={{ color: "var(--ink-3)" }}>MEMORY_FOOTPRINT:</span>
                <span style={{ color: "var(--ink)" }}>4.8 GB / 16.0 GB Unified RAM</span>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--ink-3)" }}>TELEMETRY_EGRESS:</span>
                <span style={{ color: "var(--state-good)", fontWeight: 600 }}>0 bytes sent</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
