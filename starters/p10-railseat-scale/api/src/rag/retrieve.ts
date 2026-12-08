// Retrieval (task 13): the rules nearest to a question.

import type { Rule } from "./chunk.ts";

export type Retrieved = Rule & { distance: number };

/**
 * Embed the question (worded "task: question answering | query: ..."), then
 * SELECT ... ORDER BY embedding <=> $1 LIMIT $2 with pgvector.toSql(vector) and k
 * as parameters. Return each rule with its cosine distance, nearest first.
 * TODO(task 14): log how long the embedding call and the PostgreSQL query each
 *   take (performance.now()); POST /ask times the chat call.
 */
export async function topRules(question: string, k = 3): Promise<Retrieved[]> {
  throw new Error("TODO(task 13): write topRules");
}
