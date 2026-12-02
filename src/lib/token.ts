import { randomBytes } from "node:crypto";

/** 128 random bits from the OS CSPRNG, base64url (22 chars). Unrelated to name, phone or time. */
export function generateToken(): string {
  return randomBytes(16).toString("base64url");
}
