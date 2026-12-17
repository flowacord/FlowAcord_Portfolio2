"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import ThemedSelect from "./ThemedSelect";
import Toast from "./Toast";
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  PRODUCT_OPTIONS,
  emailLooksValid,
  onAsk,
  phoneLooksValid,
  sendDemoRequest,
  type DemoRequest,
  type SendResult,
  type ProductValue,
} from "@/lib/demoRequest";

type CheckedField = "name" | "email" | "phone" | "product";

const FIELD_MESSAGES: Record<CheckedField, string> = {
  name: "Enter your name.",
  email: "Enter an email address like name@company.com, or leave this empty.",
  product: "Choose what you’d like to talk about.",
  phone: "Enter a 10-digit mobile number, or include the country code, like +91 98765 43210.",
};

const PROBLEM_MESSAGES: Record<Exclude<SendResult, { ok: true }>["reason"], string> = {
  not_set_up: "Booking a demo here isn’t available right now.",
  too_soon: "Please wait a few seconds and try again.",
  failed: "Your request didn’t go through. Please try again.",
};

type Status = "idle" | "sending";

const EMPTY_FORM: DemoRequest = {
  name: "",
  company: "",
  email: "",
  phone: "",
  product: "",
};

export default function WormholeCta() {
  const uid = useId();
  const [formData, setFormData] = useState<DemoRequest>(EMPTY_FORM);
  const [status, setStatus] = useState<Status>("idle");
  const [problem, setProblem] = useState<string | null>(null);
  const [fieldError, setFieldError] = useState<CheckedField | null>(null);
  // The confirmation, with the number we'll call; null while the toast is closed
  const [toast, setToast] = useState<string | null>(null);
  const closeToast = useCallback(() => setToast(null), []);

  const honeypotRef = useRef<HTMLInputElement>(null);

  // "Tell us what you need" further up brings its choice along, and the company name if one was typed
  useEffect(
    () =>
      onAsk(({ product, company }) => {
        setFormData((current) => ({
          ...current,
          product: product || current.product,
          company: current.company.trim() ? current.company : (company ?? ""),
        }));
        setFieldError((current) => (current === "product" ? null : current));
      }),
    [],
  );

  // Clears the form, so it can't be sent twice by accident, and confirms with a toast
  const confirmSent = ({ phone, product }: DemoRequest) => {
    setFormData(EMPTY_FORM);
    setStatus("idle");
    setToast(
      product === "custom"
        ? `We’ll call you on ${phone} soon to talk about your software.`
        : `We’ll call you on ${phone} soon to set up your demo.`,
    );
  };

  const updateField = (field: keyof DemoRequest, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }));
    if (fieldError === field) setFieldError(null);
  };

  // Says what to fix under the field, and puts the cursor there
  const refuse = (field: CheckedField) => {
    setFieldError(field);
    document.getElementById(`${uid}-${field}`)?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const request: DemoRequest = {
      ...formData,
      name: formData.name.trim(),
      company: formData.company.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
    };
    setProblem(null);
    if (request.name.length < 2) {
      refuse("name");
      return;
    }
    if (request.email && !emailLooksValid(request.email)) {
      refuse("email");
      return;
    }
    if (!phoneLooksValid(request.phone)) {
      refuse("phone");
      return;
    }
    if (!request.product) {
      refuse("product");
      return;
    }
    setFieldError(null);

    // Only bots fill in the hidden field: show them the thank-you and send nothing
    if (honeypotRef.current?.value) {
      confirmSent(request);
      return;
    }

    setToast(null);
    setStatus("sending");
    const result = await sendDemoRequest(request);
    if (result.ok) {
      confirmSent(request);
      return;
    }
    setStatus("idle");
    setProblem(PROBLEM_MESSAGES[result.reason]);
  };

  const busy = status === "sending";
  const describedBy = (field: CheckedField) =>
    fieldError === field ? `${uid}-${field}-error` : undefined;
  const fieldErrorText = (field: CheckedField) =>
    fieldError === field ? (
      <p id={`${uid}-${field}-error`} className="contact-error">
        {FIELD_MESSAGES[field]}
      </p>
    ) : null;

  return (
    <section id="contact" className="section contact">
      <div className="site-wrapper">
        <div className="stage contact-stage">
          {/* A still from the hero's film */}
          <img className="stage-film" src="/hero-bg-image.jpg" alt="" loading="lazy" />
          <div className="contact-copy">
            <h2 className="section-title section-title--half">Align your business. Accelerate your execution.</h2>
            <p className="section-subtitle">
              Leave your details and we’ll call you, for a demo of FlowBiz or FlowHRMS or to talk about software made for
              you.
            </p>
            <p className="contact-call">
              Rather talk now?{" "}
              <a href={CONTACT_PHONE_TEL} className="text-link">
                {CONTACT_PHONE_DISPLAY}
              </a>
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            // Our own checks show every error inline, in the same style
            noValidate
            aria-busy={busy}
            className="contact-form panel"
          >
            <div className="form-row-2col">
              <div>
                <label htmlFor={`${uid}-name`}>
                  Your name *
                </label>
                <input
                  id={`${uid}-name`}
                  type="text"
                  required
                  maxLength={80}
                  autoComplete="name"
                  value={formData.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  aria-invalid={fieldError === "name"}
                  aria-describedby={describedBy("name")}
                  placeholder="e.g. Rajesh Sharma"
                  className="demo-field"
                />
                {fieldErrorText("name")}
              </div>

              <div>
                <label htmlFor={`${uid}-company`}>
                  Company name
                </label>
                <input
                  id={`${uid}-company`}
                  type="text"
                  maxLength={120}
                  autoComplete="organization"
                  value={formData.company}
                  onChange={(e) => updateField("company", e.target.value)}
                  placeholder="e.g. Apex Industries"
                  className="demo-field"
                />
              </div>
            </div>

            <div className="form-row-2col">
              <div>
                <label htmlFor={`${uid}-email`}>
                  Email
                </label>
                <input
                  id={`${uid}-email`}
                  type="email"
                  maxLength={254}
                  autoComplete="email"
                  inputMode="email"
                  spellCheck={false}
                  value={formData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  aria-invalid={fieldError === "email"}
                  aria-describedby={describedBy("email")}
                  placeholder="name@company.com"
                  className="demo-field"
                />
                {fieldErrorText("email")}
              </div>

              <div>
                <label htmlFor={`${uid}-phone`}>
                  Phone or WhatsApp *
                </label>
                <input
                  id={`${uid}-phone`}
                  type="tel"
                  required
                  maxLength={24}
                  autoComplete="tel"
                  inputMode="tel"
                  value={formData.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  aria-invalid={fieldError === "phone"}
                  aria-describedby={describedBy("phone")}
                  placeholder="+91 98765 43210"
                  className="demo-field"
                />
                {fieldErrorText("phone")}
              </div>
            </div>

            <div>
              <div>
                <label htmlFor={`${uid}-product`}>
                  What would you like to talk about? *
                </label>
                <ThemedSelect<ProductValue>
                  id={`${uid}-product`}
                  options={PRODUCT_OPTIONS}
                  value={formData.product}
                  placeholder="Choose one"
                  onChange={(product) => updateField("product", product)}
                  invalid={fieldError === "product"}
                  describedBy={describedBy("product")}
                />
                {fieldErrorText("product")}
              </div>
            </div>

            {/* Hidden from people and screen readers; bots fill it in and are quietly ignored */}
            <div aria-hidden="true" className="sr-only">
              <label htmlFor={`${uid}-ref`}>Leave this field empty</label>
              <input ref={honeypotRef} id={`${uid}-ref`} name="contact_ref" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
            </div>

            <button type="submit" className="btn-primary" disabled={busy}>
              {busy ? "Sending…" : formData.product === "custom" ? "Ask for a call" : "Book a demo"}
            </button>

            {problem && (
              <div role="alert" className="contact-problem">
                <p>{problem}</p>
                <p>
                  You can also call{" "}
                  <a href={CONTACT_PHONE_TEL} className="text-link">
                    {CONTACT_PHONE_DISPLAY}
                  </a>
                  .
                </p>
              </div>
            )}

            <p className="contact-privacy">We use these details only to contact you about your request.</p>
          </form>

          <Toast
            open={toast !== null}
            title="Thanks, we’ve got your request"
            message={toast ?? ""}
            onClose={closeToast}
          />
        </div>
      </div>
    </section>
  );
}
