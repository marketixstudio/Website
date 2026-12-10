"use client";

import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, Loader2, Search, MessageCircle, Compass, Send } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Field, Input, Select, Textarea } from "@/components/forms/fields";
import { trackLead } from "@/lib/analytics";
import { SuccessCelebration } from "@/components/forms/success-celebration";
import { Turnstile, TURNSTILE_SITE_KEY, type TurnstileHandle } from "@/components/forms/turnstile";

type Errors = Partial<Record<"name" | "email" | "phone" | "message" | "consent", string>>;
type Status = "idle" | "submitting" | "success" | "error";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** 8 to 15 digits once spaces, dashes, brackets and a leading + are ignored. */
const isPhone = (value: string) => /^\d{8,15}$/.test(value.replace(/[\s()+.-]/g, ""));

const services = [
  "Google Ads / PPC",
  "Meta Ads / paid social",
  "SEO & content",
  "Local SEO & Google Business",
  "Website or landing pages",
  "Branding & creative",
  "Email / WhatsApp marketing",
  "Full-funnel performance marketing",
  "Partnership",
  "Something else",
];

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [botToken, setBotToken] = useState("");
  const turnstile = useRef<TurnstileHandle>(null);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const next: Errors = {};
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const message = String(data.get("message") || "").trim();
    const consent = data.get("consent") === "on";

    if (!name) next.name = "Please enter your name.";
    if (!email) next.email = "Please enter your work email.";
    else if (!emailRe.test(email)) next.email = "Please enter a valid email address.";
    if (!phone) next.phone = "Please enter your phone or WhatsApp number.";
    else if (!isPhone(phone)) next.phone = "Please enter a valid phone number.";
    if (message.length < 10) next.message = "Please tell us a little more about what you need.";
    if (!consent) next.consent = "Please agree to be contacted.";

    setErrors(next);
    setServerError("");
    if (Object.keys(next).length > 0) return;
    if (TURNSTILE_SITE_KEY && !botToken) {
      setServerError("Just a second, we're checking you're not a bot. Please press send again in a moment.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          name,
          email,
          company: String(data.get("company") || ""),
          phone,
          service: String(data.get("service") || ""),
          budget: String(data.get("budget") || ""),
          message,
          preferredContact: String(data.get("preferredContact") || ""),
          consent,
          _gotcha: String(data.get("_gotcha") || ""),
          turnstileToken: botToken,
        }),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) throw new Error(result.error || "Message delivery failed.");
      trackLead("contact_form");
      form.reset();
      setStatus("success");
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : "We couldn't send your message. Please email contact@marketixstudio.com.",
      );
      setStatus("error");
    } finally {
      turnstile.current?.reset();
    }
  };

  if (status === "success") {
    return <ContactSuccess onReset={() => setStatus("idle")} />;
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Contact form">

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" htmlFor="name" required error={errors.name}>
          <Input id="name" name="name" autoComplete="name" placeholder="Your name" />
        </Field>
        <Field label="Work email" htmlFor="email" required error={errors.email}>
          <Input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" />
        </Field>
        <Field label="Company" htmlFor="company">
          <Input id="company" name="company" autoComplete="organization" placeholder="Company name" />
        </Field>
        <Field label="Phone / WhatsApp" htmlFor="phone" required error={errors.phone}>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+91 98765 43210" />
        </Field>
        <Field label="What can we help with?" htmlFor="service" className="sm:col-span-2">
          <Select id="service" name="service" defaultValue="">
            <option value="">Select an area</option>
            {services.map((service) => (
              <option key={service}>{service}</option>
            ))}
          </Select>
        </Field>
        <Field label="Approximate monthly budget" htmlFor="budget">
          <Select id="budget" name="budget" defaultValue="">
            <option value="">Prefer not to say</option>
            <option>Under ₹50,000</option>
            <option>₹50,000 to ₹1 lakh</option>
            <option>₹1 to ₹3 lakh</option>
            <option>₹3 to ₹10 lakh</option>
            <option>₹10 lakh+</option>
            <option>Project-based enquiry</option>
          </Select>
        </Field>
        <Field label="Preferred reply" htmlFor="preferredContact">
          <Select id="preferredContact" name="preferredContact" defaultValue="Email">
            <option>Email</option>
            <option>Phone</option>
            <option>WhatsApp</option>
          </Select>
        </Field>
        <Field label="How can we help?" htmlFor="message" required error={errors.message} className="sm:col-span-2">
          <Textarea
            id="message"
            name="message"
            placeholder="What are you trying to achieve, and where is the current process getting stuck?"
            className="min-h-[150px]"
          />
        </Field>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="_gotcha">Leave this field empty</label>
          <input id="_gotcha" name="_gotcha" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              name="consent"
              className="mt-1 h-4 w-4 rounded border-line text-accent focus:ring-accent/40"
            />
            <span className="font-sans text-sm leading-relaxed text-ink-2">
              I agree to be contacted about this enquiry and accept the{" "}
              <a href="/privacy-policy" className="text-accent underline-offset-2 hover:underline">
                Privacy Policy
              </a>
              .
            </span>
          </label>
          {errors.consent && <p className="mt-1.5 font-sans text-[13px] text-error" role="alert">{errors.consent}</p>}
        </div>
      </div>

      <Turnstile ref={turnstile} onToken={setBotToken} className="mt-5" />

      {status === "error" && (
        <div className="mt-5 flex items-start gap-3 rounded-lg border border-error/30 bg-error/5 p-4" role="alert">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-error" />
          <p className="font-sans text-sm text-ink-2">
            {serverError} You can also email{" "}
            <a href="mailto:contact@marketixstudio.com" className="font-semibold text-accent hover:underline">
              contact@marketixstudio.com
            </a>
            .
          </p>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="mx-cta disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Sending" : "Send message"}
          <span className="mx-cta__arrow">
            {status === "submitting" ? (
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Send className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            )}
          </span>
        </button>
        <p className="text-[13px] text-muted">
          Prefer to talk? Call{" "}
          <a href="tel:+919021753876" className="font-semibold text-ink hover:text-accent">
            +91 90217 53876
          </a>
        </p>
      </div>
    </form>
  );
}

