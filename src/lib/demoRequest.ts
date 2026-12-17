/**
 * The demo form emails its details to Flowacord through EmailJS (emailjs.com). The site is static
 * files, so the visitor's browser sends them to EmailJS directly; there is no server of our own.
 *
 * Fill in the three values below from the EmailJS dashboard. They are public by design: anyone can
 * read them in the page. What stops misuse is set up in the dashboard: the template's "To Email" is
 * your own fixed address (never a template variable), and EmailJS only accepts requests from
 * flowacord.com. Never put the EmailJS private key in this file.
 */
const FLOWACORD_EMAILJS = {
  /** Account page: Public Key */
  publicKey: "YgvZpA3_kklZ-Brs4",
  /** Email Services: the Service ID of the inbox that sends the email */
  serviceId: "service_jxydaec",
  /** Email Templates: the Template ID of the demo request template */
  templateId: "template_933o6kc",
};

// Environment variables override the values above, for testing without editing this file.
const EMAILJS = {
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || FLOWACORD_EMAILJS.publicKey,
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || FLOWACORD_EMAILJS.serviceId,
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || FLOWACORD_EMAILJS.templateId,
};

const EMAILJS_READY = Boolean(EMAILJS.publicKey && EMAILJS.serviceId && EMAILJS.templateId);

/** Shown wherever the form can't do its job, so a visitor always has a way to reach us. */
export const CONTACT_PHONE_DISPLAY = "+91 89088 88880";
export const CONTACT_PHONE_TEL = "tel:+918908888880";

/** What a visitor can ask about: a demo of either product, or software made for them. */
export const PRODUCT_OPTIONS = [
  { value: "flowbiz", label: "FlowBiz", hint: "Receivables, stock and reports, live from Tally" },
  { value: "flowhrms", label: "FlowHRMS", hint: "Attendance, leave and approvals on mobile" },
  { value: "custom", label: "Custom software", hint: "Web software or a mobile app made for you" },
] as const;

export type ProductValue = (typeof PRODUCT_OPTIONS)[number]["value"];

export type DemoRequest = {
  name: string;
  company: string;
  email: string;
  phone: string;
  /** Empty until the visitor picks one */
  product: ProductValue | "";
};

/** Sent to the form by links elsewhere on the page, so it opens with the right choice already made. */
const ASK_EVENT = "flowacord:ask";
export type Ask = Partial<Pick<DemoRequest, "product" | "company">>;

export function askAbout(ask: Ask): void {
  window.dispatchEvent(new CustomEvent<Ask>(ASK_EVENT, { detail: ask }));
}

/** Calls back for every askAbout; returns the function that stops it. */
export function onAsk(callback: (ask: Ask) => void): () => void {
  const listener = (e: Event) => callback((e as CustomEvent<Ask>).detail);
  window.addEventListener(ASK_EVENT, listener);
  return () => window.removeEventListener(ASK_EVENT, listener);
}

export type SendResult = { ok: true } | { ok: false; reason: "not_set_up" | "too_soon" | "failed" };

/** 10-digit Indian mobile numbers, or any number written with its + country code. */
export function phoneLooksValid(raw: string): boolean {
  const compact = raw.replace(/[\s().-]/g, "");
  return (
    /^\+\d{8,15}$/.test(compact) ||
    /^[6-9]\d{9}$/.test(compact) ||
    /^0[6-9]\d{9}$/.test(compact) ||
    /^91[6-9]\d{9}$/.test(compact)
  );
}

/** A plain check that catches typos like a missing @ or domain; the email itself proves the rest. */
export function emailLooksValid(raw: string): boolean {
  return raw.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw);
}

/**
 * The number in a form a phone can dial: Indian mobile numbers get +91, numbers already written
 * with + are kept. Used for the email's "Call now" button.
 */
export function phoneForDialling(raw: string): string {
  const compact = raw.replace(/[\s().-]/g, "");
  if (/^\+\d{8,15}$/.test(compact)) return compact;
  const indian = compact.match(/^(?:0|91)?([6-9]\d{9})$/);
  return indian ? `+91${indian[1]}` : compact;
}

/** Drops control characters and line breaks, and collapses runs of spaces. */
function oneLine(value: string): string {
  return value.replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, " ").replace(/\s+/g, " ").trim();
}

/** EmailJS has no time limit of its own; past this the visitor is told to try again. */
const SEND_TIMEOUT_MS = 20000;

/**
 * Emails the request. The names here (name, company, visitor_email, phone, phone_link, product)
 * are the {{variables}} the EmailJS template uses: see emailjs/demo-booking-template.html. The
 * visitor's address is "visitor_email", not "email", because EmailJS's starter templates put
 * {{email}} in the To field, and a booking must never be sent to the visitor's address.
 */
export async function sendDemoRequest(request: DemoRequest): Promise<SendResult> {
  if (!EMAILJS_READY) {
    console.error("Demo form: the EmailJS keys in src/lib/demoRequest.ts are not filled in.");
    return { ok: false, reason: "not_set_up" };
  }

  const product = PRODUCT_OPTIONS.find((o) => o.value === request.product)?.label ?? "Not given";
  const templateParams = {
    name: oneLine(request.name),
    company: oneLine(request.company) || "Not given",
    visitor_email: oneLine(request.email) || "Not given",
    phone: oneLine(request.phone),
    phone_link: phoneForDialling(request.phone),
    product,
  };

  // Loaded only when someone sends the form, so it adds nothing to the page itself
  const sendEmail = async () => {
    const { send } = await import("@emailjs/browser");
    return send(EMAILJS.serviceId, EMAILJS.templateId, templateParams, {
      publicKey: EMAILJS.publicKey,
      // Turns away automated browsers, and allows one send per 10 seconds from this browser
      blockHeadless: true,
      limitRate: { id: "flowacord-demo-request", throttle: 10000 },
    });
  };

  let timer: number | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = window.setTimeout(() => reject(new Error("timeout")), SEND_TIMEOUT_MS);
  });

  try {
    await Promise.race([sendEmail(), timeout]);
    return { ok: true };
  } catch (error) {
    const refusal = emailJsRefusal(error);
    if (refusal) {
      // EmailJS's reason, such as "The Public Key is invalid"; it never includes the visitor's details
      console.warn("Demo form: EmailJS did not send.", refusal.status, refusal.text);
      if (refusal.status === 429) return { ok: false, reason: "too_soon" };
    }
    return { ok: false, reason: "failed" };
  } finally {
    window.clearTimeout(timer);
  }
}

/** EmailJS rejects with { status, text }; anything else is a network error or our time limit. */
function emailJsRefusal(error: unknown): { status: number; text: string } | null {
  if (typeof error !== "object" || error === null) return null;
  const { status, text } = error as { status?: unknown; text?: unknown };
  return typeof status === "number" ? { status, text: String(text ?? "") } : null;
}
