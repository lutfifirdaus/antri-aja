const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const TIMEOUT_MS = 5000;

type Options = { secret: string; remoteIp?: string | null; fetch?: typeof fetch };

/**
 * True when Cloudflare accepts the widget token. False for an empty or rejected token.
 * Throws when Cloudflare cannot be reached, so the caller can fail closed with a retry message.
 */
export async function verifyTurnstileToken(token: string, { secret, remoteIp, fetch: doFetch = fetch }: Options) {
  if (!token) return false;

  const body = new URLSearchParams({ secret, response: token });
  if (remoteIp) body.set("remoteip", remoteIp);

  const res = await doFetch(SITEVERIFY_URL, {
    method: "POST",
    body,
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Turnstile siteverify answered ${res.status}`);
  const data = (await res.json()) as { success?: boolean };
  return data.success === true;
}
