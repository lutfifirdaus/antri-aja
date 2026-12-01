import { afterEach, describe, expect, it } from "vitest";
import { getPrisma } from "@/lib/db";
import { createRegisterHandler } from "@/lib/register-api";

const prisma = getPrisma();

function handler(verify: (token: string, ip: string | null) => Promise<boolean> = async () => true) {
  return createRegisterHandler({ prisma, verifyTurnstile: verify });
}

function post(body: unknown, headers: Record<string, string> = {}) {
  return new Request("http://test.local/api/events/x/register", {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

async function makeEvent(data: { registrationOpen?: boolean; maxParticipants?: number | null } = {}) {
  return prisma.event.create({
    data: {
      slug: `t-${crypto.randomUUID()}`,
      name: "Qurban",
      registrationOpen: data.registrationOpen ?? true,
      maxParticipants: data.maxParticipants ?? null,
    },
  });
}

afterEach(async () => {
  await prisma.event.deleteMany({ where: { slug: { startsWith: "t-" } } });
});

describe("POST register", () => {
  it("refuses an oversized body with 413 before checking the captcha", async () => {
    const event = await makeEvent();
    let verified = false;
    const verify = async () => (verified = true);
    const res = await handler(verify)(post({ name: "A", turnstileToken: "ok", pad: "a".repeat(20_000) }), event.slug);
    expect(res.status).toBe(413);
    expect(await res.json()).toEqual({ error: "invalid_body" });
    expect(verified).toBe(false);
    expect(await prisma.participant.count({ where: { eventId: event.id } })).toBe(0);
  });

  it("registers and returns 201 with the token, never the phone number", async () => {
    const event = await makeEvent();
    const res = await handler()(post({ name: "Siti", phone: "08123", turnstileToken: "ok" }), event.slug);
    expect(res.status).toBe(201);
    const text = await res.text();
    const body = JSON.parse(text);
    expect(body.token).toMatch(/^[A-Za-z0-9_-]{22,}$/);
    expect(body.duplicatePhone).toBe(false);
    expect(text).not.toContain("08123");
    expect(res.headers.get("cache-control")).toBe("no-store");
  });

  it("flags a duplicate phone in the response but still returns 201", async () => {
    const event = await makeEvent();
    await handler()(post({ name: "A", phone: "08123", turnstileToken: "ok" }), event.slug);
    const res = await handler()(post({ name: "B", phone: "08123", turnstileToken: "ok" }), event.slug);
    expect(res.status).toBe(201);
    expect((await res.json()).duplicatePhone).toBe(true);
  });

  it("answers 409 closed and 409 full with different codes", async () => {
    const closed = await makeEvent({ registrationOpen: false });
    const r1 = await handler()(post({ name: "A", turnstileToken: "ok" }), closed.slug);
    expect(r1.status).toBe(409);
    expect(await r1.json()).toEqual({ error: "closed" });

    const full = await makeEvent({ maxParticipants: 1 });
    await handler()(post({ name: "A", turnstileToken: "ok" }), full.slug);
    const r2 = await handler()(post({ name: "B", turnstileToken: "ok" }), full.slug);
    expect(r2.status).toBe(409);
    expect(await r2.json()).toEqual({ error: "full" });
  });

  it("answers 404 for an unknown event", async () => {
    const res = await handler()(post({ name: "A", turnstileToken: "ok" }), "t-nope");
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: "not_found" });
  });

  it("answers 400 for a bad body, empty name or bad types", async () => {
    const event = await makeEvent();
    for (const body of ["not json", "[]", { name: "", turnstileToken: "ok" }, { name: 5, turnstileToken: "ok" }, { name: "A", phone: 5, turnstileToken: "ok" }]) {
      const res = await handler()(post(body), event.slug);
      expect(res.status).toBe(400);
    }
    expect(await prisma.participant.count({ where: { eventId: event.id } })).toBe(0);
  });

  it("refuses with 403 and registers nobody when the Turnstile token is missing or fails", async () => {
    const event = await makeEvent();
    const missing = await handler()(post({ name: "A" }), event.slug);
    expect(missing.status).toBe(403);
    expect(await missing.json()).toEqual({ error: "captcha_failed" });

    const failing = await handler(async () => false)(post({ name: "A", turnstileToken: "bad" }), event.slug);
    expect(failing.status).toBe(403);
    expect(await prisma.participant.count({ where: { eventId: event.id } })).toBe(0);
  });

  it("fails closed with 503 when Turnstile cannot be verified", async () => {
    const event = await makeEvent();
    const res = await handler(async () => {
      throw new Error("cloudflare down");
    })(post({ name: "A", turnstileToken: "ok" }), event.slug);
    expect(res.status).toBe(503);
    expect(await res.json()).toEqual({ error: "captcha_unavailable" });
    expect(await prisma.participant.count({ where: { eventId: event.id } })).toBe(0);
  });

  it("passes the Cloudflare client IP to the verifier", async () => {
    const event = await makeEvent();
    let seen: string | null | undefined;
    await handler(async (_t, ip) => {
      seen = ip;
      return true;
    })(post({ name: "A", turnstileToken: "ok" }, { "cf-connecting-ip": "203.0.113.9" }), event.slug);
    expect(seen).toBe("203.0.113.9");
  });
});
