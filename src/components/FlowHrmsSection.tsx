"use client";

import React, { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import GooglePlayButton, { PLAY_STORE_LINKS } from "./GooglePlayButton";
import { LeavePhone, PayrollPhone, PunchPhone, TasksPhone } from "./app/FlowHrmsScreens";

const parts = [
  {
    id: "checkin",
    title: "Check-in",
    desc: "Staff punch in inside each location’s map area. The time comes from the server, and it works offline too.",
    Screen: PunchPhone,
  },
  {
    id: "leave",
    title: "Leave and overtime",
    desc: "Approve in one tap, paid or unpaid. Overtime counts only when a manager says so.",
    Screen: LeavePhone,
  },
  {
    id: "field",
    title: "Tasks and field visits",
    desc: "Ask for a photo as proof. Road distance and travel allowance are worked out for you.",
    Screen: TasksPhone,
  },
  {
    id: "payroll",
    title: "Payroll",
    desc: "Payable days come from approved attendance. The run locks once your accountant signs off.",
    Screen: PayrollPhone,
  },
];

export default function FlowHrmsSection() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = parts.length - 1;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? (active + 1) % parts.length
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? (active + last) % parts.length
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="flowhrms" className="section section--band">
      <div className="site-wrapper hrms">
        <div className="hrms-copy">
          <h2 className="section-title section-title--half">From <span className="keep">check-in</span> to payroll, on the phone</h2>
          <p className="section-subtitle">
            FlowHRMS replaces registers, follow-up calls and spreadsheets. Your team can start the same day.
          </p>
        </div>

        <div className="hrms-tabs" role="tablist" aria-label="FlowHRMS features" aria-orientation="vertical" onKeyDown={onKeyDown}>
          {parts.map((part, index) => (
            <button
              key={part.id}
              ref={(el) => {
                tabs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`hrms-tab-${part.id}`}
              aria-selected={index === active}
              aria-controls={`hrms-panel-${part.id}`}
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
            >
              {part.title}
            </button>
          ))}
        </div>

        {/* Every panel is in the page, one on top of the other, so switching never moves what is below */}
        <div className="hrms-panels">
          {parts.map(({ id, title, desc, Screen }, index) => (
            <div
              key={id}
              role="tabpanel"
              id={`hrms-panel-${id}`}
              aria-labelledby={`hrms-tab-${id}`}
              className="hrms-panel"
              data-active={index === active || undefined}
            >
              <div className="hrms-say">
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
              <Screen />
            </div>
          ))}
        </div>

        <div className="section-actions hrms-actions">
          <a
            href="https://hrms.flowacord.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Start 7-day free trial of FlowHRMS (opens in a new tab)"
            className="btn-primary"
          >
            Start 7-day free trial
            <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
          </a>
          <GooglePlayButton product="FlowHRMS" href={PLAY_STORE_LINKS.flowhrms} />
        </div>
      </div>
    </section>
  );
}
