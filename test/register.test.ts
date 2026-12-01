import { afterEach, describe, expect, it } from "vitest";
import { getPrisma } from "@/lib/db";
import { getParticipantView } from "@/lib/participant-view";
import { registerParticipant } from "@/lib/register";

const db = getPrisma();

async function makeEvent(data: { registrationOpen?: boolean; maxParticipants?: number | null } = {}) {
  return db.event.create({
    data: {
      slug: `t-${crypto.randomUUID()}`,
      name: "Distribusi Qurban",
      registrationOpen: data.registrationOpen ?? true,
      maxParticipants: data.maxParticipants ?? null,
    },
  });
}

afterEach(async () => {
  await db.event.deleteMany({ where: { slug: { startsWith: "t-" } } });
});

describe("registerParticipant", () => {
  it("registers on an open event and the token opens that person's ticket page", async () => {
    const event = await makeEvent();
    const result = await registerParticipant(db, { slug: event.slug, name: "  Siti  ", phone: "0812 3456" });
    expect(result).toMatchObject({ ok: true, duplicatePhone: false });
    if (!result.ok) throw new Error("unreachable");

    const view = await getParticipantView(db, result.token);
    expect(view).toMatchObject({ eventName: "Distribusi Qurban", participantName: "Siti", ticket: null });
    const row = await db.participant.findUniqueOrThrow({ where: { token: result.token } });
    expect(row).toMatchObject({ name: "Siti", phone: "0812 3456", source: "self" });
  });

  it("stores no phone when none or only blanks are given", async () => {
    const event = await makeEvent();
    const a = await registerParticipant(db, { slug: event.slug, name: "A" });
    const b = await registerParticipant(db, { slug: event.slug, name: "B", phone: "   " });
    if (!a.ok || !b.ok) throw new Error("unreachable");
    expect((await db.participant.findUniqueOrThrow({ where: { token: a.token } })).phone).toBeNull();
    expect((await db.participant.findUniqueOrThrow({ where: { token: b.token } })).phone).toBeNull();
  });

  it("refuses an unknown event", async () => {
    expect(await registerParticipant(db, { slug: "t-does-not-exist", name: "A" })).toEqual({
      ok: false,
      reason: "not_found",
    });
  });

  it("refuses when registration is closed and creates nobody", async () => {
    const event = await makeEvent({ registrationOpen: false });
    expect(await registerParticipant(db, { slug: event.slug, name: "A" })).toEqual({ ok: false, reason: "closed" });
    expect(await db.participant.count({ where: { eventId: event.id } })).toBe(0);
  });

  it("refuses with a different reason when the event is full", async () => {
    const event = await makeEvent({ maxParticipants: 2 });
    expect((await registerParticipant(db, { slug: event.slug, name: "A" })).ok).toBe(true);
    expect((await registerParticipant(db, { slug: event.slug, name: "B" })).ok).toBe(true);
    expect(await registerParticipant(db, { slug: event.slug, name: "C" })).toEqual({ ok: false, reason: "full" });
    expect(await db.participant.count({ where: { eventId: event.id } })).toBe(2);
  });

  it("reports closed before full when both apply", async () => {
    const event = await makeEvent({ registrationOpen: false, maxParticipants: 1 });
    await db.participant.create({
      data: { eventId: event.id, name: "X", token: crypto.randomUUID(), source: "self" },
    });
    expect(await registerParticipant(db, { slug: event.slug, name: "A" })).toEqual({ ok: false, reason: "closed" });
  });

  it("accepts many registrations when there is no cap", async () => {
    const event = await makeEvent({ maxParticipants: null });
    for (let i = 0; i < 25; i++) {
      expect((await registerParticipant(db, { slug: event.slug, name: `P${i}` })).ok).toBe(true);
    }
  });

  it("never exceeds the cap when many people register at the same instant", async () => {
    const event = await makeEvent({ maxParticipants: 5 });
    const results = await Promise.all(
      Array.from({ length: 30 }, (_, i) => registerParticipant(db, { slug: event.slug, name: `P${i}` })),
    );
    expect(results.filter((r) => r.ok)).toHaveLength(5);
    expect(results.filter((r) => !r.ok && r.reason === "full")).toHaveLength(25);
    expect(await db.participant.count({ where: { eventId: event.id } })).toBe(5);
  });

  // The admin's change is written but not committed while a registration arrives.
  async function registerDuringAdminChange(
    eventId: string,
    slug: string,
    change: { registrationOpen?: boolean; maxParticipants?: number },
  ) {
    let pending: ReturnType<typeof registerParticipant> | undefined;
    await db.$transaction(async (tx) => {
      await tx.event.update({ where: { id: eventId }, data: change });
      pending = registerParticipant(db, { slug, name: "Telat" });
      await new Promise((resolve) => setTimeout(resolve, 300));
    });
    return pending!;
  }

  it("refuses a registration that overlaps the admin closing registration", async () => {
    const event = await makeEvent();
    const result = await registerDuringAdminChange(event.id, event.slug, { registrationOpen: false });
    expect(result).toEqual({ ok: false, reason: "closed" });
    expect(await db.participant.count({ where: { eventId: event.id } })).toBe(0);
  });

  it("applies a cap the admin is lowering while a registration arrives", async () => {
    const event = await makeEvent({ maxParticipants: 10 });
    await registerParticipant(db, { slug: event.slug, name: "Pertama" });
    const result = await registerDuringAdminChange(event.id, event.slug, { maxParticipants: 1 });
    expect(result).toEqual({ ok: false, reason: "full" });
    expect(await db.participant.count({ where: { eventId: event.id } })).toBe(1);
  });

  it("refuses text containing a NUL character, which Postgres cannot store", async () => {
    const event = await makeEvent();
    const nul = String.fromCharCode(0);
    expect(await registerParticipant(db, { slug: event.slug, name: `A${nul}B` })).toEqual({
      ok: false,
      reason: "invalid_name",
    });
    expect(await registerParticipant(db, { slug: event.slug, name: "A", phone: `08${nul}1` })).toEqual({
      ok: false,
      reason: "invalid_phone",
    });
    expect(await registerParticipant(db, { slug: `x${nul}`, name: "A" })).toEqual({ ok: false, reason: "not_found" });
  });

  it("rejects an empty or blank name", async () => {
    const event = await makeEvent();
    for (const name of ["", "   "]) {
      expect(await registerParticipant(db, { slug: event.slug, name })).toEqual({ ok: false, reason: "invalid_name" });
    }
    expect(await db.participant.count({ where: { eventId: event.id } })).toBe(0);
  });

  it("rejects a name that is too long", async () => {
    const event = await makeEvent();
    expect(await registerParticipant(db, { slug: event.slug, name: "x".repeat(121) })).toEqual({
      ok: false,
      reason: "invalid_name",
    });
  });

  it("rejects an absurdly long phone", async () => {
    const event = await makeEvent();
    expect(await registerParticipant(db, { slug: event.slug, name: "A", phone: "1".repeat(33) })).toEqual({
      ok: false,
      reason: "invalid_phone",
    });
  });

  it("warns on a duplicate phone but still registers", async () => {
    const event = await makeEvent();
    const first = await registerParticipant(db, { slug: event.slug, name: "A", phone: "0812-3456-789" });
    const second = await registerParticipant(db, { slug: event.slug, name: "B", phone: "0812 3456 789" });
    expect(first).toMatchObject({ ok: true, duplicatePhone: false });
    expect(second).toMatchObject({ ok: true, duplicatePhone: true });
    expect(await db.participant.count({ where: { eventId: event.id } })).toBe(2);
  });

  it("does not treat the same phone at another event, or missing phones, as duplicates", async () => {
    const one = await makeEvent();
    const two = await makeEvent();
    await registerParticipant(db, { slug: one.slug, name: "A", phone: "0812" });
    expect(await registerParticipant(db, { slug: two.slug, name: "B", phone: "0812" })).toMatchObject({
      duplicatePhone: false,
    });
    await registerParticipant(db, { slug: one.slug, name: "C" });
    expect(await registerParticipant(db, { slug: one.slug, name: "D" })).toMatchObject({ duplicatePhone: false });
  });

  it("gives every participant a different token and the unique constraint backs that up", async () => {
    const event = await makeEvent();
    const tokens = new Set<string>();
    for (let i = 0; i < 20; i++) {
      const r = await registerParticipant(db, { slug: event.slug, name: `P${i}` });
      if (r.ok) tokens.add(r.token);
    }
    expect(tokens.size).toBe(20);
    const [token] = [...tokens];
    await expect(
      db.participant.create({ data: { eventId: event.id, name: "Clone", token, source: "self" } }),
    ).rejects.toThrow();
  });
});
