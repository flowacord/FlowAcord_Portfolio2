import React from "react";
import { Check } from "lucide-react";

/** The small card on a photo: what the app shows in that line of work. All figures are samples. */
type Card =
  | { label: string; value: string; done: string }
  | { label: string; value: string; share: number }
  | { rows: [name: string, value: string][] };

type Industry = { id: string; photo: string; alt: string; title: string; desc: string; card: Card };

// ids are linked from the header nav (HeroNav.tsx); keep them in sync.
const industries: Industry[] = [
  {
    id: "industry-manufacturing",
    photo: "manufacturing",
    alt: "A worker checking a phone on the floor of a machine shop",
    title: "Manufacturing & engineering",
    desc: "Shop-floor staff check in on their phones, and payroll inputs come from approved attendance.",
    card: { label: "Shop floor today", value: "48 of 52 in", share: 92 },
  },
  {
    id: "industry-wholesale",
    photo: "wholesale",
    alt: "A woman with a tablet between the racks of a warehouse",
    title: "Wholesale & distribution",
    desc: "See what each dealer owes and send WhatsApp reminders with a payment link.",
    card: { label: "Sharma Traders owes", value: "₹1,24,500", done: "Reminder sent" },
  },
  {
    id: "industry-retail",
    photo: "retail",
    alt: "A shop manager at the counter of a home goods store",
    title: "Multi-branch retail",
    desc: "Check sales, cash and bank for every outlet, and choose which outlets each manager can see.",
    card: {
      rows: [
        ["Main Road", "₹86,200"],
        ["Station Road", "₹54,900"],
        ["City Mall", "₹71,400"],
      ],
    },
  },
  {
    id: "industry-services",
    photo: "services",
    alt: "Two colleagues looking at a laptop in a small office",
    title: "Professional services",
    desc: "Follow up on unpaid client invoices with email or WhatsApp reminders and a payment link.",
    card: { label: "Bill 218, 12 days late", value: "₹45,000", done: "Payment link sent" },
  },
  {
    id: "industry-logistics",
    photo: "logistics",
    alt: "A driver taking a photo of two cartons left at a door",
    title: "Logistics & transport",
    desc: "Drivers log trips for travel allowance and attach a photo as proof of each delivery.",
    card: { label: "Trip 3, delivered 11:40", value: "28 km", done: "Photo attached" },
  },
  {
    id: "industry-healthcare",
    photo: "healthcare",
    alt: "A medical representative talking to a pharmacist at the counter",
    title: "Healthcare & pharma",
    desc: "Track medical reps’ field visits and travel allowance, and see what each chemist owes.",
    card: { label: "Visits today", value: "6 of 8 done", share: 75 },
  },
];

function AppCard({ card }: { card: Card }) {
  if ("rows" in card) {
    return (
      <div className="photo-card" aria-hidden="true">
        {card.rows.map(([name, value]) => (
          <div key={name} className="photo-card-row">
            <span>{name}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="photo-card" aria-hidden="true">
      <span>{card.label}</span>
      <b>{card.value}</b>
      {"done" in card ? (
        <span className="photo-card-done">
          <Check strokeWidth={2.5} />
          {card.done}
        </span>
      ) : (
        <span className="photo-card-bar">
          <i style={{ width: `${card.share}%` }} />
        </span>
      )}
    </div>
  );
}

export default function IndustriesSection() {
  return (
    <section id="industries" className="section">
      <div className="site-wrapper">
        <div className="section-head section-head--split">
          <h2 className="section-title">How it fits your industry</h2>
          <p className="section-subtitle">
            Your accounting stays in Tally. We set up the rest around the work you do.
          </p>
        </div>

        <ul className="industries" role="list">
          {industries.map((industry) => (
            <li key={industry.id} id={industry.id}>
              <div className={`photo photo--${industry.photo}`}>
                <img src={`/photos/${industry.photo}.webp`} alt={industry.alt} width={1080} height={720} loading="lazy" />
                <AppCard card={industry.card} />
              </div>
              <h3>{industry.title}</h3>
              <p>{industry.desc}</p>
            </li>
          ))}
        </ul>

        <div className="industries-more">
          <p>
            Not on this list?{" "}
            <a href="#custom-software" className="text-link">
              We build software around your work
            </a>
          </p>
          <p className="industries-note">Figures on the photos are samples</p>
        </div>
      </div>
    </section>
  );
}
