import React from "react";
import {
  Briefcase,
  CalendarDays,
  Camera,
  Check,
  Clock,
  LayoutGrid,
  LockKeyhole,
  MapPin,
  Menu,
  ReceiptIndianRupee,
  ShieldCheck,
  SquareCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Phone, ProductLogo } from "./Frame";

const tabs: LucideIcon[] = [LayoutGrid, Clock, Users, SquareCheck, Menu];

function Screen({
  label,
  tab,
  time,
  className,
  children,
}: {
  label: string;
  /** Which of the five bottom tabs is lit. */
  tab: number;
  time?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Phone className={className} label={label} time={time}>
      <div className="app-brand">
        <ProductLogo product="flowhrms" />
      </div>
      <div className="app">{children}</div>
      <div className="app-nav app-nav--icons">
        {tabs.map((Icon, i) => (
          <p key={i} data-on={i === tab || undefined}>
            <Icon size="1.5em" strokeWidth={2} />
          </p>
        ))}
      </div>
    </Phone>
  );
}

const modules: [LucideIcon, string, string, string][] = [
  [Clock, "Attendance", "34 on duty", "good"],
  [SquareCheck, "Tasks", "7 open", "info"],
  [CalendarDays, "Leave", "1 waiting", "warn"],
  [ReceiptIndianRupee, "Payroll", "December", "brand"],
];

/** What the owner opens first: who is in, what is waiting, and payroll. */
export function HrmsHomePhone({ className }: { className?: string }) {
  return (
    <Screen
      className={className}
      tab={0}
      label="FlowHRMS on a phone: 38 people in the team, 34 on duty and 1 leave request waiting, with attendance, tasks, leave and payroll. Sample data."
    >
      <p className="app-small">Sunrise Traders</p>
      <p className="app-title">Good morning, Anita</p>
      <div className="app-stats">
        <p>
          <b>38</b>In the team
        </p>
        <p>
          <b data-tone="good">34</b>On duty
        </p>
        <p>
          <b data-tone="warn">1</b>Leave waiting
        </p>
      </div>
      <div className="app-modules">
        {modules.map(([Icon, name, note, tone]) => (
          <p key={name} className="app-card">
            <span className="app-tile" data-tone={tone}>
              <Icon size="1.25em" strokeWidth={2} />
            </span>
            <b>{name}</b>
            {note}
          </p>
        ))}
      </div>
      <div className="app-card app-run">
        <p>
          <b>Payroll for December</b>
          38 people, attendance approved
        </p>
        <span className="app-btn">Run</span>
      </div>
      <p className="app-heading">Today</p>
      <div className="app-card app-list">
        <div>
          <span className="app-avatar">PS</span>
          <p>
            Priya Sahu<span>Punched in, main office</span>
          </p>
          <b>9:02</b>
        </div>
        <div>
          <span className="app-avatar">MR</span>
          <p>
            Mahesh Rout<span>Reached Kalinga Steel</span>
          </p>
          <b>10:40</b>
        </div>
      </div>
    </Screen>
  );
}

/** Punching in. With `live`, the hero plays the moment once: first the button, then the result. */
export function PunchPhone({ className, live = false }: { className?: string; live?: boolean }) {
  return (
    <Screen
      className={className}
      tab={1}
      time="9:02"
      label="FlowHRMS on a phone: Priya has punched in at the main office at 9:02 am, with the location confirmed. Sample data."
    >
      <div className="app-switch">
        <p data-on>My punch</p>
        <p>Team attendance</p>
      </div>
      <p className="app-small">Namaste, Priya</p>
      <p className="app-title">My punch</p>
      <div className="app-card app-punch" data-live={live || undefined}>
        <p className="app-chip">
          <Briefcase size="1.1em" strokeWidth={2} />
          9:30 am to 6:30 pm
        </p>
        <p className="app-chip">
          <MapPin size="1.1em" strokeWidth={2} />
          Main office
        </p>
        <p className="app-clock">9:02:14 am</p>
        <div className="app-swap">
          <p className="app-chip" data-tone="good" data-when="after">
            <Check size="1.1em" strokeWidth={2.5} />
            On duty
          </p>
          <p className="app-chip" data-tone="warn" data-when="before">
            <Clock size="1.1em" strokeWidth={2} />
            Not punched in yet
          </p>
        </div>
        <div className="app-swap">
          <p className="app-btn app-btn--wide" data-tone="quiet" data-when="after">
            Punch out
          </p>
          <p className="app-btn app-btn--wide" data-tone="good" data-when="before">
            Punch in
          </p>
        </div>
        <p className="app-found">
          <ShieldCheck size="1.2em" strokeWidth={2} />
          Location found, within 20 m
        </p>
      </div>
      <p className="app-heading">Today</p>
      <div className="app-swap">
        <div className="app-card app-list" data-when="after">
          <div>
            <span className="app-tile" data-tone="good">
              <Check size="1.25em" strokeWidth={2.5} />
            </span>
            <p>
              Punched in<span>Main office</span>
            </p>
            <b>9:02 am</b>
          </div>
        </div>
        <div className="app-card app-list" data-when="before">
          <div>
            <span className="app-tile">
              <Clock size="1.25em" strokeWidth={2} />
            </span>
            <p>
              No punches yet<span>Punch in to start your shift</span>
            </p>
          </div>
        </div>
      </div>
    </Screen>
  );
}

