"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import { MotionConfig } from "framer-motion";

/** The site's one easing curve, for the few animations that run through framer-motion. */
export const customEase: [number, number, number, number] = [0.24, 1, 0.4, 1];

/*
 * Scroll reveals.
 *
 * Everything is visible in the HTML the server sends, so the page reads fully without JavaScript.
 * When the page starts, only blocks that are still below the screen are held back; each one rises
 * into place as its top edge comes into view. One shared, frame-throttled scroll check drives them
 * all, and it also shows anything the visitor has already scrolled past, so a quick flick, an anchor
 * jump or a restored scroll position can never leave a section blank.
 */
const REVEAL_LINE = 0.92; // fraction of the viewport height

const waiting = new Set<HTMLElement>();
let sweepFrame = 0;

function sweep() {
  sweepFrame = 0;
  const line = window.innerHeight * REVEAL_LINE;
  waiting.forEach((el) => {
    if (el.getBoundingClientRect().top < line) {
      waiting.delete(el);
      el.removeAttribute("data-wait");
    }
  });
  if (waiting.size === 0) {
    window.removeEventListener("scroll", scheduleSweep);
    window.removeEventListener("resize", scheduleSweep);
  }
}

function scheduleSweep() {
  if (!sweepFrame) sweepFrame = requestAnimationFrame(sweep);
}

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.setAttribute("data-wait", "");
    if (waiting.size === 0) {
      window.addEventListener("scroll", scheduleSweep, { passive: true });
      window.addEventListener("resize", scheduleSweep);
    }
    waiting.add(el);
    scheduleSweep();
    return () => {
      waiting.delete(el);
      el.removeAttribute("data-wait");
    };
  }, []);
  return ref;
}

/** Honours the visitor's reduced-motion setting for every framer-motion animation on the page. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

type WrapperProps = {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

/** A block that rises into place the first time it is scrolled to. */
export function FadeInWhenVisible({ children, className = "", style }: WrapperProps) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`reveal ${className}`} style={style}>
      {children}
    </div>
  );
}

/** Like FadeInWhenVisible, but its StaggerItem children arrive one after the other. */
export function StaggerContainer({ children, className = "", style }: WrapperProps) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`reveal-group ${className}`} style={style}>
      {children}
    </div>
  );
}

export function StaggerItem({ children, className = "", style }: WrapperProps) {
  return (
    <div className={`reveal-item ${className}`} style={style}>
      {children}
    </div>
  );
}
