import React from "react";
import { BookOpenCheck, MonitorSmartphone, UserCheck, type LucideIcon } from "lucide-react";

export type HeroProduct = {
  key: "flowbiz" | "flowhrms";
  name: string;
  /** The product's panel further down this page. */
  href: string;
  /** The product's web app, used for "Sign in". */
  appUrl: string;
  icon: LucideIcon;
  /** One line, for menus. */
  tagline: string;
  /** One short line, for the hero. */
  description: string;
};

export const HERO_PRODUCTS: HeroProduct[] = [
  {
    key: "flowbiz",
    name: "FlowBiz",
    href: "#product-flowbiz",
    appUrl: "https://biz.flowacord.com",
    icon: BookOpenCheck,
    tagline: "Your Tally books on every screen",
    description: "Receivables, stock and reports, live from Tally",
  },
  {
    key: "flowhrms",
    name: "FlowHRMS",
    href: "#product-flowhrms",
    appUrl: "https://hrms.flowacord.com",
    icon: UserCheck,
    tagline: "Phone-first HR for Indian teams",
    description: "Attendance, leave and approvals on the phone",
  },
];

/** Beside the two products in the menus. It has no app to sign in to, so it is not one of them. */
export const CUSTOM_SOFTWARE = {
  name: "Custom software",
  href: "#custom-software",
  icon: MonitorSmartphone,
  tagline: "Web and mobile, made for you",
};

/** The icon tile used in the menus. */
export function ProductMark({ product, size = 36 }: { product: { icon: LucideIcon }; size?: number }) {
  const Icon = product.icon;
  return (
    <span className="product-mark" style={{ width: size, height: size }} aria-hidden="true">
      <Icon size={18} strokeWidth={1.5} />
    </span>
  );
}
