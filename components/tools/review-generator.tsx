"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Check, Copy, Loader2, RefreshCw } from "lucide-react";
import type { ReviewClient } from "@/lib/content-types";
import PeekRating from "@/components/ui/bits/PeekRating";
import { CarPicker, carLabel, type CarChoice } from "@/components/tools/car-picker";

type Status = "idle" | "loading" | "ready" | "error";

export function ReviewGenerator({ config }: { config: ReviewClient }) {
  const [rating, setRating] = useState(0);
  const [service, setService] = useState("");
  const [feedback, setFeedback] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [car, setCar] = useState<CarChoice>({ make: "", model: "" });
  const [carSkipped, setCarSkipped] = useState(false);
  const [details, setDetails] = useState<string[]>(() => (config.detailFields ?? []).map(() => ""));
  const [review, setReview] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const accentStyle = { backgroundColor: config.accent, color: config.accentInk };

  // One step at a time: stars, then the service, then the car (or skip), then the rest.
  const carDone = !config.carPicker || carSkipped || car.make === "Other" || Boolean(carLabel(car));
  const step = !rating ? 0 : !service ? 1 : !carDone ? 2 : 3;
  const lastStep = useRef(step);
  useEffect(() => {
    // Bring a newly opened step into view (phones); never scroll on going back.
    if (step > lastStep.current) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById(`review-step-${step}`)?.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
    }
    lastStep.current = step;
  }, [step]);

  async function generate() {
    if (!rating) {
      setError("Please choose a star rating.");
      setStatus("error");
      return;
    }
    if (feedback.trim().length < 3 && !details.some((d) => d.trim()) && !carLabel(car)) {
      setError(config.carPicker || config.detailFields?.length ? "Pick your car, or add a few words about the work." : "Tell us a little about your experience.");
      setStatus("error");
      return;
    }

    if (status === "loading") return;
    setStatus("loading");
    setError("");

    try {
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ client: config.slug, rating, service, feedback, highlights: picked, details, carMake: car.make, car: car.model }),
        // A bit longer than the server's own limit, so a slow draft still lands.
        signal: AbortSignal.timeout(65_000),
      });
      // A platform error page (timeout, crash) is HTML, not JSON: read it safely.
      const data = (await res.json().catch(() => ({}))) as { review?: string; error?: string };
      if (!res.ok || !data.review) {
        setError(
          data.error ||
            (res.status === 504 || res.status === 502 ? "That took too long. Please tap again." : "Something went wrong. Please try again."),
        );
        setStatus("error");
        return;
      }
      setReview(data.review);
      setStatus("ready");
    } catch (e) {
      const timedOut = e instanceof DOMException && (e.name === "TimeoutError" || e.name === "AbortError");
      setError(timedOut ? "That took too long. Please tap again." : "Couldn't reach us. Check your internet and tap again.");
      setStatus("error");
    }
  }

  /**
   * Copies synchronously first, inside the tap itself: "Post on Google" opens a new tab in the
   * same tap, and once that tab takes focus the async Clipboard API is refused. In-app browsers
   * (WhatsApp, Instagram, Google Lens) often lack the Clipboard API altogether. The async API
   * stays as the backup for browsers where the old command is gone.
   */
  function copyReview() {
    const done = () => {
      setCopied(true);
      setError("");
      setTimeout(() => setCopied(false), 2500);
    };
    if (copyNow(review)) return done();
    navigator.clipboard?.writeText(review).then(done, () =>
      setError("Couldn't copy automatically. Press and hold the review, then Select all and Copy."),
    );
  }

  const utm = `utm_source=review-page&utm_medium=referral&utm_campaign=${config.slug}`;

  return (
    <div className="min-h-screen bg-white px-5 py-12 text-[#0A0A0C] sm:py-16">
      <div className="mx-auto w-full max-w-xl">
        <header className="text-center">
          {config.logo && (
            <Image
              src={config.logo}
              alt={config.businessName}
              width={88}
              height={88}
              priority
              className="mx-auto h-[88px] w-[88px] rounded-full object-cover"
            />
          )}
          <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            {config.headline}{" "}
            <span style={{ color: config.accent }}>{config.highlight}</span>
          </h1>
          <p className="mt-3 text-base text-neutral-500">{config.subheadline}</p>
        </header>

        <div className="mt-10 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
            Your experience
          </p>
          <div className="mt-4 border-t border-neutral-100 pt-6">
            <fieldset>
              <legend className="text-sm font-semibold">How would you rate us?</legend>
              {/* React Bits PeekRating. Starts empty on purpose: a preset rating would nudge
                  customers, and the rating must be their own choice. */}
              {/* PeekRating keeps room above the stars for its label tip; pull it up so that room
                  overlaps the question instead of leaving an empty gap. */}
              <div className="-mt-5">
                <PeekRating
                  value={rating}
                  count={5}
                  shape="star"
                  labels={["Poor", "Fair", "Good", "Great", "Superb"]}
                  activeColor="#f5b400"
                  idleColor="#52525b"
                  tipColor="#27272a"
                  tipTextColor="#f5f5f5"
                  size={32}
                  lift={7}
                  magnify={1.15}
                  riseDuration={320}
                  popScale={1.3}
                  showTip
                  allowClear
                  onChange={setRating}
                  ariaLabel="How would you rate us?"
                />
              </div>
            </fieldset>

            {rating > 0 && (
              <>
            <fieldset id="review-step-1" className="mt-6 scroll-mb-6">
              <legend className="text-sm font-semibold">What did you get done?</legend>
              <div className={service ? "mt-3 flex flex-wrap items-center gap-2" : "mt-3 grid grid-cols-2 gap-2"}>
                {/* After a pick only that choice stays, so the page doesn't grow into a form. */}
                {(service ? [service] : config.services).map((item) => {
                  const on = service === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setService(on ? "" : item)}
                      className={`${service ? "rounded-full px-3.5 py-2" : "rounded-[12px] px-3 py-2.5 text-left leading-snug"} border text-[13px] transition-colors ${
                        on ? "border-transparent" : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400"
                      }`}
                      style={on ? accentStyle : undefined}
                    >
                      {item}
                    </button>
                  );
                })}
                {service && (
                  <button
                    type="button"
                    onClick={() => setService("")}
                    className="px-2 text-sm font-medium text-neutral-500 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-800"
                  >
                    Change
                  </button>
                )}
              </div>
            </fieldset>

            {service && config.carPicker && (
              <fieldset id="review-step-2" className="mt-6 scroll-mb-6">
                <legend className="flex w-full items-baseline justify-between text-sm font-semibold">
                  <span>
                    Your car <span className="font-normal text-neutral-400">(optional)</span>
                  </span>
                  {!carDone && (
                    <button
                      type="button"
                      onClick={() => setCarSkipped(true)}
                      className="text-sm font-medium text-neutral-500 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-800"
                    >
                      Skip
                    </button>
                  )}
                </legend>
                <CarPicker value={car} onChange={setCar} accentStyle={accentStyle} />
              </fieldset>
            )}

            {service && carDone && (
              <div id="review-step-3" className="scroll-mb-6">
            {config.detailFields && config.detailFields.length > 0 && (
              <div className="mt-6 grid gap-4">
                {config.detailFields.map((field, i) => (
                  <div key={field.label}>
                    <label htmlFor={`detail-${i}`} className="text-sm font-semibold">
                      {field.label}
                    </label>
                    <input
                      id={`detail-${i}`}
                      type="text"
                      maxLength={40}
                      value={details[i] ?? ""}
                      onChange={(event) => setDetails((d) => d.map((v, j) => (j === i ? event.target.value : v)))}
                      placeholder={field.placeholder}
                      className="mt-2 w-full rounded-xl border-0 bg-neutral-100 px-4 py-3.5 text-[15px] text-neutral-800 placeholder:text-neutral-400 focus:outline focus:outline-2 focus:outline-offset-2"
                    />
                  </div>
                ))}
              </div>
            )}

            {config.highlights && config.highlights.length > 0 && (
              <fieldset className="mt-6">
                <legend className="text-sm font-semibold">
                  What stood out? <span className="font-normal text-neutral-400">(optional, up to 3)</span>
                </legend>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {config.highlights.map((h) => {
                    const on = picked.includes(h);
                    return (
                      <button
                        key={h}
                        type="button"
                        aria-pressed={on}
                        disabled={!on && picked.length >= 3}
                        onClick={() => setPicked((p) => (on ? p.filter((x) => x !== h) : [...p, h]))}
                        className={`rounded-[12px] border px-3 py-2.5 text-left text-[13px] leading-snug transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                          on ? "border-transparent text-[#0A0A0C]" : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400"
                        }`}
                        style={on ? { background: config.accent, color: config.accentInk } : undefined}
                      >
                        {h}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}

            <div className="mt-6">
              <label htmlFor="feedback" className="text-sm font-semibold">
                {config.detailFields?.length ? (
                  <>
                    Anything to add? <span className="font-normal text-neutral-400">(optional)</span>
                  </>
                ) : (
                  "Tell us about your experience"
                )}
              </label>
              <textarea
                id="feedback"
                rows={3}
                maxLength={600}
                value={feedback}
                onChange={(event) => setFeedback(event.target.value)}
                placeholder={config.placeholder}
                className="mt-2 w-full resize-none rounded-xl border-0 bg-neutral-100 px-4 py-3.5 text-[15px] text-neutral-800 placeholder:text-neutral-400 focus:outline focus:outline-2 focus:outline-offset-2"
              />
              <p className="mt-1.5 flex justify-between gap-3 text-xs text-neutral-400">
                <span>Write in English, मराठी or हिंदी, whatever feels natural.</span>
                <span>{feedback.length}/600</span>
              </p>
            </div>

            {error && !review && (
              <p role="alert" className="mt-4 text-sm font-medium text-red-600">
                {error}
              </p>
            )}

            <button
              type="button"
              onClick={generate}
              disabled={status === "loading"}
              style={accentStyle}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-base font-bold transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-60"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" strokeWidth={2.5} />
                  Writing your review...
                </>
              ) : (
                <>
                  {review ? "Rewrite My Review" : "Write My Review"}
                  <ArrowRight className="h-5 w-5" strokeWidth={2.5} />
                </>
              )}
            </button>
              </div>
            )}
              </>
            )}
          </div>
        </div>

        {review && (
          <div className="mt-6 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
              Your review
            </p>
            <label htmlFor="review-text" className="sr-only">
              Your review - edit it however you like
            </label>
            <textarea
              id="review-text"
              rows={5}
              value={review}
              onChange={(event) => setReview(event.target.value)}
              className="mt-4 w-full resize-none rounded-xl bg-neutral-50 p-4 text-[15px] leading-relaxed text-neutral-800 focus:outline focus:outline-2 focus:outline-offset-2"
            />
            <p className="mt-2 text-xs text-neutral-500">
              Change anything that doesn&apos;t sound like you. It&apos;s your review.
            </p>

            <ol className="mt-5 space-y-1.5 text-sm text-neutral-600">
              <li>
                <span className="font-semibold text-[#0A0A0C]">1.</span> Read it and make it yours: add or fix any detail.
              </li>
              <li>
                <span className="font-semibold text-[#0A0A0C]">2.</span> On Google, paste it and add a photo of your car or the work.
              </li>
              <li>
                <span className="font-semibold text-[#0A0A0C]">3.</span> Post it from your own phone and Google account.
              </li>
            </ol>

            {/* Primary action first. The light sweep (globals.css .review-cta-shine) plays 3 times
                when the draft appears, then stops; none under reduced motion. */}
            <a
              href={config.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                copyReview();
                try {
                  navigator.sendBeacon("/api/review/track", new Blob([JSON.stringify({ client: config.slug })], { type: "application/json" }));
                } catch {}
              }}
              style={accentStyle}
              className="review-cta-shine mt-6 flex w-full items-center gap-3 rounded-full py-2.5 pl-2.5 pr-6 text-base font-bold transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white">
                <GoogleG />
              </span>
              <span className="flex-1 text-center">Post on Google</span>
              <ArrowRight className="h-5 w-5" strokeWidth={2.5} />
            </a>
            <p className="mt-2.5 text-center text-xs text-neutral-500">
              {copied ? (
                <span className="font-medium text-neutral-700">Review copied. Paste it on Google and tap Post.</span>
              ) : (
                <>Opens {config.businessName}&apos;s official Google page. Your review is copied for you.</>
              )}
            </p>

            <button
              type="button"
              onClick={copyReview}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-neutral-200 px-5 py-3 text-sm font-semibold transition-colors hover:bg-neutral-50"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" strokeWidth={2.5} /> Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" strokeWidth={2} /> Copy only
                </>
              )}
            </button>

            {error && (
              <p role="alert" className="mt-4 text-center text-sm font-medium text-red-600">
                {error}
              </p>
            )}
            <button
              type="button"
              onClick={generate}
              disabled={status === "loading"}
              className="mt-4 inline-flex w-full items-center justify-center gap-1.5 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-800 disabled:opacity-60"
            >
              {status === "loading" ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={2} />
              ) : (
                <RefreshCw className="h-3.5 w-3.5" strokeWidth={2} />
              )}
              {status === "loading" ? "Writing a new version..." : "Try a different wording"}
            </button>
          </div>
        )}

        <p className="mt-8 text-center text-xs leading-relaxed text-neutral-400">
          This tool helps you put your own experience into words. You review and edit
          everything before posting, and your review is submitted by you on Google.
        </p>

        {/* Marketix branding for business owners who see this page. Links open in a new tab so
            a customer never loses a half-written review, and carry UTM tags for Analytics. */}
        {config.slug !== "marketix" && (
        <aside aria-label="About this review page" className="mt-12 border-t border-neutral-200 pt-8 text-center">
          <a
            href={`https://www.marketixstudio.com/?${utm}`}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 text-xs font-medium text-neutral-400 transition-colors hover:text-neutral-700"
          >
            Powered by
            <Image src="/brand/marketix-logo-light.png" alt="Marketix Studio" width={98} height={21} className="h-[21px] w-auto" />
          </a>
          <div className="mt-6 rounded-2xl bg-neutral-50 p-6">
            <p className="text-base font-bold text-[#0A0A0C]">Want more Google reviews for your business?</p>
            <p className="mx-auto mt-2 max-w-[42ch] text-sm leading-relaxed text-neutral-500">
              Marketix Studio built this review page for {config.businessName}. We set up review pages, Google
              Maps profiles and ads for local businesses in Pune.
            </p>
            <div className="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <a
                href={`https://www.marketixstudio.com/growth-audit?${utm}`}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#C82AEF] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Get a free growth audit
                <ArrowRight className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />
              </a>
              <a
                href={`https://www.marketixstudio.com/work/jayganesh-review-system?${utm}`}
                target="_blank"
                rel="noopener"
                className="text-sm font-semibold text-neutral-600 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-[#0A0A0C]"
              >
                See how this page works
              </a>
            </div>
          </div>
        </aside>
        )}
      </div>
    </div>
  );
}

/** Google's "G" mark, so customers see where the button takes them. */
function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" width="22" height="22" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

/** Copy with a hidden textarea and execCommand: synchronous, so it works within a tap that also opens a tab. */
function copyNow(text: string) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  // Off-screen but selectable; 16px stops iOS from zooming in.
  ta.style.cssText = "position:fixed;top:0;left:-9999px;opacity:0;font-size:16px";
  document.body.appendChild(ta);
  const active = document.activeElement as HTMLElement | null;
  ta.select();
  ta.setSelectionRange(0, text.length); // iOS ignores select() alone
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  ta.remove();
  active?.focus?.({ preventScroll: true });
  return ok;
}
