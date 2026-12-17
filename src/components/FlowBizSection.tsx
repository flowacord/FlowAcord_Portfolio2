import React from "react";
import { ArrowUpRight, Check, CheckCheck, CircleAlert, IndianRupee } from "lucide-react";
import GooglePlayButton, { PLAY_STORE_LINKS } from "./GooglePlayButton";
import { FadeInWhenVisible } from "./MotionWrappers";

/*
 * What FlowBiz does, each with a small picture of the real screen.
 * All names and amounts are samples; the note under the grid says so.
 */

const ageing = [
  { name: "Not due yet", amount: "₹6,20,300", share: 33.7 },
  { name: "1 to 30 days late", amount: "₹4,86,000", share: 26.4 },
  { name: "31 to 90 days late", amount: "₹3,94,000", share: 21.4 },
  { name: "Over 90 days late", amount: "₹3,42,300", share: 18.5 },
];

const parties = [
  ["Sharma Traders", "Oldest bill 72 days late", "₹2,84,300"],
  ["Mahanadi Textiles", "Oldest bill 34 days late", "₹2,16,000"],
  ["Gupta Stores", "Oldest bill 15 days late", "₹1,18,000"],
];

function Outstanding() {
  return (
    <div className="shot">
      <p className="shot-label">To receive</p>
      <p className="shot-total figures">₹18,42,600</p>
      <div className="ageing" aria-hidden="true">
        {ageing.map((band) => (
          <span key={band.name} style={{ flexGrow: band.share }} />
        ))}
      </div>
      <dl className="ageing-key">
        {ageing.map((band) => (
          <div key={band.name}>
            <dt>{band.name}</dt>
            <dd className="figures">{band.amount}</dd>
          </div>
        ))}
      </dl>
      <ul className="shot-rows" role="list">
        {parties.map(([name, note, amount]) => (
          <li key={name}>
            <span>
              {name}
              <small>{note}</small>
            </span>
            <b className="figures">{amount}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Reminder() {
  return (
    <div className="shot shot--chat">
      <p className="chat-name">Gupta Stores</p>
      <div className="chat-bubble">
        <p>Hello, bill 214 for ₹1,18,000 was due on 2 December. You can pay it from this link.</p>
        <p className="chat-link">
          <span>
            <IndianRupee size={18} strokeWidth={2} aria-hidden="true" />
          </span>
          <span>
            Pay ₹1,18,000
            <small>Bill 214</small>
          </span>
        </p>
        <p className="chat-time">
          10:02 <CheckCheck size={16} strokeWidth={2} aria-hidden="true" />
        </p>
      </div>
      <div className="chat-bubble chat-bubble--in">
        <p>Paid just now, thank you.</p>
        <p className="chat-time">10:09</p>
      </div>
      <p className="chat-rule">Sent every Monday for bills more than 15 days late</p>
    </div>
  );
}

const statement = [
  ["NEFT, Sharma Traders", "₹42,500", true],
  ["UPI, Gupta Stores", "₹18,000", true],
  ["Bank charges", "₹590", false],
] as const;

function Statement() {
  return (
    <div className="shot">
      <ul className="shot-rows" role="list">
        {statement.map(([line, amount, found]) => (
          <li key={line}>
            <span>
              {line}
              <small data-state={found ? "good" : "warn"}>
                {found ? (
                  <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                ) : (
                  <CircleAlert size={14} strokeWidth={2} aria-hidden="true" />
                )}
                {found ? "In Tally" : "Missing in Tally"}
              </small>
            </span>
            <b className="figures">{amount}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Ask() {
  return (
    <div className="shot">
      <p className="ask-question">Who owes us most over 90 days?</p>
      <p className="ask-answer">
        <b>11 customers</b> owe ₹3,42,300 from more than 90 days ago. Sharma Traders owes the most.
      </p>
      <p className="ask-next">A reminder is ready. Nothing is sent until you confirm.</p>
    </div>
  );
}

const profit = [
  ["Sales", "9,86,400"],
  ["Purchases", "6,12,300"],
  ["Expenses", "1,54,950"],
  ["Net profit", "2,19,150"],
];

function Match() {
  return (
    <div className="shot">
      <table className="match">
        <thead>
          <tr>
            <th scope="col">November</th>
            <th scope="col">FlowBiz</th>
            <th scope="col">Tally</th>
          </tr>
        </thead>
        <tbody>
          {profit.map(([name, amount]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td className="figures">{amount}</td>
              <td className="figures">{amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const features = [
  {
    title: "Know who owes you, bill by bill",
    desc: "Every open bill with its due date and age, straight from Tally. Share a party’s statement as a PDF.",
    Shot: Outstanding,
    size: "wide",
  },
  {
    title: "Reminders that go out by themselves",
    desc: "On WhatsApp and email, with a payment link, on the days you choose.",
    Shot: Reminder,
    size: "narrow",
  },
  {
    title: "Bank statements checked",
    desc: "Upload a PDF or Excel statement and see every line that is missing in Tally.",
    Shot: Statement,
    size: "third",
  },
  {
    title: "Answers from your own books",
    desc: "Type or speak a question. AI prepares entries too, and a person confirms each one.",
    Shot: Ask,
    size: "third",
  },
  {
    title: "Reports that match Tally",
    desc: "Trial Balance, P&L, Balance Sheet, Day Book, stock and GST summary, for any period.",
    Shot: Match,
    size: "third",
  },
];

const more = [
  {
    title: "Every entry is read back",
    desc: "FlowBiz posts it into Tally, checks it is there and shows a mistake straight away.",
  },
  {
    title: "You decide who sees what",
    desc: "Your accountant, partners and managers see only the companies and sections you allow.",
  },
  {
    title: "A summary every morning",
    desc: "The day’s collections on WhatsApp, and a “Pay these by” list from your due dates.",
  },
  {
    title: "FlowBiz Connect, a paid add-on",
    desc: "Your customers see their own bills and ledger, and order from your price list.",
  },
];

export default function FlowBizSection() {
  return (
    <section id="flowbiz" className="section">
      <div className="site-wrapper">
        <div className="section-head section-head--split">
          <h2 className="section-title">See your business without opening Tally</h2>
          <p className="section-subtitle">
            FlowBiz puts your reports, outstanding bills, cash and bank on the web and on your phone.
          </p>
        </div>

        <div className="bento">
          {features.map(({ title, desc, Shot, size }) => (
            <FadeInWhenVisible key={title} className={`bento-item bento-item--${size}`}>
              <div className="bento-copy">
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
              <Shot />
            </FadeInWhenVisible>
          ))}
        </div>
        <p className="stage-caption">Names and amounts are sample data</p>

        <ul className="more" role="list">
          {more.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </li>
          ))}
        </ul>

        <div className="section-actions">
          <a
            href="https://biz.flowacord.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Start 7-day free trial of FlowBiz (opens in a new tab)"
            className="btn-primary"
          >
            Start 7-day free trial
            <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
          </a>
          <GooglePlayButton product="FlowBiz" href={PLAY_STORE_LINKS.flowbiz} />
        </div>
      </div>
    </section>
  );
}
