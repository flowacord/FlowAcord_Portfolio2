"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpenCheck,
  CalendarCheck,
  Camera,
  Check,
  Cloud,
  MapPin,
  Monitor,
  Route,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import { FadeInWhenVisible, StaggerContainer, StaggerItem, customEase } from "./MotionWrappers";
import GooglePlayButton, { PLAY_STORE_LINKS } from "./GooglePlayButton";

const CYCLE_MS = 2800;

/** Index that steps through 0..length-1 every `ms`; stays at 0 when the user prefers reduced motion. */
function useCycle(length: number, ms: number = CYCLE_MS): number {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % length), ms);
    return () => clearInterval(timer);
  }, [length, ms, reduceMotion]);

  return reduceMotion ? 0 : index;
}

type Product = {
  anchor: string;
  nameAccent: string;
  icon: LucideIcon;
  audience: string;
  tagline: string;
  /** Four short points; the product's own section further down has the detail */
  points: string[];
  facts: string;
  trialUrl: string;
  playStoreUrl: string;
  exploreHref: string;
  glow: string;
  Preview: () => React.JSX.Element;
};

/* ------------------------------------------------------------------ */
/* FlowBiz preview: Tally <-> FlowBiz link and entries posting to Tally */
/* ------------------------------------------------------------------ */

const bizEntries = [
  { type: "Receipt", party: "Sharma Traders", amount: "₹42,500", time: "2.8s", color: "#00FF88" },
  { type: "Sales", party: "Gupta Enterprises", amount: "₹1,18,000", time: "2.6s", color: "#9f8ef4" },
  { type: "Payment", party: "Kalinga Steel Co.", amount: "₹63,250", time: "3.1s", color: "#ceb4f5" },
];

function SyncNode({ icon: Icon, title, sub }: { icon: LucideIcon; title: string; sub: string }) {
  return (
    <div className="product-sync-node" style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0 }}>
      <div className="product-sync-icon">
        <Icon size={16} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-white)", whiteSpace: "nowrap" }}>{title}</div>
        <div className="product-sync-sub" style={{ fontSize: "11px", color: "var(--text-gray-400)", whiteSpace: "nowrap" }}>{sub}</div>
      </div>
    </div>
  );
}

function FlowBizPreview() {
  const index = useCycle(bizEntries.length);
  const entry = bizEntries[index];

  return (
    <div className="product-preview" aria-hidden="true">
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <SyncNode icon={Monitor} title="TallyPrime" sub="Office computer" />
        <div className="product-preview-line" aria-hidden="true">
          <span className="product-preview-pulse" />
          <span className="product-preview-pulse product-preview-pulse--reverse" />
        </div>
        <SyncNode icon={Cloud} title="FlowBiz" sub="Web & phone" />
      </div>

      <div style={{ position: "relative", height: "80px", marginTop: "16px" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: customEase }}
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: "8px",
              padding: "12px 14px",
              borderRadius: "12px",
              backgroundColor: "#0B0920",
              border: "1px solid rgba(159, 142, 244, 0.14)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0 }}>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: entry.color,
                    border: `1px solid ${entry.color}55`,
                    borderRadius: "6px",
                    padding: "3px 7px",
                    flexShrink: 0,
                  }}
                >
                  {entry.type}
                </span>
                <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-white)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {entry.party}
                </span>
              </div>
              <span style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-white)", whiteSpace: "nowrap", flexShrink: 0 }}>
                {entry.amount}
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
              <span className="status-dot-green" />
              <span style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-white)", whiteSpace: "nowrap" }}>
                Posted to Tally ✓ <span style={{ color: "var(--text-gray-400)", fontWeight: 500 }}>{entry.time}</span>
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* FlowHRMS preview: map area with a pin and a cycling activity card   */
/* ------------------------------------------------------------------ */

const hrmsStates = [
  { icon: MapPin, title: "Checked in · 09:02 AM", sub: "Inside office area", tag: "Confirmed", pin: { left: "50%", top: "50%" } },
  { icon: CalendarCheck, title: "Leave approved", sub: "12 Dec · Full day", tag: "Paid", pin: { left: "50%", top: "50%" } },
  { icon: Route, title: "Reached customer", sub: "12.4 km by road", tag: "TA added", pin: { left: "84%", top: "28%" } },
  { icon: Camera, title: "Task done", sub: "Photo proof attached", tag: "Approved", pin: { left: "50%", top: "50%" } },
];

