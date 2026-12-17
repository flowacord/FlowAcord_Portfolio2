import React from "react";
import { FadeInWhenVisible } from "./MotionWrappers";
import GooglePlayButton, { PLAY_STORE_LINKS } from "./GooglePlayButton";
import { ProductLogo } from "./app/Frame";
import { FlowBizPhone } from "./app/FlowBizScreens";
import { HrmsHomePhone } from "./app/FlowHrmsScreens";

const products = [
  {
    key: "flowbiz",
    name: "FlowBiz",
    tagline: "Your Tally books, live on every screen",
    desc: "See who owes you, record sales and receipts, and send payment reminders. Everything goes back into Tally.",
    trialUrl: "https://biz.flowacord.com",
    playStoreUrl: PLAY_STORE_LINKS.flowbiz,
    more: "#flowbiz",
    Screen: FlowBizPhone,
  },
  {
    key: "flowhrms",
    name: "FlowHRMS",
    tagline: "Who worked, what got done, what to pay",
    desc: "Staff check in, apply for leave and finish tasks on their phones. Payroll comes from what you approved.",
    trialUrl: "https://hrms.flowacord.com",
    playStoreUrl: PLAY_STORE_LINKS.flowhrms,
    more: "#flowhrms",
    Screen: HrmsHomePhone,
  },
] as const;

export default function ProductsSection() {
  return (
    <section id="products" className="section">
      <div className="site-wrapper">
        <div className="section-head section-head--split">
          <h2 className="section-title">Two products. <span className="keep">One aligned business.</span></h2>
          <p className="section-subtitle">Start with the one you need today, or use both.</p>
        </div>

        <div className="products">
          {products.map(({ key, name, tagline, desc, trialUrl, playStoreUrl, more, Screen }) => (
            <article key={key} id={`product-${key}`} className="product" data-product={key}>
              <ProductLogo product={key} className="product-logo" />
              <h3 className="product-tagline">{tagline}</h3>
              <p className="product-desc">{desc}</p>
              <div className="product-actions">
                <a
                  href={trialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  aria-label={`Start 7-day free trial of ${name} (opens in a new tab)`}
                >
                  Start 7-day free trial
                </a>
                <GooglePlayButton product={name} href={playStoreUrl} />
              </div>
              <a href={more} className="text-link product-more">
                More about {name}
              </a>
              <FadeInWhenVisible className="product-screen">
                <Screen />
              </FadeInWhenVisible>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
