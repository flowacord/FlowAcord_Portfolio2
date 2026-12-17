import React from "react";
import { Check, Circle, CircleDot, Plus } from "lucide-react";
import { Phone } from "./Frame";

/*
 * What made-to-order software could look like: the office's web screen, and the app for the people
 * who do the work. The visitor's own business name goes on both. All names and amounts are samples.
 */

type Tone = "info" | "warn" | "good";

type Step = { text: string; note?: string; state: "done" | "now" | "next" };

export type CustomExample = {
  key: string;
  /** The button that picks it. */
  choice: string;
  web: {
    pages: string[];
    action: string;
    totals: [name: string, value: string][];
    columns: [string, string, string, string];
    rows: { main: string; note: string; second: string; third: string; state: string; tone: Tone }[];
  };
  phone: {
    above: string;
    title: string;
    facts: [name: string, value: string][];
    steps: Step[];
    button: string;
    second: string;
  };
};

export const CUSTOM_EXAMPLES: CustomExample[] = [
  {
    key: "factory",
    choice: "Factory",
    web: {
      pages: ["Jobs", "Machines", "Stock", "Reports"],
      action: "New job",
      totals: [
        ["On the floor", "14"],
        ["Due today", "5"],
        ["Finished this week", "38"],
      ],
      columns: ["Job", "Stage", "Pieces", "Status"],
      rows: [
        { main: "Gear shaft", note: "Job 1042", second: "Turning, lathe 2", third: "40", state: "Running", tone: "info" },
        { main: "Base plate", note: "Job 1041", second: "Drilling", third: "120", state: "Running", tone: "info" },
        { main: "Motor bracket", note: "Job 1039", second: "Inspection", third: "60", state: "To check", tone: "warn" },
        { main: "Pump housing", note: "Job 1038", second: "Packing", third: "24", state: "Ready", tone: "good" },
        { main: "Coupling", note: "Job 1036", second: "Dispatch", third: "80", state: "Sent", tone: "good" },
      ],
    },
    phone: {
      above: "Job 1042",
      title: "Gear shaft",
      facts: [
        ["Pieces", "40"],
        ["Machine", "Lathe 2"],
        ["Due", "Today"],
      ],
      steps: [
        { text: "Cutting", note: "Done at 9:20 am", state: "done" },
        { text: "Turning", note: "26 of 40 pieces", state: "now" },
        { text: "Drilling", state: "next" },
        { text: "Inspection", state: "next" },
      ],
      button: "Finish turning",
      second: "Report a problem",
    },
  },
  {
    key: "orders",
    choice: "Dealers",
    web: {
      pages: ["Orders", "Dealers", "Price list", "Reports"],
      action: "New order",
      totals: [
        ["New today", "9"],
        ["To dispatch", "6"],
        ["Ordered this week", "₹4,86,000"],
      ],
      columns: ["Dealer", "Items", "Amount", "Status"],
      rows: [
        { main: "Om Hardware", note: "Cuttack", second: "3 items", third: "₹17,860", state: "New", tone: "info" },
        { main: "Bharat Traders", note: "Sambalpur", second: "20 items", third: "₹64,200", state: "To pack", tone: "warn" },
        { main: "Jagannath Stores", note: "Puri", second: "8 items", third: "₹21,750", state: "On the way", tone: "info" },
        { main: "Shree Paints", note: "Rourkela", second: "14 items", third: "₹45,600", state: "Delivered", tone: "good" },
        { main: "Maa Agency", note: "Keonjhar", second: "5 items", third: "₹12,900", state: "Delivered", tone: "good" },
      ],
    },
    phone: {
      above: "Om Hardware",
      title: "Your order",
      facts: [
        ["Items", "3"],
        ["Total", "₹17,860"],
        ["Delivery", "Friday"],
      ],
      steps: [
        { text: "Wall putty, 20 kg", note: "10 bags, ₹8,200", state: "done" },
        { text: "Primer, 4 litres", note: "6 tins, ₹7,500", state: "done" },
        { text: "Paint brush, 3 inch", note: "24 pieces, ₹2,160", state: "done" },
      ],
      button: "Place order",
      second: "Add another item",
    },
  },
  {
    key: "service",
    choice: "Service",
    web: {
      pages: ["Calls", "Engineers", "Parts", "Reports"],
      action: "New call",
      totals: [
        ["Open", "11"],
        ["For today", "7"],
        ["Closed this week", "42"],
      ],
      columns: ["Customer", "Problem", "Engineer", "Status"],
      rows: [
        { main: "Hotel Sunrise", note: "Bhubaneswar", second: "AC not cooling", third: "Suresh", state: "On site", tone: "info" },
        { main: "City School", note: "Khordha", second: "Water cooler leak", third: "Anil", state: "On the way", tone: "info" },
        { main: "Lakshmi Textiles", note: "Cuttack", second: "Yearly service", third: "Manoj", state: "Waiting", tone: "warn" },
        { main: "Utkal Dairy", note: "Khordha", second: "Cold room alarm", third: "Anil", state: "Closed", tone: "good" },
        { main: "Green Clinic", note: "Cuttack", second: "AC noise", third: "Suresh", state: "Closed", tone: "good" },
      ],
    },
    phone: {
      above: "Hotel Sunrise, Bhubaneswar",
      title: "AC not cooling",
      facts: [
        ["Call", "318"],
        ["Floor", "Second"],
        ["Due", "Today"],
      ],
      steps: [
        { text: "Reached the site", note: "10:05 am", state: "done" },
        { text: "Filter cleaned", note: "Photo added", state: "done" },
        { text: "Gas pressure check", note: "Now", state: "now" },
        { text: "Customer signs", state: "next" },
      ],
      button: "Save and go on",
      second: "Add a photo",
    },
  },
];