function FlowHrmsPreview() {
  const index = useCycle(hrmsStates.length);
  const state = hrmsStates[index];
  const StateIcon = state.icon;

  return (
    <div className="product-preview product-preview--hrms" aria-hidden="true">
      {/* Map area */}
      <div className="product-preview-map" aria-hidden="true">
        <span className="product-preview-geofence" />
        <motion.span
          className="product-preview-pin"
          animate={state.pin}
          transition={{ duration: 0.7, ease: customEase }}
        >
          <span className="product-preview-ring" />
          <MapPin size={18} strokeWidth={2.4} />
        </motion.span>
      </div>

      {/* Activity card */}
      <div style={{ position: "relative", flex: 1, height: "92px", minWidth: 0 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: customEase }}
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: "6px",
              padding: "12px 14px",
              borderRadius: "12px",
              backgroundColor: "#0B0920",
              border: "1px solid rgba(159, 142, 244, 0.14)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "var(--brand-light)" }}>
                <StateIcon size={14} />
                <span className="product-preview-label" style={{ fontSize: "11px", fontWeight: 700 }}>FlowHRMS</span>
              </span>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                  color: "#00FF88",
                  backgroundColor: "rgba(0, 255, 136, 0.08)",
                  border: "1px solid rgba(0, 255, 136, 0.25)",
                  borderRadius: "9999px",
                  padding: "2px 8px",
                  whiteSpace: "nowrap",
                }}
              >
                {state.tag}
              </span>
            </div>
            <div style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-white)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {state.title}
            </div>
            <div style={{ fontSize: "12px", color: "var(--text-gray-300)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {state.sub}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Product data                                                        */
/* ------------------------------------------------------------------ */

const products: Product[] = [
  {
    anchor: "product-flowbiz",
    nameAccent: "Biz",
    icon: BookOpenCheck,
    audience: "For businesses on TallyPrime",
    tagline: "Your Tally books, live on every screen.",
    points: [
      "Entries made anywhere reach Tally in about 3 seconds",
      "Trial Balance, P&L and Balance Sheet match Tally exactly",
      "WhatsApp and email reminders, each with a payment link",
      "AI prepares entries, and a person confirms each one",
    ],
    facts: "Web, Android and iOS. Works with TallyPrime and Tally.ERP 9.",
    trialUrl: "https://biz.flowacord.com",
    playStoreUrl: PLAY_STORE_LINKS.flowbiz,
    exploreHref: "#flowbiz",
    glow: "radial-gradient(circle at 0% 0%, rgba(113, 102, 243, 0.28), transparent 55%)",
    Preview: FlowBizPreview,
  },
  {
    anchor: "product-flowhrms",
    nameAccent: "HRMS",
    icon: UserCheck,
    audience: "For office and field teams",
    tagline: "Know who worked, what got done and what it means for pay.",
    points: [
      "Check in by phone inside each location's map area",
      "Leave, trips, overtime and expenses approved in one tap",
      "Road distance and travel allowance worked out for field visits",
      "Payroll from approved attendance and leave",
    ],
    facts: "Web, Android and iOS. Check-ins work offline.",
    trialUrl: "https://hrms.flowacord.com",
    playStoreUrl: PLAY_STORE_LINKS.flowhrms,
    exploreHref: "#flowhrms",
    glow: "radial-gradient(circle at 100% 0%, rgba(206, 180, 245, 0.2), transparent 55%)",
    Preview: FlowHrmsPreview,
  },
];

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

function ProductCard({ product }: { product: Product }) {
  const { Preview, icon: Mark } = product;

  return (
    <article id={product.anchor} className="product-card" style={{ backgroundImage: product.glow }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
        <div
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "14px",
            background: "linear-gradient(135deg, #7166f3 0%, #9f8ef4 60%, #ceb4f5 100%)",
            boxShadow: "0 8px 24px rgba(113, 102, 243, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#FFFFFF",
            flexShrink: 0,
          }}
        >
          <Mark size={24} strokeWidth={2.2} />
        </div>
        <div style={{ minWidth: 0 }}>
          <h3 style={{ fontSize: "28px", fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.03em", color: "var(--text-white)" }}>
            Flow<span style={{ color: "var(--brand-light)" }}>{product.nameAccent}</span>
          </h3>
          <p style={{ margin: "2px 0 0", fontSize: "14px", lineHeight: 1.4, color: "var(--text-gray-300)" }}>
            {product.audience}
          </p>
        </div>
      </div>

      {/* Tagline */}
      <p className="product-tagline" style={{ fontSize: "clamp(19px, 2.2vw, 23px)", fontWeight: 500, lineHeight: 1.3, letterSpacing: "-0.02em", color: "var(--text-white)", margin: "24px 0 20px" }}>
        {product.tagline}
      </p>

      <Preview />

      <ul className="product-points">
        {product.points.map((point) => (
          <li key={point}>
            <span className="product-point-mark" aria-hidden="true">
              <Check size={12} strokeWidth={3} />
            </span>
            {point}
          </li>
        ))}
      </ul>

      <div className="product-card-footer">
        <div className="product-card-store">
          <span>{product.facts}</span>
          <GooglePlayButton product={`Flow${product.nameAccent}`} href={product.playStoreUrl} />
        </div>
        <div className="product-card-actions">
          <a href={product.trialUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Start 30-day free trial
            <ArrowUpRight size={16} />
          </a>
          <a href={product.exploreHref} className="btn-secondary">
            Explore Flow{product.nameAccent}
          </a>
        </div>
      </div>
    </article>
  );
}

export default function ProductsSection() {
  return (
    <section id="products" style={{ padding: "100px 0", borderBottom: "1px solid var(--border-subtle)", position: "relative" }}>
      <div className="site-wrapper">
        <FadeInWhenVisible amount={0.25} style={{ textAlign: "center", marginBottom: "56px" }}>
          <h2 className="section-title section-title-center">
            Two products. One aligned business.
          </h2>
          <p className="section-subtitle section-subtitle-center" style={{ marginTop: "16px" }}>
            FlowBiz puts your Tally books on every screen. FlowHRMS runs your team on facts, not
            follow-ups. Start with one, or use both.
          </p>
        </FadeInWhenVisible>

        <StaggerContainer staggerDelay={0.15} amount={0.1} className="products-grid">
          {products.map((product) => (
            <StaggerItem key={product.anchor} style={{ display: "flex", minWidth: 0 }}>
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
