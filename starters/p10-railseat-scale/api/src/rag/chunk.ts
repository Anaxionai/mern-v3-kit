// The travel rules in chunks, one per rule (task 13).

export type Rule = { ruleNo: number; title: string; body: string };

/**
 * One { ruleNo, title, body } per "### Rule N: Title" heading of travel-rules.md.
 * The body is the text up to the next heading, trimmed.
 */
export function splitRules(text: string): Rule[] {
  throw new Error("TODO(task 13): write splitRules");
}