/** The first letters of the first two words, for the app's icon. */
function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((word) => Array.from(word.replace(/[^\p{L}\p{N}]/gu, ""))[0] ?? "")
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

type ScreenProps = { business: string; example: CustomExample; className?: string };

/** The office's side, in a browser. */
export function CustomDesktop({ business, example, className = "" }: ScreenProps) {
  const { pages, action, totals, columns, rows } = example.web;
  return (
    <div
      className={`desk own-desk ${className}`}
      role="img"
      aria-label={`Example of web software made for ${business}: ${pages[0].toLowerCase()} with their status. Sample data.`}
    >
      <div className="own-in" aria-hidden="true">
        <div className="own-bar">
          <span className="own-icon">{initials(business)}</span>
          <b className="own-name">{business}</b>
          {pages.map((page, i) => (
            <span key={page} className="own-page" data-on={i === 0 || undefined}>
              {page}
            </span>
          ))}
        </div>

        <div key={example.key} className="own-main">
          <div className="own-top">
            <p className="desk-title">{pages[0]}</p>
            <p className="desk-new">
              <Plus size="1.1em" strokeWidth={2.5} />
              {action}
            </p>
          </div>

          <div className="desk-totals own-totals">
            {totals.map(([name, value]) => (
              <p key={name}>
                {name}
                <b>{value}</b>
              </p>
            ))}
          </div>

          <div className="desk-card own-table">
            <p className="own-row own-row--head">
              {columns.map((column) => (
                <span key={column}>{column}</span>
              ))}
            </p>
            {rows.map((row) => (
              <p key={row.main + row.second} className="own-row">
                <b>
                  {row.main}
                  <small>{row.note}</small>
                </b>
                <span>{row.second}</span>
                <span>{row.third}</span>
                <span>
                  <i className="own-state" data-tone={row.tone}>
                    {row.state}
                  </i>
                </span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const STEP_ICONS = { done: Check, now: CircleDot, next: Circle };

/** The same work, in the hands of the person doing it. */
export function CustomPhone({ business, example, className = "" }: ScreenProps) {
  const { above, title, facts, steps, button, second } = example.phone;
  return (
    <Phone
      className={className}
      time="11:20"
      label={`Example of a mobile app made for ${business}: ${title}, with a button to ${button.toLowerCase()}. Sample data.`}
    >
      <div className="own-phone-bar">
        <span className="own-icon">{initials(business)}</span>
        <b className="own-name">{business}</b>
      </div>
      <div key={example.key} className="app own-app">
        <p className="app-small">{above}</p>
        <p className="app-title">{title}</p>
        <div className="app-card app-trio own-facts">
          {facts.map(([name, value]) => (
            <p key={name}>
              <span>{name}</span>
              {value}
            </p>
          ))}
        </div>
        <div className="app-card app-list own-steps">
          {steps.map((step) => {
            const Icon = STEP_ICONS[step.state];
            return (
              <div key={step.text} data-state={step.state}>
                <Icon size="1.25em" strokeWidth={2.2} />
                <p>
                  {step.text}
                  {step.note && <span>{step.note}</span>}
                </p>
              </div>
            );
          })}
        </div>
        <p className="app-btn app-btn--wide">{button}</p>
        <p className="app-btn app-btn--wide" data-tone="quiet">
          {second}
        </p>
      </div>
    </Phone>
  );
}
