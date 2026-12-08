// Passwords, tokens, the signed-in user and roles.

import type { NextFunction, Request, Response } from "express";
import type { Types } from "mongoose";

/** What signAccess needs from a user: its id and its role. */
export type TokenUser = { _id: Types.ObjectId; role: string };

/** An argon2id hash of the password (argon2.hash with type argon2.argon2id). */
export async function hashPassword(password: string): Promise<string> {
  throw new Error("TODO(task 7): write hashPassword");
}

/** True when the password matches the hash (argon2.verify). */
export async function verifyPassword(
  hash: string,
  password: string,
): Promise<boolean> {
  throw new Error("TODO(task 7): write verifyPassword");
}

/** The SHA-256 hex digest of a token, from node:crypto's createHash. */
export function hashToken(token: string): string {
  throw new Error("TODO(task 7): write hashToken");
}

/**
 * A new random token (randomBytes(32) from node:crypto, as base64url text) and its
 * hash. The token goes into the email link or the cookie; only tokenHash is saved.
 */
export function makeToken(): { token: string; tokenHash: string } {
  throw new Error("TODO(task 7): write makeToken");
}

/**
 * A signed access token for this user, with jose's SignJWT: algorithm HS256, the
 * user's id as subject, a `role` claim, expiry ACCESS_TOKEN_MINUTES (15) from now.
 * The key is JWT_SECRET from the environment (new TextEncoder().encode(...)).
 */
export async function signAccess(user: TokenUser): Promise<string> {
  throw new Error("TODO(task 8): write signAccess");
}

/**
 * Middleware: read `Authorization: Bearer <token>`, check it with
 * jwtVerify(token, key, { algorithms: ["HS256"] }), load the user and put it in
 * res.locals.user, then call next(). A missing, wrong or expired token, or a user
 * that no longer exists: throw your Unauthorised (401).
 */
export async function currentUser(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  throw new Error("TODO(task 8): write currentUser");
}

/**
 * A middleware that lets only these roles through. Any other role: throw your
 * Forbidden (403). It runs after currentUser, so res.locals.user is set.
 */
export function requireRole(...roles: string[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    throw new Error("TODO(task 11): write requireRole");
  };
}

/**
 * TODO(task 14): a hash of a made-up password, made once when this file loads:
 *   export const DUMMY_HASH = await hashPassword("...");
 *   Login checks an unknown email's password against it, so both failures take
 *   the same time. The empty text below only lets the app start before task 14.
 */
export const DUMMY_HASH = "";

/**
 * Save one SecurityEvent: the event name, the user's id (if known), the email
 * and req.ip. Never a password or a token.
 */
export async function logEvent(
  req: Request,
  event: string,
  user?: { _id: Types.ObjectId } | null,
  email?: string,
): Promise<void> {
  throw new Error("TODO(task 14): write logEvent");
}
