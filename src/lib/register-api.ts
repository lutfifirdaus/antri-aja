import type { PrismaClient } from "@/generated/prisma/client";
import { registerParticipant } from "@/lib/register";

export type RegisterDeps = {
  prisma: PrismaClient;
  /** True when the Turnstile token is valid. Throws when Cloudflare cannot be reached. */
  verifyTurnstile: (token: string, ip: string | null) => Promise<boolean>;
};

// Room for the longest name, phone and Turnstile token (2048 characters), with slack.
const MAX_BODY_BYTES = 8 * 1024;

/** The body as text, or null once it passes the limit. Stops reading there instead of buffering the rest. */
async function readLimitedText(request: Request, limit: number): Promise<string | null> {
  const chunks: Uint8Array[] = [];
  let size = 0;
  const reader = request.body?.getReader();
  while (reader) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks).toString("utf8");
}

const noStore = { "Cache-Control": "no-store" };

function json(body: unknown, status: number) {
  return Response.json(body, { status, headers: noStore });
}

export function createRegisterHandler({ prisma, verifyTurnstile }: RegisterDeps) {
  return async function register(request: Request, slug: string): Promise<Response> {
    let body: unknown;
    try {
      const text = await readLimitedText(request, MAX_BODY_BYTES);
      if (text === null) return json({ error: "invalid_body" }, 413);
      body = JSON.parse(text);
    } catch {
      return json({ error: "invalid_body" }, 400);
    }
    if (typeof body !== "object" || body === null || Array.isArray(body)) return json({ error: "invalid_body" }, 400);

    const { name, phone, turnstileToken } = body as Record<string, unknown>;
    if (typeof name !== "string" || (phone != null && typeof phone !== "string")) {
      return json({ error: "invalid_body" }, 400);
    }
    if (!name.trim()) return json({ error: "invalid_name" }, 400);

    let human: boolean;
    try {
      human = typeof turnstileToken === "string" && (await verifyTurnstile(turnstileToken, request.headers.get("cf-connecting-ip")));
    } catch {
      return json({ error: "captcha_unavailable" }, 503);
    }
    if (!human) return json({ error: "captcha_failed" }, 403);

    const result = await registerParticipant(prisma, { slug, name, phone });
    if (result.ok) return json({ token: result.token, duplicatePhone: result.duplicatePhone }, 201);
    switch (result.reason) {
      case "not_found":
        return json({ error: "not_found" }, 404);
      case "closed":
      case "full":
        return json({ error: result.reason }, 409);
      default:
        return json({ error: result.reason }, 400);
    }
  };
}
