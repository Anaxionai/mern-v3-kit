// POST /ask without calling Gemini (task 13).

import { test } from "vitest";

// TODO(task 13): vi.mock("../src/rag/retrieve.ts") and vi.mock("../src/rag/gemini.ts"),
//   then set what topRules and answer return with vi.mocked(...).mockResolvedValue(...).
test.todo(
  "TODO(task 13): an off-topic question (distance above MAX_DISTANCE) is refused with sources [] and no answer() call",
);
test.todo("TODO(task 13): sources hold only cited rules that were retrieved");
