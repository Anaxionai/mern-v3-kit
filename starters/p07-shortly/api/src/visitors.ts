// A visitor id for each click (task 24), so clicks can be counted per visitor.

/**
 * A hex id for an IP address.
 *
 * TODO(task 24): step 1 is the teammate's change, which you then profile:
 *   return pbkdf2Sync(ip, "shortly", 100_000, 32, "sha256").toString("hex") (node:crypto).
 *   Step 7 is your fix, once the profile shows what blocks.
 */
export function visitorId(ip: string): string {
  throw new Error(`TODO(task 24): an id for ${ip}`);
}
