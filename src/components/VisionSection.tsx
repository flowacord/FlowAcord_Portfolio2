import React from "react";

const pillars = [
  {
    title: "Align",
    desc: "Your Tally books, sales team, staff and management work from the same numbers.",
  },
  {
    title: "Accelerate",
    desc: "One-tap approvals and automatic payment reminders replace paperwork and follow-up calls.",
  },
  {
    title: "Grow",
    desc: "Add branches and people without losing track of your accounts or your team.",
  },
];

export default function VisionSection() {
  return (
    <section id="philosophy" className="section section--band">
      <div className="site-wrapper">
        <h2 className="sr-only">Our philosophy: align, accelerate, grow</h2>
        <dl className="vision-words">
          {pillars.map((pillar) => (
            <div key={pillar.title}>
              <dt>{pillar.title}</dt>
              <dd>{pillar.desc}</dd>
            </div>
          ))}
        </dl>

        <div className="vision-lines">
          <div>
            <h3>Our vision</h3>
            <p>
              To build technology that helps Indian businesses become more connected, intelligent, efficient and globally
              competitive.
            </p>
          </div>
          <div>
            <h3>Our promise</h3>
            <p>
              Align your business. Accelerate your execution. Grow with confidence. In practice, that means working with
              the software you already use, not replacing it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
