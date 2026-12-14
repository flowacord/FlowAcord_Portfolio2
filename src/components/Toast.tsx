"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, X } from "lucide-react";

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
            key="toast"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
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
              borderRadius: "14px",
              backgroundColor: "#151333",
              border: "1px solid rgba(159, 142, 244, 0.3)",
              boxShadow: "0 18px 50px rgba(0, 0, 0, 0.55)",
              color: "var(--text-white)",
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
                backgroundColor: "rgba(0, 255, 136, 0.14)",
                color: "var(--accent-green)",
              }}
            >
              <Check size={15} strokeWidth={3} />
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ margin: 0, fontSize: "15px", fontWeight: 600, lineHeight: 1.4 }}>{title}</p>
              <p style={{ margin: "2px 0 0", fontSize: "14px", lineHeight: 1.5, color: "var(--text-gray-300)" }}>
                {message}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              style={{
                flexShrink: 0,
                width: "36px",
                height: "36px",
                marginTop: "-5px",
                display: "grid",
                placeItems: "center",
                border: "none",
                borderRadius: "8px",
                background: "transparent",
                color: "var(--text-gray-300)",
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
