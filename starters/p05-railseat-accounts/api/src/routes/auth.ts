// Sign-up, sign-in, the session cookie, password reset and Sign in with Google.
// Mount it in src/app.ts with the public routers (STARTER.md, task 7).
// Bodies are parsed with your Zod schemas in src/schemas.ts; JSON is snake_case.

import { Router } from "express";
import type { Response } from "express";
import type { UserDoc } from "../models/user.ts";

export const authRouter = Router();

/**
 * POST /auth/signup { email, password } with credentialsIn.
 * TODO(task 7): save the lower-cased email, only the argon2 hash and always the
 *   role "passenger" (ignore a role in the body). A taken email (error code 11000)
 *   throws EmailTaken (409). Save a `verify` token's hash for 24 hours and email
 *   `<WEB_URL>/verify?token=<token>`. Answer 201 { id, email }.
 */
authRouter.post("/auth/signup", async (req, res) => {
  throw new Error("TODO(task 7): write POST /auth/signup");
});

/**
 * POST /auth/verify { token }.
 * TODO(task 7): one AuthToken.findOneAndUpdate that sets usedAt on the unused,
 *   unexpired `verify` token with this hash; then set the user's emailVerified.
 *   No such token: throw InvalidToken (400). Answer 204.
 */
authRouter.post("/auth/verify", async (req, res) => {
  throw new Error("TODO(task 7): write POST /auth/verify");
});

/**
 * Start a session: save a new `refresh` token's hash for REFRESH_TOKEN_DAYS, set
 * the raw token as the cookie refresh_token ({ httpOnly: true, sameSite: "lax",
 * secure from COOKIE_SECURE, path: "/auth", maxAge }), and return the login body
 * { access_token, token_type: "bearer", user: { id, email, role } }.
 */
export async function startSession(res: Response, user: UserDoc) {
  throw new Error("TODO(task 8): write startSession");
}

/**
 * POST /auth/login { email, password } with credentialsIn.
 * TODO(task 8): an unknown email and a wrong password both throw Unauthorised
 *   (401 "Wrong email or password"); an unverified user gets Forbidden (403
 *   "Verify your email first"). Else answer startSession(res, user).
 * TODO(task 14): check lockedUntil first (TooManyAttempts, 429, without checking
 *   the password); count failures, lock for 15 minutes at 5; check an unknown
 *   email against DUMMY_HASH; log login_ok, login_failed and account_locked.
 */
authRouter.post("/auth/login", async (req, res) => {
  throw new Error("TODO(task 8): write POST /auth/login");
});

/**
 * POST /auth/refresh: no body; the refresh_token cookie (req.cookies, from
 * cookie-parser).
 * TODO(task 8): use up the cookie's token as verify does, then answer
 *   startSession(res, user) again. No valid token: Unauthorised (401).
 */
authRouter.post("/auth/refresh", async (req, res) => {
  throw new Error("TODO(task 8): write POST /auth/refresh");
});

/**
 * POST /auth/logout.
 * TODO(task 8): mark the cookie's token used, then
 *   res.clearCookie("refresh_token", { path: "/auth" }) and answer 204.
 */
authRouter.post("/auth/logout", async (req, res) => {
  throw new Error("TODO(task 8): write POST /auth/logout");
});

/**
 * GET /auth/me: { id, email, role } of the signed-in user.
 * TODO(task 8): put currentUser (src/security.ts) before this handler, and answer
 *   from res.locals.user.
 */
authRouter.get("/auth/me", async (req, res) => {
  throw new Error("TODO(task 8): write GET /auth/me");
});

/**
 * POST /auth/forgot { email }.
 * TODO(task 10): always answer 202 { message: "If an account exists, we have
 *   emailed a reset link." }. For a real account only: mark its unused `reset`
 *   tokens used, save a new one for 30 minutes and email `<WEB_URL>/reset?token=<token>`.
 */
authRouter.post("/auth/forgot", async (req, res) => {
  throw new Error("TODO(task 10): write POST /auth/forgot");
});

/**
 * POST /auth/reset { token, password } (10 or more characters).
 * TODO(task 10): use up the token as verify does, or throw InvalidToken (400
 *   "This link is invalid or has expired."). Save the new argon2 hash, mark all the
 *   user's unused `refresh` tokens used, answer 204.
 * TODO(task 14): log password_reset.
 */
authRouter.post("/auth/reset", async (req, res) => {
  throw new Error("TODO(task 10): write POST /auth/reset");
});

/**
 * Google's OpenID Connect settings, made once:
 * client.discovery(new URL("https://accounts.google.com"), GOOGLE_CLIENT_ID,
 * GOOGLE_CLIENT_SECRET), then client.enableNonRepudiationChecks(config), so the ID
 * token's signature is checked too. Import openid-client as
 * `import * as client from "openid-client"`.
 */
export async function googleConfig(): Promise<unknown> {
  throw new Error("TODO(task 15): write googleConfig");
}

/**
 * GET /auth/google/login.
 * TODO(task 15): make client.randomState(), randomNonce() and
 *   randomPKCECodeVerifier(), keep each in an httpOnly cookie on path
 *   "/auth/google", and redirect to client.buildAuthorizationUrl(...) with
 *   redirect_uri, scope "openid email", state, nonce, code_challenge and
 *   code_challenge_method "S256". Change googleConfig's return type to
 *   Promise<client.Configuration> when you write it.
 */
authRouter.get("/auth/google/login", async (req, res) => {
  throw new Error("TODO(task 15): write GET /auth/google/login");
});

/**
 * GET /auth/google/callback.
 * TODO(task 15): a state that differs from its cookie: 400 before any call to
 *   Google. Then client.authorizationCodeGrant(config, currentUrl, {
 *   pkceCodeVerifier, expectedState, expectedNonce }), require email_verified in
 *   tokens.claims(), find the user by googleSub, else by email, else create a
 *   verified passenger. startSession(res, user), log google_login, redirect to WEB_URL.
 */
authRouter.get("/auth/google/callback", async (req, res) => {
  throw new Error("TODO(task 15): write GET /auth/google/callback");
});
