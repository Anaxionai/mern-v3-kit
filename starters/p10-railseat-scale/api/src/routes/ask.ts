// Ask RailSeat (task 13): POST /ask { question } -> { answer, sources }.
// Mount it in src/app.ts with your other private routers.

import { Router } from "express";

export const askRouter = Router();

/**
 * TODO(task 13): above this cosine distance the best rule does not match: refuse.
 *   Choose it from 5 rule questions and 5 off-topic ones; note all 10 in evidence.md.
 */
export const MAX_DISTANCE = 0;

/**
 * TODO(task 13): Zod: question, 3 to 300 characters. topRules(question, 3). Best
 *   distance above MAX_DISTANCE: answer { answer: <a fixed refusal>, sources: [] }
 *   and never call answer(). Otherwise send the 3 rules and the question to
 *   answer(): use only these rules, cite them as [Rule N], say when they do not
 *   answer. sources: only the cited rule numbers that were retrieved.
 */
// TODO(task 14): log how long the chat call takes (performance.now()); the
//   embedding call and the PostgreSQL query are timed inside topRules.
askRouter.post("/ask", async (req, res) => {
  throw new Error("TODO(task 13): write POST /ask");
});
