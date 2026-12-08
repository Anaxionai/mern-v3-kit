// Embeds every travel rule into PostgreSQL (task 13):
// npm run index:rules -- ~/mern-v3-kit/data/railseat/travel-rules.md

import { readFile } from "node:fs/promises";

const file = process.argv[2];
if (!file) {
  console.error("Usage: npm run index:rules -- <path to travel-rules.md>");
  process.exit(1);
}
const text = await readFile(file, "utf8");

// TODO(task 13): CREATE EXTENSION IF NOT EXISTS vector, then CREATE TABLE IF NOT
//   EXISTS rule_chunks (rule_no integer PRIMARY KEY, title, body, embedding vector(768)).
// TODO(task 13): for each rule from splitRules(text), embed() the text worded as
//   the kit guide says ("title: Rule N | text: ..."), then INSERT ... ON CONFLICT
//   (rule_no) DO UPDATE with pgvector.toSql(vector) as a $n parameter. Use your
//   pool from src/pg.ts and end it at the end.
console.log(
  `TODO(task 13): index the rules in ${file} (${text.length} characters)`,
);
