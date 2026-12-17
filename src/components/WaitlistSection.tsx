"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function WaitlistSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section id="waitlist" style={{ padding: "100px 0", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="site-wrapper">
        <div style={{ maxWidth: "680px", margin: "0 auto", textAlign: "center" }}>
          {/* Tag */}
          <div className="tag-badge tag-badge-center">
            <span>[</span> 07 / ACCESS <span>]</span>
          </div>

          <h2 className="section-title section-title-center">
            Flowacord is almost ready.
          </h2>

          <p className="section-subtitle section-subtitle-center" style={{ marginTop: "16px", marginBottom: "40px" }}>
            We&apos;re granting early access in batches. Join the queue to receive preview binaries
            and private documentation.
          </p>

          {submitted ? (
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                backgroundColor: "#0D1E16",
                border: "1px solid var(--state-good)",
                padding: "16px 28px",
                borderRadius: "9999px",
                color: "var(--state-good)",
                fontFamily: "var(--font-mono)",
                fontSize: "14px",
              }}
            >
              <CheckCircle2 size={18} />
              You&apos;re on the list. We will send your preview build shortly.
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              style={{
                display: "flex",
                gap: "10px",
                maxWidth: "480px",
                margin: "0 auto",
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              <input
                type="email"
                required
                placeholder="Enter your email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  flex: "1 1 280px",
                  padding: "14px 20px",
                  borderRadius: "9999px",
                  backgroundColor: "var(--surface)",
                  border: "1px solid var(--border-light)",
                  color: "#FFFFFF",
                  fontSize: "14px",
                  outline: "none",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border-light)")}
              />

              <button
                type="submit"
                className="btn-primary"
                style={{
                  padding: "14px 28px",
                  borderRadius: "9999px",
                  fontSize: "14px",
                  fontWeight: 700,
                }}
              >
                Join waitlist
                <ArrowRight size={16} />
              </button>
            </form>
          )}

          <div
            style={{
              marginTop: "20px",
              fontSize: "12px",
              color: "var(--ink-3)",
              fontFamily: "var(--font-mono)",
            }}
          >
            Zero spam. Unsubscribe at any time. Offline verification key provided upon invite.
          </div>
        </div>
      </div>
    </section>
  );
}