const nextSteps = [
  {
    icon: Search,
    title: "We review the context",
    body: "Your enquiry is routed to the person closest to the problem you described.",
  },
  {
    icon: MessageCircle,
    title: "You'll hear from us",
    body: "A reply by email or your preferred channel.",
  },
  {
    icon: Compass,
    title: "We shape a plan",
    body: "Practical next steps for your specific goal, not a generic pitch.",
  },
];

function ContactSuccess({ onReset }: { onReset: () => void }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? undefined : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="p-4 text-center sm:p-8"
      role="status"
    >
      <SuccessCelebration />
      <h3 className="mt-6 font-display text-h3 text-ink">Your message is on its way</h3>
      <p className="mx-auto mt-3 max-w-md font-sans leading-relaxed text-muted">
        Thanks for the context. We&apos;ll review it and reply with the most useful next step.
      </p>

      <div className="mx-auto mt-8 grid max-w-2xl gap-3 text-left sm:grid-cols-3">
        {nextSteps.map((step, index) => (
          <motion.div
            key={step.title}
            initial={reduce ? undefined : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-lg border border-line bg-card/60 p-4"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-accent/50">
              <step.icon className="h-4 w-4 text-accent" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <p className="mt-3 font-sans text-sm font-bold text-ink">{step.title}</p>
            <p className="mt-1 font-sans text-[13px] leading-relaxed text-muted">{step.body}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <button type="button" onClick={onReset} className="mx-cta">
          Send another message
        </button>
        <a href="/services" className="mx-link">
          Explore what we do
        </a>
      </div>
    </motion.div>
  );
}
