"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

export type ThemedSelectOption<V extends string> = {
  value: V;
  label: string;
  /** A short line under the label that helps the visitor choose */
  hint?: string;
};

type ThemedSelectProps<V extends string> = {
  /** The button's id, so a <label htmlFor> can point at it */
  id: string;
  options: readonly ThemedSelectOption<V>[];
  value: V | "";
  placeholder: string;
  onChange: (value: V) => void;
  invalid?: boolean;
  describedBy?: string;
  /** The look of the closed box, shared with the form's other fields */
  style?: React.CSSProperties;
};

const FOCUS_RING = "0 0 0 3px rgba(113, 102, 243, 0.28)";

/**
 * A dropdown drawn in the site's colours. A native <select> opens the browser's own white list,
 * which can't be styled, so this follows the WAI-ARIA "select-only combobox" pattern instead:
 * focus stays on the button, and the arrow keys, Home, End, Enter, Space, Escape and Tab work the
 * way they do in a native dropdown.
 */
export default function ThemedSelect<V extends string>({
  id,
  options,
  value,
  placeholder,
  onChange,
  invalid,
  describedBy,
  style,
}: ThemedSelectProps<V>) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const reduceMotion = useReducedMotion();

  const listId = `${id}-list`;
  const optionId = (index: number) => `${id}-option-${index}`;
  const selectedIndex = options.findIndex((option) => option.value === value);
  const selected = selectedIndex >= 0 ? options[selectedIndex] : null;
  const last = options.length - 1;

  const openList = (index = Math.max(selectedIndex, 0)) => {
    setActiveIndex(index);
    setOpen(true);
  };

  const choose = (index: number) => {
    onChange(options[index].value);
    setOpen(false);
  };

  // A click or tap anywhere else closes it
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // If the list opens below the bottom of the screen, scroll just enough to show it
  useEffect(() => {
    if (open) listRef.current?.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
  }, [open, reduceMotion]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openList();
      } else if (e.key === "Home") {
        e.preventDefault();
        openList(0);
      } else if (e.key === "End") {
        e.preventDefault();
        openList(last);
      }
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActiveIndex((index) => Math.min(index + 1, last));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActiveIndex((index) => Math.max(index - 1, 0));
        break;
      case "Home":
        e.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
        e.preventDefault();
        setActiveIndex(last);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        choose(activeIndex);
        break;
      case "Escape":
        // Stops here, so it doesn't also close anything else listening for Escape
        e.preventDefault();
        e.stopPropagation();
        setOpen(false);
        break;
      case "Tab":
        // Like a native dropdown: keep the highlighted choice, then move on as usual
        choose(activeIndex);
        break;
    }
  };

  return (
    <div ref={wrapperRef} style={{ position: "relative" }}>
      <button
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open ? optionId(activeIndex) : undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        // Space is handled on key down; this stops the button's own click when the key comes up
        onKeyUp={(e) => {
          if (e.key === " ") e.preventDefault();
        }}
        className="demo-field"
        style={{
          ...style,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          textAlign: "left",
          cursor: "pointer",
          boxShadow: open ? FOCUS_RING : undefined,
        }}
      >
        <span
          style={{
            minWidth: 0,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            color: selected ? "#fff" : "var(--text-gray-400)",
          }}
        >
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          size={18}
          aria-hidden="true"
          style={{
            flexShrink: 0,
            color: "var(--brand-light)",
            transition: "transform 0.2s ease",
            transform: open ? "rotate(180deg)" : "none",
          }}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-labelledby={id}
            initial={{ opacity: 0, y: reduceMotion ? 0 : -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -4 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            style={{
              position: "absolute",
              top: "calc(100% + 6px)",
              left: 0,
              right: 0,
              zIndex: 30,
              margin: 0,
              padding: "6px",
              listStyle: "none",
              backgroundColor: "#110F2B",
              border: "1px solid rgba(159, 142, 244, 0.28)",
              borderRadius: "12px",
              boxShadow: "0 18px 40px rgba(0, 0, 0, 0.55)",
              fontFamily: "var(--font-sans)",
            }}
          >
            {options.map((option, index) => {
              const isSelected = option.value === value;
              const isActive = index === activeIndex;
              return (
                <li
                  key={option.value}
                  id={optionId(index)}
                  role="option"
                  aria-selected={isSelected}
                  // Keeps focus on the button, so the keyboard still works after a click
                  onPointerDown={(e) => e.preventDefault()}
                  onPointerMove={() => setActiveIndex(index)}
                  onClick={() => choose(index)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    backgroundColor: isActive ? "rgba(113, 102, 243, 0.18)" : "transparent",
                    transition: "background-color 0.12s ease",
                  }}
                >
                  <span style={{ minWidth: 0 }}>
                    <span
                      style={{
                        display: "block",
                        fontSize: "15px",
                        fontWeight: 600,
                        lineHeight: 1.35,
                        color: "var(--text-white)",
                      }}
                    >
                      {option.label}
                    </span>
                    {option.hint && (
                      <span
                        style={{
                          display: "block",
                          marginTop: "2px",
                          fontSize: "13px",
                          lineHeight: 1.4,
                          color: "var(--text-gray-300)",
                        }}
                      >
                        {option.hint}
                      </span>
                    )}
                  </span>
                  {isSelected && (
                    <Check size={16} strokeWidth={2.5} aria-hidden="true" style={{ flexShrink: 0, color: "var(--brand-light)" }} />
                  )}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
