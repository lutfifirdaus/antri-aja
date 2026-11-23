import { describe, expect, it } from "vitest";
import { generateToken } from "@/lib/token";

describe("generateToken", () => {
  it("is URL-safe and carries at least 128 bits", () => {
    const token = generateToken();
    expect(token).toMatch(/^[A-Za-z0-9_-]+$/);
    // base64url packs 6 bits per character.
    expect(token.length * 6).toBeGreaterThanOrEqual(128);
  });

  it("does not repeat across a large sample", () => {
    const seen = new Set<string>();
    for (let i = 0; i < 20_000; i++) seen.add(generateToken());
    expect(seen.size).toBe(20_000);
  });

  it("is not sequential or ordered", () => {
    const sample = Array.from({ length: 200 }, generateToken);
    expect(sample).not.toEqual([...sample].sort());
    expect(new Set(sample.map((t) => t.slice(0, 2))).size).toBeGreaterThan(50);
  });
});
