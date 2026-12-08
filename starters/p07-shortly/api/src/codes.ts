// Short codes: 7 characters of base62 (task 8, with card 4's base62).

/** The 62 characters a code may use, in base62 order: 0-9, a-z, A-Z. */
export const ALPHABET =
  "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

/**
 * A whole number written in base62 with ALPHABET.
 * encodeBase62(0) is "0", encodeBase62(61) is "Z", encodeBase62(62) is "10",
 * encodeBase62(125) is "21".
 */
export function encodeBase62(n: number): string {
  throw new Error(`TODO(task 8): write ${n} in base62`);
}

/**
 * A new random code: 7 characters of ALPHABET, each picked with randomInt(62)
 * from node:crypto (never Math.random: it is predictable).
 */
export function newCode(): string {
  throw new Error("TODO(task 8): pick 7 random characters of ALPHABET");
}
