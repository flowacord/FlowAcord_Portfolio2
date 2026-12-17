"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, X } from "lucide-react";
import { customEase } from "./MotionWrappers";

type ToastProps = {
  open: boolean;
  title: string;
  message: string;
  onClose: () => void;
  /** How long it stays on screen; the countdown pauses while the pointer is over it. */
  durationMs?: number;
};

/**
 * A confirmation that slides up at the bottom of the screen and closes itself. It is drawn at the
 * top of the page (a portal), because a fixed position inside an animated, transformed section
 * would be placed relative to that section instead of the screen.
 */
export default function Toast({ open, title, message, onClose, durationMs = 7000 }: ToastProps) {
  const [mounted, setMounted] = useState(false);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open || paused) return;
    const timer = window.setTimeout(onClose, durationMs);
    return () => window.clearTimeout(timer);
  }, [open, paused, durationMs, onClose]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    // Always present, so screen readers announce the message as soon as it appears
    <div
      role="status"
      aria-live="polite"
      style={{
        position: "fixed",
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 60,
        display: "flex",
        justifyContent: "center",
        padding: "0 16px max(20px, env(safe-area-inset-bottom))",
        pointerEvents: "none",
      }}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            className="toast"
            key="toast"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
            transition={{ duration: 0.3, ease: customEase }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            style={{
              pointerEvents: "auto",
              width: "100%",
              maxWidth: "420px",
              display: "flex",
              alignItems: "flex-start",
              gap: "12px",
              padding: "14px 10px 14px 16px",
              borderRadius: "var(--radius-box)",
              backgroundColor: "var(--surface-raised)",
              border: "1px solid var(--line-strong)",
              boxShadow: "var(--shadow-float)",
              color: "var(--ink)",
              fontFamily: "var(--font-sans)",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                flexShrink: 0,
                width: "26px",
                height: "26px",
                marginTop: "1px",
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                backgroundColor: "rgba(19, 111, 76, 0.12)",
                color: "var(--state-good)",
              }}
            >
              <Check size={16} strokeWidth={2} />
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ margin: 0, fontSize: "15px", fontWeight: 600, lineHeight: 1.4 }}>{title}</p>
              <p style={{ margin: "2px 0 0", fontSize: "14px", lineHeight: 1.5, color: "var(--ink-2)" }}>
                {message}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              style={{
                flexShrink: 0,
                width: "44px",
                height: "44px",
                marginTop: "-8px",
                display: "grid",
                placeItems: "center",
                border: "none",
                borderRadius: "8px",
                background: "transparent",
                color: "var(--ink-2)",
                cursor: "pointer",
              }}
            >
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>,
    document.body,
  );
}
