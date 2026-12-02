import type { PrismaClient } from "@/generated/prisma/client";
import { generateToken } from "@/lib/token";

export const MAX_NAME_LENGTH = 120;
const MAX_PHONE_LENGTH = 32;
const MAX_TOKEN_RETRIES = 3;

export type RegisterInput = { slug: string; name: string; phone?: string | null };

export type RegisterResult =
  | { ok: true; token: string; duplicatePhone: boolean }
  | { ok: false; reason: "not_found" | "closed" | "full" | "invalid_name" | "invalid_phone" };

type LockedEvent = { id: string; registrationOpen: boolean; maxParticipants: number | null };

// Postgres cannot store NUL, so reaching the database with one is a 500.
const hasNul = (text: string) => text.includes("\u0000");

function isUniqueViolation(e: unknown): boolean {
  return typeof e === "object" && e !== null && (e as { code?: unknown }).code === "P2002";
}

/**
 * The registration rules. The event row lock queues registrations for one event, so the cap is exact,
 * and also queues them against admin edits, so a close or a new cap is never read stale.
 * NO KEY UPDATE leaves foreign-key inserts that point at the event unblocked.
 */
export async function registerParticipant(db: PrismaClient, input: RegisterInput): Promise<RegisterResult> {
  const name = input.name.trim();
  if (!name || name.length > MAX_NAME_LENGTH || hasNul(name)) return { ok: false, reason: "invalid_name" };

  const phone = input.phone?.trim() || null;
  if (phone && (phone.length > MAX_PHONE_LENGTH || hasNul(phone))) return { ok: false, reason: "invalid_phone" };

  if (hasNul(input.slug)) return { ok: false, reason: "not_found" };

  for (let attempt = 0; ; attempt++) {
    try {
      return await db.$transaction(async (tx) => {
        const [event] = await tx.$queryRaw<LockedEvent[]>`
          SELECT id, registration_open AS "registrationOpen", max_participants AS "maxParticipants"
          FROM events
          WHERE slug = ${input.slug}
          FOR NO KEY UPDATE`;
        if (!event) return { ok: false, reason: "not_found" } as const;

        if (!event.registrationOpen) return { ok: false, reason: "closed" } as const;
        if (event.maxParticipants !== null) {
          const count = await tx.participant.count({ where: { eventId: event.id } });
          if (count >= event.maxParticipants) return { ok: false, reason: "full" } as const;
        }

        let duplicatePhone = false;
        const digits = phone?.replace(/\D/g, "");
        if (digits) {
          const rows = await tx.$queryRaw<{ one: number }[]>`
            SELECT 1 AS one FROM participants
            WHERE event_id = ${event.id}::uuid
              AND phone IS NOT NULL
              AND regexp_replace(phone, '\\D', '', 'g') = ${digits}
            LIMIT 1`;
          duplicatePhone = rows.length > 0;
        }

        const token = generateToken();
        await tx.participant.create({ data: { eventId: event.id, name, phone, token, source: "self" } });
        return { ok: true, token, duplicatePhone } as const;
      });
    } catch (e) {
      // A token collision is practically impossible; the unique constraint is the backstop.
      if (isUniqueViolation(e) && attempt < MAX_TOKEN_RETRIES) continue;
      throw e;
    }
  }
}
