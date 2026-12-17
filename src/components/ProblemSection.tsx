import React from "react";
import { Check, ClipboardList, MessageCircle, Monitor, Table2 } from "lucide-react";

/* Where the numbers live today, and what changes with Flowacord */
const tools = [
  {
    icon: Monitor,
    name: "Tally",
    today: "Only on the office computer, so sales can’t see who already owes you",
    connected: "On web and phone too, with FlowBiz",
  },
  {
    icon: Table2,
    name: "Excel",
    today: "Sales written in a sheet, then typed into Tally again",
    connected: "Entered once in FlowBiz, posted into Tally",
  },
  {
    icon: MessageCircle,
    name: "WhatsApp",
    today: "Payment follow-ups, sent when someone remembers",
    connected: "Reminders on your schedule, with a payment link",
  },
  {
    icon: ClipboardList,
    name: "Paper register",
    today: "Attendance counted by hand before every payroll",
    connected: "Phone check-in on FlowHRMS, payroll from approved days",
  },
];

export default function ProblemSection() {
  return (
    <section id="problem" className="section section--follow">
      <div className="site-wrapper">
        <div className="section-head">
          <h2 className="section-title">Tally, Excel and WhatsApp don’t talk to each other</h2>
          <p className="section-subtitle">
            So the same numbers get typed again and again, and you only see where you stand at month-end.
          </p>
        </div>

        <table className="compare">
          <thead>
            <tr>
              <th scope="col">Where it sits</th>
              <th scope="col">Today</th>
              <th scope="col">With Flowacord</th>
            </tr>
          </thead>
          <tbody>
            {tools.map(({ icon: Icon, name, today, connected }) => (
              <tr key={name}>
                <th scope="row">
                  <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                  {name}
                </th>
                <td data-label="Today">{today}</td>
                <td data-label="With Flowacord">
                  <Check size={20} strokeWidth={2} aria-hidden="true" />
                  {connected}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
