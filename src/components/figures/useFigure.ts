"use client";

import { useEffect, useRef } from "react";

/**
 * Draws a Hairline figure into an element once it is on the page and removes it again on unmount.
 * Returns the ref for the element and a ref to the figure's controls.
 */
export function useFigure<T extends { destroy(): void }>(make: (el: HTMLDivElement) => T) {
  const host = useRef<HTMLDivElement>(null);
  const figure = useRef<T | null>(null);
  const maker = useRef(make);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const drawn = maker.current(el);
    figure.current = drawn;
    return () => {
      drawn.destroy();
      figure.current = null;
    };
  }, []);

  return { host, figure };
}
