"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { FadeInWhenVisible, ScaleUpWhenVisible } from "./MotionWrappers";
import ThemedSelect from "./ThemedSelect";
import Toast from "./Toast";
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  PRODUCT_OPTIONS,
  emailLooksValid,
  phoneLooksValid,
  sendDemoRequest,
  type DemoRequest,
  type SendResult,
  type ProductValue,
} from "@/lib/demoRequest";

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "14px",
  fontFamily: "var(--font-sans)",
  fontWeight: 600,
  color: "var(--brand-light)",
  marginBottom: "8px",
};

// 16px text so iOS Safari doesn't zoom on focus; min 48px tall for touch
const fieldStyle: React.CSSProperties = {
  width: "100%",
  maxWidth: "100%",
  minHeight: "48px",
  backgroundColor: "#080617",
  border: "1px solid rgba(159, 142, 244, 0.18)",
  borderRadius: "10px",
  padding: "12px 14px",
  color: "#fff",
  fontSize: "16px",
  lineHeight: 1.25,
  fontFamily: "var(--font-sans)",
  outline: "none",
};

const errorTextStyle: React.CSSProperties = {
  margin: "8px 0 0",
  fontSize: "13px",
  lineHeight: 1.45,
  color: "#ffb4c0",
};

const linkStyle: React.CSSProperties = {
  color: "inherit",
  textDecoration: "underline",
  textUnderlineOffset: "3px",
};

type CheckedField = "name" | "email" | "phone" | "product";

const FIELD_MESSAGES: Record<CheckedField, string> = {
  name: "Enter your name.",
  email: "Enter an email address like name@company.com, or leave this empty.",
  product: "Choose the product you'd like a demo of.",
  phone: "Enter a 10-digit mobile number, or include the country code, like +91 98765 43210.",
};

const PROBLEM_MESSAGES: Record<Exclude<SendResult, { ok: true }>["reason"], string> = {
  not_set_up: "Booking a demo here isn't available right now.",
  too_soon: "Please wait a few seconds and try again.",
  failed: "Your request didn't go through. Please try again.",
};

type Status = "idle" | "sending";

const EMPTY_FORM: DemoRequest = {
  name: "",
  company: "",
  email: "",
  phone: "",
  product: "",
};

