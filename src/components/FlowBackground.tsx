"use client";

import React, { useEffect, useRef } from "react";

/*
 * The moving ground behind the white parts of the page: one ribbon of fine lines in the logo's
 * tints, winding from side to side down the whole page and passing behind cards and pictures.
 * One canvas the size of the screen stays in place; the ribbon moves with the page.
 *
 * Behind words the lines go pale, so text is easy to read. Visitors who asked for less motion get
 * the same ribbon, standing still.
 *
 * Drawn with WebGL: the same lines on a 2D canvas made scrolling stutter. Where WebGL is missing,
 * the ground is simply white.
 */

/** Lists and tables that are kept calm as one block. */
const BLOCKS =
  ".hero-ctas, .hero-facts > div, .compare, .how-steps, .more > li, .section-actions, .industries > li, .faq";
/** Solid surfaces: they cover the lines, so words on them need no calm. */
const SURFACES = ".stage, .product, .bento-item, .demo, .section--band, .contact-stage, .footer";
/** Stays on the screen while the page scrolls, so its place is looked up again each time. */
const STICKY = ".split-aside";
/** Single lines of text that stand on the page itself. */
const LINES = "main h1, main h2, main p";

/** How much of the ribbon is taken away behind words. Large type can carry more of it. */
const TEXT_CALM = 0.88;
const HEADING_CALM = 0.64;
/** Space around words over which the ribbon comes back. */
const FADE = 44;
/** Grid on which that calm is worked out, then stretched softly over the screen. */
const CELL = 16;

/** The wide crossing of the ribbon sits here in the drawing; it is moved to where #products begins. */
const CROSSING = 1200;

/** From one edge of the ribbon to the other. */
const TINTS = ["--logo-lavender", "--logo-violet", "--logo-indigo"];

/** Points along each line. */
const STEPS = 120;

/* Each line is one instance, a strip two corners wide; its whole shape is worked out here. */
const VERTEX = `#version 300 es
precision highp float;
uniform vec2 size;      // of the screen, in CSS pixels
uniform float ratio;    // device pixels for each of those
uniform float shift;    // where the top of the screen is in the drawing
uniform float time;
uniform float count;    // lines in the ribbon
uniform float spread;   // narrower on small screens
uniform float thick;
uniform vec3 tints[3];
out vec2 at;
out float off;
out vec4 ink;

vec2 point(float y, float across) {
  float page = y + shift;
  float sway = 0.1 * sin(time);
  float middle = size.x * (0.5 + 0.6 * cos(page / 350.0 + 1.284 + sway)) + 24.0 * spread * sin(page / 170.0 + time);
  float wide = sin(page / 420.0 + 0.8 + 1.2 * sway);
  wide = spread * (102.0 + 323.0 * wide * wide);
  return vec2(middle + (across - 0.5) * wide + 14.0 * spread * sin(page / 130.0 + across * 4.0 + time), y);
}

void main() {
  float across = float(gl_InstanceID) / (count - 1.0);
  float y = mix(-20.0, size.y + 20.0, float(gl_VertexID / 2) / ${(STEPS - 1).toFixed(1)});
  float side = gl_VertexID % 2 == 0 ? -1.0 : 1.0;
  vec2 here = point(y, across);
  vec2 along = normalize(point(y + 2.0, across) - point(y - 2.0, across));
  off = side * (thick * 0.5 + 1.0 / ratio);
  at = here + vec2(-along.y, along.x) * off;
  ink = vec4(tints[across <= 0.4 ? 0 : across <= 0.75 ? 1 : 2], 0.2 + 0.5 * sin(3.14159 * across));
  gl_Position = vec4(at.x / size.x * 2.0 - 1.0, 1.0 - at.y / size.y * 2.0, 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform float ratio;
uniform float thick;
uniform vec2 veilSize;
uniform float veilShift;
uniform sampler2D veil;
in vec2 at;
in float off;
in vec4 ink;
out vec4 colour;

void main() {
  float edge = clamp((thick * 0.5 - abs(off)) * ratio + 0.5, 0.0, 1.0);
  float alpha = ink.a * edge * texture(veil, vec2(at.x, at.y + veilShift) / veilSize).r;
  colour = vec4(ink.rgb * alpha, alpha);
}`;

/** "#CEB4F5" as three numbers from 0 to 1. */
const toRgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

function makeProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

type Zone = { left: number; right: number; top: number; bottom: number; calm: number };

/** Every place to keep calm, measured from the top of the page. */
function measureZones(): Zone[] {
  const zones: Zone[] = [];
  const add = (r: DOMRect, calm: number) => {
    if (r.width < 2 || r.height < 2) return;
    zones.push({ left: r.left, right: r.right, top: r.top + scrollY, bottom: r.bottom + scrollY, calm });
  };
  document.querySelectorAll(BLOCKS).forEach((el) => {
    if (!el.closest(SURFACES)) add(el.getBoundingClientRect(), TEXT_CALM);
  });
  const range = document.createRange();
  document.querySelectorAll(LINES).forEach((el) => {
    if (el.closest(`${SURFACES}, ${BLOCKS}, ${STICKY}`)) return;
    // Line by line, as a short last line leaves room beside it
    range.selectNodeContents(el);
    for (const r of range.getClientRects()) add(r, el.tagName === "P" ? TEXT_CALM : HEADING_CALM);
  });
  return zones;
}

const smooth = (n: number) => n * n * (3 - 2 * n);

