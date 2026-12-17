import React from "react";
import TallyDemo from "./TallyDemo";

// A real sequence: what happens when a business on Tally starts using FlowBiz.
const steps = [
  {
    title: "Install the connector",
    desc: "The free FlowBiz connector goes on the computer where Tally is open. Your accountant keeps working in Tally.",
  },
  {
    title: "Your books come online",
    desc: "Ledgers, stock items and vouchers sync in the background. They stay online even when the Tally computer is off.",
  },
  {
    title: "Record entries anywhere",
    desc: "Sales, receipts and payments from the web or a phone are posted into Tally and checked, usually in about 3 seconds.",
  },
];

/** How it works with Tally: three steps, and an entry to try. Also the target of the Tally links. */
export default function ArchitectureSection() {
  return (
    <section id="architecture" className="section section--band">
      <div className="site-wrapper">
        <div id="tally" className="how">
          <div>
            <h2 className="section-title section-title--half">Don’t replace everything. Connect everything.</h2>
            <p className="section-subtitle">
              Start with one problem, connect one system, and build from there. Works with TallyPrime and Tally.ERP 9.
            </p>
            <ol className="how-steps" role="list">
              {steps.map((step, index) => (
                <li key={step.title}>
                  <span className="how-number" aria-hidden="true">
                    {index + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <TallyDemo />
            <p className="how-honest">
              This box is only a demo, so nothing is sent. In FlowBiz, the same button posts to your own Tally.{" "}
              <a
                href="https://biz.flowacord.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
                aria-label="Try it with your own books in FlowBiz (opens in a new tab)"
              >
                Try it with your own books
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