export default function WormholeCta() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const uid = useId();
  const [formData, setFormData] = useState<DemoRequest>(EMPTY_FORM);
  const [status, setStatus] = useState<Status>("idle");
  const [problem, setProblem] = useState<string | null>(null);
  const [fieldError, setFieldError] = useState<CheckedField | null>(null);
  // The number we'll call, shown in the confirmation toast; null while the toast is closed
  const [toastPhone, setToastPhone] = useState<string | null>(null);
  const closeToast = useCallback(() => setToastPhone(null), []);

  const honeypotRef = useRef<HTMLInputElement>(null);

  // Clears the form, so it can't be sent twice by accident, and confirms with a toast
  const confirmSent = (phone: string) => {
    setFormData(EMPTY_FORM);
    setStatus("idle");
    setToastPhone(phone);
  };

  const updateField = (field: keyof DemoRequest, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }));
    if (fieldError === field) setFieldError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const request: DemoRequest = {
      ...formData,
      name: formData.name.trim(),
      company: formData.company.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
    };
    setProblem(null);
    if (request.name.length < 2) {
      setFieldError("name");
      return;
    }
    if (request.email && !emailLooksValid(request.email)) {
      setFieldError("email");
      return;
    }
    if (!phoneLooksValid(request.phone)) {
      setFieldError("phone");
      return;
    }
    if (!request.product) {
      setFieldError("product");
      return;
    }
    setFieldError(null);

    // Only bots fill in the hidden field: show them the thank-you and send nothing
    if (honeypotRef.current?.value) {
      confirmSent(request.phone);
      return;
    }

    setToastPhone(null);
    setStatus("sending");
    const result = await sendDemoRequest(request);
    if (result.ok) {
      confirmSent(request.phone);
      return;
    }
    setStatus("idle");
    setProblem(PROBLEM_MESSAGES[result.reason]);
  };

  const busy = status === "sending";
  const describedBy = (field: CheckedField) =>
    fieldError === field ? `${uid}-${field}-error` : undefined;
  const fieldErrorText = (field: CheckedField) =>
    fieldError === field ? (
      <p id={`${uid}-${field}-error`} style={errorTextStyle}>
        {FIELD_MESSAGES[field]}
      </p>
    ) : null;

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Drawing happens in CSS pixels; the backing store is scaled by DPR (max 2).
    let width = 0;
    let height = 0;
    let offset = 0;
    let frameId: number | null = null;
    let lastTime: number | null = null;
    let inView = false;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      if (width === 0 || height === 0) return;

      const centerX = width / 2;
      const bottomY = height * 0.96;
      const numLongitudes = 40;
      const numLatitudes = 16;

      ctx.lineWidth = 1.2;

      // 1. Latitude rings
      for (let i = 0; i < numLatitudes; i++) {
        const t = (i + (offset % 1)) / numLatitudes;
        const y = height * (0.05 + Math.pow(t, 2.2) * 0.9);
        const radiusX = (width * 0.58) * (1 - Math.pow(t, 0.7) * 0.78);
        const radiusY = radiusX * 0.32 * (1 - t * 0.3);

        ctx.beginPath();
        ctx.ellipse(centerX, y, radiusX, radiusY, 0, 0, Math.PI * 2);

        const alpha = 0.16 + (1 - t) * 0.48;
        ctx.strokeStyle = `rgba(159, 142, 244, ${alpha})`;
        ctx.stroke();
      }

      // 2. Longitude curves
      for (let i = 0; i < numLongitudes; i++) {
        const angle = (i / numLongitudes) * Math.PI * 2;
        const topRadiusX = width * 0.58;
        const topRadiusY = topRadiusX * 0.32;
        const topX = centerX + Math.cos(angle) * topRadiusX;
        const topY = height * 0.05 + Math.sin(angle) * topRadiusY;

        const bottomRadiusX = width * 0.12;
        const bottomRadiusY = bottomRadiusX * 0.25;
        const botX = centerX + Math.cos(angle) * bottomRadiusX;
        const botY = bottomY + Math.sin(angle) * bottomRadiusY;

        const controlX = centerX + Math.cos(angle) * (width * 0.22);
        const controlY = height * 0.65;

        ctx.beginPath();
        ctx.moveTo(topX, topY);
        ctx.quadraticCurveTo(controlX, controlY, botX, botY);

        const depthAlpha = 0.12 + Math.sin(angle) * 0.08 + 0.15;
        ctx.strokeStyle = `rgba(113, 102, 243, ${depthAlpha})`;
        ctx.stroke();
      }

      // 3. Glow at the base
      const glowGrad = ctx.createRadialGradient(centerX, bottomY, 0, centerX, bottomY, width * 0.28);
      glowGrad.addColorStop(0, "rgba(206, 180, 245, 0.55)");
      glowGrad.addColorStop(0.3, "rgba(113, 102, 243, 0.35)");
      glowGrad.addColorStop(1, "rgba(7, 6, 20, 0)");

      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(centerX, bottomY, width * 0.28, 0, Math.PI * 2);
      ctx.fill();
    };

    const tick = (now: number) => {
      // Time-based so the speed matches the old 60 fps look on 90/120 Hz screens too
      const dt = lastTime === null ? 16.67 : Math.min(now - lastTime, 50);
      lastTime = now;
      offset += 0.0035 * (dt / 16.67);
      draw();
      frameId = requestAnimationFrame(tick);
    };

    const stop = () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
      frameId = null;
      lastTime = null;
    };

    const start = () => {
      if (frameId !== null || reduceMotion || !inView) return;
      frameId = requestAnimationFrame(tick);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = canvas.offsetWidth;
      const cssH = canvas.offsetHeight;
      const pxW = Math.round(cssW * dpr);
      const pxH = Math.round(cssH * dpr);
      if (canvas.width !== pxW || canvas.height !== pxH) {
        canvas.width = pxW;
        canvas.height = pxH;
      }
      width = cssW;
      height = cssH;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Resizing clears the canvas; repaint now so a paused or still canvas isn't blank
      draw();
    };

    resize();

    const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(canvas);

    let intersectionObserver: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
          if (inView) start();
          else stop();
        },
        { rootMargin: "100px 0px" }
      );
      intersectionObserver.observe(section);
    } else {
      inView = true;
      start();
    }

    const onMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
      if (reduceMotion) {
        stop();
        draw();
      } else {
        start();
      }
    };
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      stop();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      style={{
        position: "relative",
        padding: "clamp(80px, 11vw, 120px) 0 clamp(72px, 10vw, 110px) 0",
        overflow: "hidden",
        backgroundColor: "var(--bg-black)",
        borderBottom: "1px solid var(--border-dark)",
      }}
    >
      {/* Funnel animation behind the form */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      />

      <div className="site-wrapper" style={{ position: "relative", zIndex: 2 }}>
        <div
          style={{
            maxWidth: "760px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <FadeInWhenVisible amount={0.25}>
            <h2
              style={{
                fontSize: "clamp(34px, 6.4vw, 76px)",
                fontWeight: 800,
                letterSpacing: "-0.04em",
                lineHeight: 1.04,
                color: "var(--text-white)",
                marginBottom: "20px",
                textShadow: "0 10px 40px rgba(0,0,0,0.8)",
                overflowWrap: "break-word",
              }}
            >
              Align your business.<br />
              Accelerate your execution.
            </h2>

            <p
              style={{
                fontSize: "16px",
                lineHeight: 1.6,
                color: "var(--text-gray-300)",
                maxWidth: "520px",
                margin: "0 auto clamp(28px, 5vw, 40px) auto",
              }}
            >
              Leave your details and we&apos;ll call you to set up a demo of FlowBiz or FlowHRMS.
            </p>
          </FadeInWhenVisible>

          <ScaleUpWhenVisible delay={0.15} amount={0.2} initialScale={0.95}>
            <form
              onSubmit={handleSubmit}
              // Our own checks show every error inline, in the same style
              noValidate
              aria-busy={busy}
              className="enterprise-card"
              style={{
                position: "relative",
                backgroundColor: "rgba(13, 10, 38, 0.95)",
                border: "1px solid rgba(159, 142, 244, 0.22)",
                borderRadius: "16px",
                padding: "clamp(22px, 4vw, 36px) clamp(16px, 4vw, 32px)",
                maxWidth: "600px",
                margin: "0 auto",
                textAlign: "left",
                boxShadow: "0 25px 60px rgba(0, 0, 0, 0.8)",
              }}
            >
              <div className="form-row-2col">
                <div style={{ minWidth: 0 }}>
                  <label htmlFor={`${uid}-name`} style={labelStyle}>
                    Your name *
                  </label>
                  <input
                    id={`${uid}-name`}
                    type="text"
                    required
                    maxLength={80}
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    aria-invalid={fieldError === "name"}
                    aria-describedby={describedBy("name")}
                    placeholder="e.g. Rajesh Sharma"
                    className="demo-field"
                    style={fieldStyle}
                  />
                  {fieldErrorText("name")}
                </div>

                <div style={{ minWidth: 0 }}>
                  <label htmlFor={`${uid}-company`} style={labelStyle}>
                    Company name
                  </label>
                  <input
                    id={`${uid}-company`}
                    type="text"
                    maxLength={120}
                    autoComplete="organization"
                    value={formData.company}
                    onChange={(e) => updateField("company", e.target.value)}
                    placeholder="e.g. Apex Industries"
                    className="demo-field"
                    style={fieldStyle}
                  />
                </div>
              </div>

              <div className="form-row-2col">
                <div style={{ minWidth: 0 }}>
                  <label htmlFor={`${uid}-email`} style={labelStyle}>
                    Email
                  </label>
                  <input
                    id={`${uid}-email`}
                    type="email"
                    maxLength={254}
                    autoComplete="email"
                    inputMode="email"
                    spellCheck={false}
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    aria-invalid={fieldError === "email"}
                    aria-describedby={describedBy("email")}
                    placeholder="e.g. rajesh@apexindustries.com"
                    className="demo-field"
                    style={fieldStyle}
                  />
                  {fieldErrorText("email")}
                </div>

                <div style={{ minWidth: 0 }}>
                  <label htmlFor={`${uid}-phone`} style={labelStyle}>
                    Phone or WhatsApp *
                  </label>
                  <input
                    id={`${uid}-phone`}
                    type="tel"
                    required
                    maxLength={24}
                    autoComplete="tel"
                    inputMode="tel"
                    value={formData.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    aria-invalid={fieldError === "phone"}
                    aria-describedby={describedBy("phone")}
                    placeholder="+91 98765 43210"
                    className="demo-field"
                    style={fieldStyle}
                  />
                  {fieldErrorText("phone")}
                </div>
              </div>

              <div style={{ marginBottom: "24px" }}>
                <div style={{ minWidth: 0 }}>
                  <label htmlFor={`${uid}-product`} style={labelStyle}>
                    Product *
                  </label>
                  <ThemedSelect<ProductValue>
                    id={`${uid}-product`}
                    options={PRODUCT_OPTIONS}
                    value={formData.product}
                    placeholder="Choose FlowBiz or FlowHRMS"
                    onChange={(product) => updateField("product", product)}
                    invalid={fieldError === "product"}
                    describedBy={describedBy("product")}
                    style={fieldStyle}
                  />
                  {fieldErrorText("product")}
                </div>
              </div>

              {/* Hidden from people and screen readers; bots fill it in and are quietly ignored */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  width: "1px",
                  height: "1px",
                  overflow: "hidden",
                  clipPath: "inset(50%)",
                  whiteSpace: "nowrap",
                }}
              >
                <label htmlFor={`${uid}-ref`}>Leave this field empty</label>
                <input ref={honeypotRef} id={`${uid}-ref`} name="contact_ref" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
              </div>

              <button
                type="submit"
                className="btn-primary"
                disabled={busy}
                style={{
                  width: "100%",
                  minHeight: "48px",
                  padding: "14px",
                  fontSize: "15px",
                  fontWeight: 600,
                  borderRadius: "10px",
                  opacity: busy ? 0.75 : 1,
                  cursor: busy ? "wait" : "pointer",
                }}
              >
                {busy ? "Sending…" : "Book a demo"}
              </button>

              {problem && (
                <div
                  role="alert"
                  style={{
                    marginTop: "16px",
                    padding: "14px 16px",
                    borderRadius: "10px",
                    border: "1px solid rgba(255, 120, 140, 0.35)",
                    backgroundColor: "rgba(60, 12, 28, 0.55)",
                    color: "#ffd6dd",
                    fontSize: "14px",
                    lineHeight: 1.55,
                  }}
                >
                  <p style={{ margin: 0, fontWeight: 600 }}>{problem}</p>
                  <p style={{ margin: "6px 0 0" }}>
                    You can also call{" "}
                    <a href={CONTACT_PHONE_TEL} style={linkStyle}>
                      {CONTACT_PHONE_DISPLAY}
                    </a>
                    .
                  </p>
                </div>
              )}

              <p
                style={{
                  margin: "14px 0 0",
                  fontSize: "13px",
                  lineHeight: 1.5,
                  color: "var(--text-gray-300)",
                  textAlign: "center",
                }}
              >
                We use these details only to contact you about your demo.
              </p>
            </form>
          </ScaleUpWhenVisible>

          <Toast
            open={toastPhone !== null}
            title="Thanks, we've got your request"
            message={`We'll call you on ${toastPhone ?? ""} soon to set up your demo.`}
            onClose={closeToast}
          />
        </div>
      </div>
    </section>
  );
}
