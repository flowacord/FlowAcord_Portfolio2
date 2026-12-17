"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import ThemedSelect from "./ThemedSelect";
import { customEase } from "./MotionWrappers";
import { useFigure } from "./figures/useFigure";
import { relay } from "@/lib/hairline/figures";

/*
 * The product's one job, to try: make an entry, and see it arrive in Tally's day book.
 * Nothing is sent anywhere; the parties and amounts are sample data and say so.
 */

const PARTIES = ["Sharma Traders", "Gupta Stores", "Kalinga Steel"] as const;
type Party = (typeof PARTIES)[number];
const PARTY_OPTIONS = PARTIES.map((party) => ({ value: party, label: party }));

type Kind = "Receipt" | "Sale" | "Payment";
const PRESETS: Record<Kind, { party: Party; amount: number }> = {
  Receipt: { party: "Sharma Traders", amount: 42500 },
  Sale: { party: "Gupta Stores", amount: 118000 },
  Payment: { party: "Kalinga Steel", amount: 63250 },
};
const KINDS = Object.keys(PRESETS) as Kind[];

type Entry = { id: number; party: string; kind: Kind; amount: number };
const OPENING: Entry[] = [
  { id: 4, party: "Kalinga Steel", kind: "Sale", amount: 96400 },
  { id: 3, party: "Sharma Traders", kind: "Receipt", amount: 28000 },
  { id: 2, party: "Gupta Stores", kind: "Payment", amount: 15750 },
  { id: 1, party: "Sharma Traders", kind: "Sale", amount: 54200 },
];

/** The site says "usually in about 3 seconds", so that is how long it takes here too. */
const POST_MS = 2800;
const MAX_DIGITS = 9;
const rupees = (amount: number) => amount.toLocaleString("en-IN");

type Phase = "ready" | "posting" | "posted";

