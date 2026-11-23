import { describe, expect, it } from "vitest";
import { verifyTurnstileToken } from "@/lib/turnstile";

function fakeFetch(respond: (url: string, init: RequestInit) => Response | Promise<Response>) {
  const calls: { url: string; body: URLSearchParams }[] = [];
  const fn = (async (url: string | URL | Request, init?: RequestInit) => {
    calls.push({ url: String(url), body: new URLSearchParams(String(init?.body)) });
    return respond(String(url), init ?? {});
  }) as typeof fetch;
  return { fn, calls };
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

describe("verifyTurnstileToken", () => {
  it("posts the secret, token and caller IP to Cloudflare siteverify and accepts success", async () => {
    const { fn, calls } = fakeFetch(() => json({ success: true }));
    const ok = await verifyTurnstileToken("tok", { secret: "sec", remoteIp: "1.2.3.4", fetch: fn });
    expect(ok).toBe(true);
    expect(calls).toHaveLength(1);
    expect(calls[0].url).toBe("https://challenges.cloudflare.com/turnstile/v0/siteverify");
    expect(Object.fromEntries(calls[0].body)).toEqual({ secret: "sec", response: "tok", remoteip: "1.2.3.4" });
  });

  it("returns false when Cloudflare rejects the token", async () => {
    const { fn } = fakeFetch(() => json({ success: false, "error-codes": ["invalid-input-response"] }));
    expect(await verifyTurnstileToken("bad", { secret: "sec", fetch: fn })).toBe(false);
  });

  it("returns false without calling Cloudflare when the token is empty", async () => {
    const { fn, calls } = fakeFetch(() => json({ success: true }));
    expect(await verifyTurnstileToken("", { secret: "sec", fetch: fn })).toBe(false);
    expect(calls).toHaveLength(0);
  });

  it("throws when Cloudflare cannot be reached or answers with an error status", async () => {
    const down = fakeFetch(() => {
      throw new TypeError("network down");
    });
    await expect(verifyTurnstileToken("t", { secret: "s", fetch: down.fn })).rejects.toThrow();
    const broken = fakeFetch(() => json({}, 500));
    await expect(verifyTurnstileToken("t", { secret: "s", fetch: broken.fn })).rejects.toThrow();
  });
});