export function LeavePhone({ className }: { className?: string }) {
  return (
    <Screen
      className={className}
      tab={0}
      label="FlowHRMS approvals on a phone: Anita Das asks for one day of leave, to be approved as paid or unpaid, and Ravi Behera asks for two hours of overtime. Sample data."
    >
      <p className="app-title">Approvals</p>
      <div className="app-switch">
        <p data-on>Leave 1</p>
        <p>Overtime 1</p>
        <p>Expenses 2</p>
      </div>
      <div className="app-card app-ask">
        <div className="app-list">
          <div>
            <span className="app-avatar">AD</span>
            <p>
              Anita Das<span>Accounts, 6 days of leave left</span>
            </p>
          </div>
        </div>
        <p className="app-ask-line">
          <CalendarDays size="1.2em" strokeWidth={2} />
          Friday 18 December, 1 day
        </p>
        <p className="app-small">Family function in Cuttack.</p>
        <div className="app-switch">
          <p data-on>Paid</p>
          <p>Unpaid</p>
        </div>
        <div className="app-pair">
          <span className="app-btn" data-tone="quiet">
            Reject
          </span>
          <span className="app-btn">Approve</span>
        </div>
      </div>
      <p className="app-heading">Overtime</p>
      <div className="app-card app-list">
        <div>
          <span className="app-avatar">RB</span>
          <p>
            Ravi Behera<span>Wednesday, dispatch</span>
          </p>
          <b>2 h</b>
        </div>
      </div>
    </Screen>
  );
}

export function TasksPhone({ className }: { className?: string }) {
  return (
    <Screen
      className={className}
      tab={3}
      label="FlowHRMS tasks on a phone: a warehouse task finished with a photo as proof, and a field visit of 12.4 km by road with its travel allowance. Sample data."
    >
      <p className="app-title">Team tasks</p>
      <div className="app-card app-task">
        <img src="/photos/cartons.webp" alt="" loading="lazy" />
        <p className="app-chip" data-tone="good">
          <Check size="1.1em" strokeWidth={2.5} />
          Done
        </p>
        <b>Count the cartons for order 6631</b>
        <p className="app-ask-line">
          <Camera size="1.2em" strokeWidth={2} />
          Photo taken in the app, 11:18 am
        </p>
      </div>
      <p className="app-heading">Field visit</p>
      <div className="app-card app-trip">
        <p>
          Left the office<b>9:50</b>
        </p>
        <p>
          Reached Kalinga Steel<b>10:40</b>
        </p>
        <p>
          Back at the office<b>12:35</b>
        </p>
        <div>
          <span>12.4 km by road</span>
          <b>₹99 allowance</b>
        </div>
      </div>
    </Screen>
  );
}

const pay = [
  ["Days present", "22"],
  ["Paid leave", "1"],
  ["Late marks", "0"],
];

export function PayrollPhone({ className }: { className?: string }) {
  return (
    <Screen
      className={className}
      tab={4}
      label="FlowHRMS payroll on a phone: 22 days present and 1 day of paid leave make 23 payable days, and the run locks after the accountant signs off. Sample data."
    >
      <p className="app-small">Payroll</p>
      <p className="app-title">November 2026</p>
      <div className="app-card">
        <div className="app-list">
          <div>
            <span className="app-avatar">PS</span>
            <p>
              Priya Sahu<span>Sales, main office</span>
            </p>
          </div>
        </div>
        <div className="app-sum">
          {pay.map(([name, days]) => (
            <p key={name}>
              {name}
              <b>{days}</b>
            </p>
          ))}
          <p>
            Payable days<b>23</b>
          </p>
        </div>
      </div>
      <p className="app-heading">This run</p>
      <div className="app-card app-steps">
        <p>
          <Check size="1.2em" strokeWidth={2.5} />
          Attendance approved
        </p>
        <p>
          <Check size="1.2em" strokeWidth={2.5} />
          Leave and overtime approved
        </p>
        <p>
          <Check size="1.2em" strokeWidth={2.5} />
          Signed off by the accountant
        </p>
        <p>
          <LockKeyhole size="1.2em" strokeWidth={2} />
          Locked, payslips sent
        </p>
      </div>
    </Screen>
  );
}
