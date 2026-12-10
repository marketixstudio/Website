/**
 * Server-side check for Cloudflare Turnstile tokens sent by the site forms.
 * Enforced only when TURNSTILE_SECRET_KEY is set, so the forms keep working until the
 * keys are added in Vercel. The browser side lives in components/forms/turnstile.tsx.
 */
const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export function turnstileEnabled() {
  return Boolean(process.env.TURNSTILE_SECRET_KEY);
}

export async function verifyTurnstile(token: unknown, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (typeof token !== "string" || !token || token.length > 2048) return false;

  const body = new URLSearchParams({ secret, response: token });
  if (ip && ip !== "unknown") body.set("remoteip", ip);

  try {
    const res = await fetch(VERIFY_URL, { method: "POST", body });
    const result = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    if (!result.success) console.warn("Turnstile rejected a submission", result["error-codes"]);
    return Boolean(result.success);
  } catch (error) {
    // If Cloudflare itself is unreachable, let the person through rather than lose a lead.
    console.error("Turnstile verification error", error);
    return true;
  }
}
