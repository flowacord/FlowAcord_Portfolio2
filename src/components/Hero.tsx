"use client";

import React, { useEffect, useRef } from "react";
import { Check } from "lucide-react";
import { FlowBizDesktop, FlowBizPhone } from "./app/FlowBizScreens";
import { PunchPhone } from "./app/FlowHrmsScreens";

/** Rests the background video while the hero is off screen, and for visitors who asked for less motion. */
function useQuietVideo(sectionRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const section = sectionRef.current;
    const video = section?.querySelector("video");
    if (!section || !video) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = true;
    const update = () => {
      if (onScreen && !still.matches) video.play().catch(() => {});
      else video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    observer.observe(section);
    still.addEventListener("change", update);
    return () => {
      observer.disconnect();
      still.removeEventListener("change", update);
    };
  }, [sectionRef]);
}

// What a visitor most often asks first
const facts = [
  ["Works with your Tally", "TallyPrime and Tally.ERP 9"],
  ["About 3 seconds", "for an entry to reach Tally, usually"],
  ["Web, Android and iOS", "FlowBiz, FlowHRMS and custom apps"],
  ["7 days free", "on both products"],
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  useQuietVideo(sectionRef);

  return (
    <section ref={sectionRef} className="hero">
      <div className="site-wrapper hero-copy">
        <h1 className="hero-title">
          Build business, your&nbsp;way. <span>Make it smarter.</span>
        </h1>
        <div className="hero-side">
          <p className="hero-subtitle">
            Keep Tally. Flowacord puts your books and your team’s day on every phone.
          </p>
          <div className="hero-ctas">
            <a href="#contact" className="btn-primary">
              Book a demo
            </a>
            <a href="#products" className="btn-secondary">
              See the products
            </a>
          </div>
        </div>
      </div>

      <div className="site-wrapper">
        <div className="stage hero-stage">
          <video className="stage-film" autoPlay loop muted playsInline poster="/hero-bg-image.jpg" aria-hidden="true" tabIndex={-1}>
            <source src="/hero-motion-bg-clean.mp4" type="video/mp4" />
          </video>
          <FlowBizDesktop className="hero-desk" />
          <FlowBizPhone className="hero-phone hero-phone--biz" />
          <PunchPhone className="hero-phone hero-phone--hrms" live />
          <div className="hero-note" aria-hidden="true">
            <span>
              <Check size={18} strokeWidth={2.5} />
            </span>
            <p>
              Posted to Tally and checked
              <small>Receipt from Sharma Traders, ₹42,500</small>
            </p>
          </div>
        </div>
        <p className="stage-caption">FlowBiz and FlowHRMS, shown with sample data</p>
      </div>

      <dl className="site-wrapper hero-facts">
        {facts.map(([title, note]) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{note}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
