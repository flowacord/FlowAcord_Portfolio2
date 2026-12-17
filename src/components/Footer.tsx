import React from "react";
import FlowacordLogo from "./FlowacordLogo";

const productLinks = [
  { href: "#tally", label: "Works with Tally" },
  { href: "#flowbiz", label: "FlowBiz" },
  { href: "#flowhrms", label: "FlowHRMS" },
  { href: "#custom-software", label: "Custom software" },
];

const companyLinks = [
  { href: "#philosophy", label: "Our vision" },
  { href: "#industries", label: "Industries" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Book a demo" },
];

function LinkColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2>{title}</h2>
      <ul role="list">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="site-wrapper">
        <div className="footer-grid">
          <div className="footer-brand">
            <FlowacordLogo size={32} onDark />
            <p>
              Flowacord makes FlowBiz, FlowHRMS and custom software that works with the tools you already use.
            </p>
            <p>Founder: Ankit Kedia</p>
          </div>

          <LinkColumn title="Products" links={productLinks} />
          <LinkColumn title="Company" links={companyLinks} />

          <div>
            <h2>Contact</h2>
            <address>
              <a href="tel:+918908888880">+91 89088 88880</a>
              <a href="mailto:info@flowacord.com">info@flowacord.com</a>
              <span>830, Jayadev Vihar, Lane No.5, Bhubaneswar 751013, Odisha, India</span>
            </address>
          </div>
        </div>

        <div className="footer-legal">
          <p>© {new Date().getFullYear()} Flowacord. All rights reserved.</p>
          <p>
            FlowBiz is an independent product and is not made by or affiliated with Tally Solutions. Tally, TallyPrime
            and Tally.ERP 9 are trademarks of their respective owner.
          </p>
        </div>
      </div>
    </footer>
  );
}