export default function FlowBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl2", { antialias: false, depth: false, powerPreference: "low-power" });
    if (!canvas || !gl) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const styles = getComputedStyle(document.documentElement);

    let program: WebGLProgram | null = null;
    let width = 0;
    let height = 0;
    let ratio = 1;
    let lines = 38;
    let navHeight = 72;
    let crossing = CROSSING;
    let zones: Zone[] = [];
    let veilColumns = 1;
    let veilRows = 1;
    let veil = new Uint8Array(1);
    let veilAt = NaN;
    let frame = 0;
    let drawnAt = 0;

    const uniform = (name: string) => (program ? gl.getUniformLocation(program, name) : null);
    let uniforms: Record<"shift" | "time" | "veilShift", WebGLUniformLocation | null>;

    const prepare = () => {
      program = makeProgram(gl);
      gl.useProgram(program);
      uniforms = { shift: uniform("shift"), time: uniform("time"), veilShift: uniform("veilShift") };
      gl.uniform3fv(uniform("tints"), TINTS.flatMap((token) => toRgb(styles.getPropertyValue(token).trim())));
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
      for (const fit of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, fit, gl.LINEAR);
    };

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      // One row more than the screen, as the grid moves with the page
      veilColumns = Math.ceil(width / CELL) + 1;
      veilRows = Math.ceil(height / CELL) + 2;
      veil = new Uint8Array(veilColumns * veilRows);
      navHeight = parseFloat(styles.getPropertyValue("--nav-height")) || 72;
      veilAt = NaN;

      const small = width < 700;
      lines = small ? 22 : 38;
      gl.uniform2f(uniform("size"), width, height);
      gl.uniform1f(uniform("ratio"), ratio);
      gl.uniform1f(uniform("count"), lines);
      gl.uniform1f(uniform("spread"), Math.min(1, 0.42 + width / 2400));
      gl.uniform1f(uniform("thick"), small ? 0.9 : 1.15);
      gl.uniform2f(uniform("veilSize"), veilColumns * CELL, veilRows * CELL);
    };

    /** How much of the ribbon may show in each cell of the grid: 1 in the open, little behind words. */
    const layVeil = (scroll: number) => {
      veilAt = scroll;
      const near = zones.filter((z) => z.bottom - scroll > -FADE - CELL && z.top - scroll < height + FADE + CELL);
      document.querySelectorAll(STICKY).forEach((el) => {
        const { left, right, top, bottom } = el.getBoundingClientRect();
        near.push({ left, right, top: top + scroll, bottom: bottom + scroll, calm: TEXT_CALM });
      });
      const firstRow = Math.floor(scroll / CELL);
      for (let row = 0; row < veilRows; row++) {
        const y = (firstRow + row + 0.5) * CELL;
        const beside = near.filter((z) => z.top - y < FADE && y - z.bottom < FADE);
        // Nothing behind the navigation
        const belowNav = Math.min(1, Math.max(0, (y - scroll - navHeight + 4) / 60));
        for (let col = 0; col < veilColumns; col++) {
          const x = (col + 0.5) * CELL;
          let shows = 1;
          for (const z of beside) {
            const dx = Math.max(z.left - x, 0, x - z.right);
            if (dx > FADE) continue;
            const dy = Math.max(z.top - y, 0, y - z.bottom);
            const distance = Math.min(1, Math.hypot(dx, dy) / FADE);
            shows = Math.min(shows, 1 - z.calm * smooth(1 - distance));
          }
          veil[row * veilColumns + col] = 255 * shows * belowNav;
        }
      }
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, veilColumns, veilRows, 0, gl.RED, gl.UNSIGNED_BYTE, veil);
    };

    const draw = (seconds: number) => {
      const scroll = window.scrollY;
      if (scroll !== veilAt) layVeil(scroll);
      gl.uniform1f(uniforms.shift, scroll + CROSSING - crossing);
      gl.uniform1f(uniforms.time, seconds * 0.62);
      gl.uniform1f(uniforms.veilShift, scroll % CELL);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, STEPS * 2, lines);
    };

    // About 30 pictures a second are enough for something this slow; more only while the page scrolls
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - drawnAt < 31 && window.scrollY === veilAt) return;
      drawnAt = now;
      draw(now / 1000);
    };

    let stillFrame = 0;
    const drawStill = () => {
      cancelAnimationFrame(stillFrame);
      stillFrame = requestAnimationFrame(() => draw(0));
    };

    const start = () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", drawStill);
      if (still.matches) {
        window.addEventListener("scroll", drawStill, { passive: true });
        drawStill();
      } else {
        frame = requestAnimationFrame(tick);
      }
    };

    const remeasure = () => {
      zones = measureZones();
      const products = document.querySelector("#products");
      crossing = products ? products.getBoundingClientRect().top + window.scrollY : CROSSING;
      veilAt = NaN;
      if (still.matches) drawStill();
    };

    // The page changes height when an answer opens, a font arrives or the window changes width
    const pageObserver = new ResizeObserver(remeasure);
    const screenObserver = new ResizeObserver(() => {
      resize();
      remeasure();
    });
    // The browser may take the graphics card away for a while, for example when a laptop sleeps
    const onLost = (event: Event) => {
      event.preventDefault();
      cancelAnimationFrame(frame);
    };
    const onRestored = () => {
      prepare();
      resize();
      remeasure();
      start();
    };
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);

    prepare();
    resize();
    remeasure();
    pageObserver.observe(document.body);
    screenObserver.observe(canvas);
    still.addEventListener("change", start);
    start();

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(stillFrame);
      window.removeEventListener("scroll", drawStill);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      pageObserver.disconnect();
      screenObserver.disconnect();
      still.removeEventListener("change", start);
    };
  }, []);

  return <canvas ref={ref} className="flow-background" aria-hidden="true" />;
}
