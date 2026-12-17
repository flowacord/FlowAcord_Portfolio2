import React from "react";
import {
  ArrowDown,
  ArrowUp,
  ChartColumn,
  Check,
  FileCheck,
  Flag,
  House,
  IndianRupee,
  Landmark,
  Plus,
  ScanLine,
  Search,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Phone, ProductLogo } from "./Frame";

const shortcuts: [LucideIcon, string][] = [
  [IndianRupee, "New sale"],
  [ArrowDown, "Receipt"],
  [ArrowUp, "Payment"],
  [ScanLine, "Scan"],
  [ChartColumn, "Reports"],
  [Users, "Parties"],
  [Flag, "Sales team"],
  [FileCheck, "Statements"],
];

/** The app's home: what is owed today, the everyday actions and the latest entries. */
export function FlowBizPhone({ className }: { className?: string }) {
  return (
    <Phone
      className={className}
      label="FlowBiz on a phone: ₹18,42,600 to receive today, with shortcuts for sales, receipts and reports, and the latest entries. Sample data."
    >
      <div className="app">
        <p className="app-small">Sunrise Traders</p>
        <p className="app-title">Home</p>

        <div className="app-card">
          <p className="app-small">Receivable today</p>
          <p className="app-big">₹18,42,600</p>
          <p className="app-small">142 parties, 31 overdue</p>
          <div className="app-trio">
            <p>
              <span>Sales today</span>₹2,41,300
            </p>
            <p>
              <span>Collected</span>₹96,500
            </p>
            <p>
              <span>Cash + bank</span>₹7,08,215
            </p>
          </div>
        </div>

        <div className="app-card app-grid">
          {shortcuts.map(([Icon, name]) => (
            <p key={name}>
              <span className="app-tile">
                <Icon size="1.25em" strokeWidth={2} />
              </span>
              {name}
            </p>
          ))}
        </div>

        <p className="app-heading">Recent</p>
        <div className="app-card app-list">
          <div>
            <span className="app-avatar">GS</span>
            <p>
              Receipt 311<span>Gupta Stores, UPI</span>
            </p>
            <b>₹12,000</b>
          </div>
          <div>
            <span className="app-avatar">ST</span>
            <p>
              Sale 702<span>Sharma Traders</span>
            </p>
            <b>₹41,280</b>
          </div>
          <div>
            <span className="app-avatar">KS</span>
            <p>
              Payment 188<span>Kalinga Steel, NEFT</span>
            </p>
            <b>₹63,250</b>
          </div>
        </div>
      </div>

      <div className="app-nav">
        <p data-on>
          <House size="1.4em" strokeWidth={2} />
          Home
        </p>
        <p>
          <Users size="1.4em" strokeWidth={2} />
          Parties
        </p>
        <p>
          <ChartColumn size="1.4em" strokeWidth={2} />
          Reports
        </p>
        <p>
          <Sparkles size="1.4em" strokeWidth={2} />
          Ask AI
        </p>
      </div>
    </Phone>
  );
}

const menu: [LucideIcon, string][] = [
  [House, "Home"],
  [IndianRupee, "Outstanding"],
  [Users, "Parties"],
  [ChartColumn, "Reports"],
  [FileCheck, "Statements"],
  [Landmark, "Cash and bank"],
  [Flag, "Sales team"],
  [Sparkles, "Ask AI"],
];

const totals = [
  ["Receivable", "₹18,42,600", "31 of 142 parties overdue"],
  ["Sales today", "₹2,41,300", "18 bills"],
  ["Collected today", "₹96,500", "7 receipts"],
  ["Cash and bank", "₹7,08,215", "3 accounts"],
];

// Collections in ₹ lakh, January to December
const months = [7.7, 10.3, 7.0, 12.5, 11.0, 15.1, 13.6, 14.2, 16.2, 14.7, 18.4, 15.6];
const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const owed: [string, string, number][] = [
  ["Sharma Traders", "₹2,84,300", 100],
  ["Mahanadi Textiles", "₹2,16,000", 76],
  ["Gupta Stores", "₹1,18,000", 41],
  ["Kalinga Steel", "₹96,400", 34],
];

const entries = [
  ["10:58", "Receipt", "Sharma Traders", "₹42,500"],
  ["10:44", "Sale", "Gupta Stores", "₹1,18,000"],
  ["10:31", "Receipt", "Gupta Stores", "₹12,000"],
];

/** The same books on the office screen. */
export function FlowBizDesktop({ className = "" }: { className?: string }) {
  return (
    <div
      className={`desk ${className}`}
      role="img"
      aria-label="FlowBiz on a computer: receivables, today’s sales and collections, cash and bank, collections by month, and the parties who owe the most. Sample data."
    >
      <div className="desk-in" aria-hidden="true">
        <div className="desk-side">
          <ProductLogo product="flowbiz" />
          {menu.map(([Icon, name], i) => (
            <p key={name} data-on={i === 0 || undefined}>
              <Icon size="1.2em" strokeWidth={1.8} />
              {name}
            </p>
          ))}
        </div>

        <div className="desk-main">
          <div className="desk-top">
            <p className="desk-title">Sunrise Traders</p>
            <p className="desk-search">
              <Search size="1.1em" strokeWidth={2} />
              Party, bill or item
            </p>
            <p className="desk-synced">
              <Check size="1.1em" strokeWidth={2.5} />
              In step with Tally
            </p>
            <p className="desk-new">
              <Plus size="1.1em" strokeWidth={2.5} />
              New entry
            </p>
          </div>

          <div className="desk-totals">
            {totals.map(([name, value, note]) => (
              <p key={name}>
                {name}
                <b>{value}</b>
                <span>{note}</span>
              </p>
            ))}
          </div>

          <div className="desk-row">
            <div className="desk-card">
              <p className="desk-card-title">
                Collections by month <span>December ₹15.6 lakh</span>
              </p>
              <div className="desk-bars">
                {months.map((lakh, i) => (
                  <span key={monthNames[i]} data-on={i === months.length - 1 || undefined}>
                    <i style={{ height: `${(lakh / 20) * 100}%` }} />
                    {monthNames[i]}
                  </span>
                ))}
              </div>
            </div>
            <div className="desk-card">
              <p className="desk-card-title">Who owes you most</p>
              {owed.map(([name, amount, share]) => (
                <p key={name} className="desk-owed">
                  {name}
                  <b>{amount}</b>
                  <i>
                    <i style={{ width: `${share}%` }} />
                  </i>
                </p>
              ))}
            </div>
          </div>

          <div className="desk-card">
            <p className="desk-card-title">Latest entries</p>
            {entries.map(([time, kind, party, amount]) => (
              <p key={time} className="desk-entry">
                <span>{time}</span>
                <span>{kind}</span>
                {party}
                <span className="desk-ok">
                  <Check size="1em" strokeWidth={2.5} />
                  In Tally
                </span>
                <b>{amount}</b>
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
