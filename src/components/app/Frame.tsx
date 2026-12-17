import React from "react";
import { BatteryFull, Signal, Wifi } from "lucide-react";

/*
 * Pictures of the two apps, built in code so they stay sharp at any size.
 * Every measure inside a frame is in em, and the frame sets the font size from its own width,
 * so a screen scales like a photograph. They are pictures: nothing in them can be pressed.
 * All names and amounts are samples.
 */

type PhoneProps = {
  /** What the screen shows, for people who can't see it. */
  label: string;
  time?: string;
  className?: string;
  children: React.ReactNode;
};

export function Phone({ label, time = "9:41", className = "", children }: PhoneProps) {
  return (
    <div className={`phone ${className}`} role="img" aria-label={label}>
      <div className="phone-screen" aria-hidden="true">
        <div className="phone-status">
          <span>{time}</span>
          <span>
            <Signal size="1em" strokeWidth={2.5} />
            <Wifi size="1em" strokeWidth={2.5} />
            <BatteryFull size="1.3em" strokeWidth={2} />
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}

/** The two product logos. Navy and violet, for light grounds. */
export function ProductLogo({ product, className = "" }: { product: "flowbiz" | "flowhrms"; className?: string }) {
  const name = product === "flowbiz" ? "FlowBiz" : "FlowHRMS";
  return <img className={className} src={`/${product}-logo.svg`} alt={name} />;
}
