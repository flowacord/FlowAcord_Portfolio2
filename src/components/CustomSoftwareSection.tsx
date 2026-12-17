"use client";

import React, { useId, useState } from "react";
import { CUSTOM_EXAMPLES, CustomDesktop, CustomPhone } from "./app/CustomScreens";
import { askAbout } from "@/lib/demoRequest";

const SAMPLE_NAME = "Apex Enterprises";

// What we make besides the two products
const kinds = [
  {
    title: "Web software",
    desc: "Opens in any browser. Each person sees only what you allow.",
  },
  {
    title: "Mobile apps",
    desc: "Android and iOS apps for your staff, your dealers or your customers.",
  },
  {
    title: "Links to Tally and other apps",
    desc: "Entries move between the software you already use, so nobody types them twice.",
  },
  {
    title: "Additions to our products",
    desc: "A form, an approval step or a report of your own inside FlowBiz or FlowHRMS.",
  },
];

/** Web software and apps made to order, shown with the visitor's own business name on them. */
export default function CustomSoftwareSection() {
  const uid = useId();
  const [name, setName] = useState("");
  const [active, setActive] = useState(0);
  const typed = name.replace(/\s+/g, " ").trim();
  const business = typed || SAMPLE_NAME;
  const example = CUSTOM_EXAMPLES[active];

  return (
    <section id="custom-software" className="section section--follow">
      <div className="site-wrapper">
        <div className="section-head section-head--split">
          <h2 className="section-title">
            Need your own software? <span className="keep">We build that too.</span>
          </h2>
          <p className="section-subtitle">
            The team behind FlowBiz and FlowHRMS also makes web software and mobile apps for the way your business works.
          </p>
        </div>

        <div className="stage own-stage">
          <div className="own-controls">
            <div className="own-field">
              <label htmlFor={`${uid}-name`}>Put your business name on it</label>
              <input
                id={`${uid}-name`}
                type="text"
                maxLength={48}
                autoComplete="organization"
                spellCheck={false}
                placeholder={SAMPLE_NAME}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="demo-field"
              />
            </div>
            <div className="own-choice" role="group" aria-labelledby={`${uid}-kind`}>
              <p id={`${uid}-kind`}>See an example for</p>
              <div className="segmented">
                {CUSTOM_EXAMPLES.map(({ key, choice }, index) => (
                  <button key={key} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
                    {choice}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="own-screens">
            <CustomDesktop business={business} example={example} />
            <CustomPhone business={business} example={example} className="own-phone" />
          </div>
        </div>
        <p className="stage-caption">Sample screens, to show the idea. Yours are made around your own work.</p>

        <ul className="more own-kinds" role="list">
          {kinds.map((kind) => (
            <li key={kind.title}>
              <h3>{kind.title}</h3>
              <p>{kind.desc}</p>
            </li>
          ))}
        </ul>

        <div className="section-actions">
          <a href="#contact" className="btn-primary" onClick={() => askAbout({ product: "custom", company: typed })}>
            Tell us what you need
          </a>
        </div>
      </div>
    </section>
  );
}
