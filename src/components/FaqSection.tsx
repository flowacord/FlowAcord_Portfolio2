"use client";

import React, { useId, useState } from "react";
import { Plus } from "lucide-react";

const faqs: { q: string; a: React.ReactNode }[] = [
  {
    q: "Do we have to replace Tally or our existing software?",
    a: "No. Flowacord connects to the software you already use instead of replacing it. Your accountants keep working in TallyPrime or Tally.ERP 9, and FlowBiz puts the same books on the web and on phones for everyone else.",
  },
  {
    q: "What is the relationship between Flowacord, FlowBiz, and FlowHRMS?",
    a: "Flowacord is the company. FlowBiz and FlowHRMS are its two products. FlowBiz puts your Tally books on the web and on your phone. FlowHRMS runs attendance, approvals, field visits, tasks and payroll inputs from the phone. You can use either one, or both. We also build custom web software and mobile apps.",
  },
  {
    q: "How does WhatsApp automation work for our business?",
    a: "FlowBiz sends payment reminders to customers who owe you, on WhatsApp and by email. Each reminder includes a payment link, so the customer can pay straight away.",
  },
  {
    q: "Can our on-ground sales representatives use Flowacord on mobile?",
    a: "Yes. Both products have Android and iOS apps as well as a web app. In FlowBiz, your team can look up parties and outstanding bills and record entries that are posted to Tally. In FlowHRMS, field staff check in, log visits and complete tasks with photo proof.",
  },
  {
    q: "How long does implementation take?",
    a: (
      <>
        FlowHRMS can go live the same day, and you can sign up yourself at{" "}
        <a href="https://hrms.flowacord.com" target="_blank" rel="noopener noreferrer" className="text-link">
          hrms.flowacord.com
        </a>
        . For FlowBiz, setup depends on how your Tally is installed. We’ll walk you through it on a demo.
      </>
    ),
  },
  {
    q: "Can Flowacord accommodate our company’s unique workflows?",
    a: "Yes. We add forms, approval steps and reports to our products, and we build complete web software and mobile apps from scratch. Examples are a discount approval chain, production job cards or branch-wise commission tracking.",
  },
  {
    q: "How is our sensitive financial and customer data secured?",
    a: "Access is role-based: each person sees only the companies and sections you allow. We’ll walk you through the rest of the security setup on a demo.",
  },
  {
    q: "How do we get started with Flowacord?",
    a: (
      <>
        <a href="#contact" className="text-link">Book a demo</a> or call{" "}
        <a href="tel:+918908888880" className="text-link">+91 89088 88880</a>. Both products come with a 7-day free trial.
      </>
    ),
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="faq" className="section">
      <div className="site-wrapper split">
        <div className="split-aside">
          <h2 className="section-title">Frequently asked questions</h2>
          <p className="section-subtitle">
            Not here? Call us on{" "}
            <a href="tel:+918908888880" className="text-link">
              +91 89088 88880
            </a>{" "}
            or write to{" "}
            <a href="mailto:info@flowacord.com" className="text-link">
              info@flowacord.com
            </a>
            .
          </p>
        </div>

        <div className="faq">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const buttonId = `${baseId}-q${idx}`;
            const panelId = `${baseId}-a${idx}`;
            return (
              <div key={faq.q} className="faq-item" data-open={isOpen || undefined}>
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                  >
                    {faq.q}
                    <Plus size={20} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </h3>
                {/* Always in the page, so search engines can read the closed answers too */}
                <div id={panelId} role="region" aria-labelledby={buttonId} className="faq-answer" hidden={!isOpen}>
                  <p>{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