export default function TallyDemo() {
  const uid = useId();
  const reduceMotion = useReducedMotion();
  const [kind, setKind] = useState<Kind>("Receipt");
  const [party, setParty] = useState<Party>(PRESETS.Receipt.party);
  const [amount, setAmount] = useState(PRESETS.Receipt.amount);
  const [phase, setPhase] = useState<Phase>("ready");
  const [elapsed, setElapsed] = useState(0);
  const [book, setBook] = useState(OPENING);
  const [missing, setMissing] = useState(false);
  const nextId = useRef(OPENING.length + 1);
  const frame = useRef(0);
  const touched = useRef(false);
  const box = useRef<HTMLDivElement>(null);

  const { host, figure } = useFigure((el) =>
    relay(el, "The connector: an entry travels along the cable, through a small box, and on to Tally"),
  );

  const post = useCallback(
    (entry: Omit<Entry, "id">) => {
      const land = () => {
        const id = nextId.current++;
        setBook((rows) => [{ ...entry, id }, ...rows].slice(0, OPENING.length));
        setElapsed(POST_MS);
        setPhase("posted");
      };
      cancelAnimationFrame(frame.current);
      if (reduceMotion) {
        land();
        return;
      }
      setPhase("posting");
      setElapsed(0);
      figure.current?.send(POST_MS);
      const start = performance.now();
      const tick = (now: number) => {
        const gone = now - start;
        if (gone >= POST_MS) {
          land();
          return;
        }
        setElapsed(gone);
        frame.current = requestAnimationFrame(tick);
      };
      frame.current = requestAnimationFrame(tick);
    },
    [figure, reduceMotion],
  );

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  // Plays once by itself when it is first on screen, so the idea is clear before anyone touches it
  useEffect(() => {
    const el = box.current;
    if (!el || reduceMotion) return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = window.setTimeout(() => {
          if (!touched.current) post({ kind: "Receipt", ...PRESETS.Receipt });
        }, 700);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [post, reduceMotion]);

  const choose = (next: Kind) => {
    touched.current = true;
    setKind(next);
    setParty(PRESETS[next].party);
    setAmount(PRESETS[next].amount);
    setMissing(false);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phase === "posting") return;
    touched.current = true;
    if (!amount) {
      setMissing(true);
      return;
    }
    post({ kind, party, amount });
  };

  return (
    <div ref={box} className="demo">
      <form className="demo-form" onSubmit={submit} noValidate aria-label="Try it: make a sample entry">
        <div className="demo-head">
          <p className="demo-title">New entry on your phone</p>
          <p className="demo-note">Sample data</p>
        </div>

        <div className="segmented" role="group" aria-label="Kind of entry">
          {KINDS.map((k) => (
            <button key={k} type="button" aria-pressed={k === kind} onClick={() => choose(k)}>
              {k}
            </button>
          ))}
        </div>

        <div className="demo-fields">
          <div className="demo-party">
            <label className="sr-only" htmlFor={`${uid}-party`}>
              Party
            </label>
            <ThemedSelect<Party>
              id={`${uid}-party`}
              options={PARTY_OPTIONS}
              value={party}
              placeholder="Party"
              onChange={(next) => {
                touched.current = true;
                setParty(next);
              }}
            />
          </div>
          <div className="demo-amount">
            <label className="sr-only" htmlFor={`${uid}-amount`}>
              Amount in rupees
            </label>
            <span aria-hidden="true">₹</span>
            <input
              id={`${uid}-amount`}
              className="demo-field figures"
              inputMode="numeric"
              autoComplete="off"
              value={amount ? rupees(amount) : ""}
              aria-invalid={missing || undefined}
              aria-describedby={missing ? `${uid}-missing` : undefined}
              onFocus={() => {
                touched.current = true;
              }}
              onChange={(e) => {
                touched.current = true;
                setAmount(Number(e.target.value.replace(/\D/g, "").slice(0, MAX_DIGITS)));
                setMissing(false);
              }}
            />
          </div>
          <button type="submit" className="btn-primary demo-post" aria-disabled={phase === "posting"}>
            Post to Tally
          </button>
        </div>
        {missing && (
          <p id={`${uid}-missing`} className="demo-missing" role="alert">
            Enter an amount first.
          </p>
        )}
      </form>

      <div className="demo-relay">
        <div ref={host} className="demo-relay-figure" />
        {/* The running timer is for the eye; screen readers hear the result once */}
        <p className="demo-status" aria-hidden="true" data-phase={phase}>
          {phase === "ready" && "Ready to post"}
          {phase === "posting" && (
            <>
              Posting <span className="figures">{(elapsed / 1000).toFixed(1)} s</span>
            </>
          )}
          {phase === "posted" && (
            <>
              <Check size={16} strokeWidth={2} />
              Posted and checked
              {!reduceMotion && <span className="figures"> in {(elapsed / 1000).toFixed(1)} s</span>}
            </>
          )}
        </p>
        <p className="sr-only" role="status">
          {phase === "posted" && `${book[0].kind}, ${book[0].party}, ₹${rupees(book[0].amount)}: posted to Tally and checked.`}
        </p>
      </div>

      <div className="demo-book">
        <table>
          <caption>Day book in Tally</caption>
          <thead>
            <tr>
              <th scope="col">Party</th>
              <th scope="col">Voucher</th>
              <th scope="col">Debit</th>
              <th scope="col">Credit</th>
            </tr>
          </thead>
          <tbody>
            {book.map((row) => (
              <motion.tr
                key={row.id}
                layout="position"
                initial={row.id > OPENING.length ? { opacity: 0, y: -14 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: customEase }}
                className={row.id > OPENING.length ? "is-new" : undefined}
              >
                <td>{row.party}</td>
                <td>{row.kind === "Sale" ? "Sales" : row.kind}</td>
                {/* As in Tally's own day book: money received is a credit to the party, the rest a debit */}
                <td className="figures">{row.kind === "Receipt" ? "" : rupees(row.amount)}</td>
                <td className="figures">{row.kind === "Receipt" ? rupees(row.amount) : ""}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
