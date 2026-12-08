// POST /uploads/:videoId/complete against Floci (start the aws profile first).

import { test } from "vitest";

// TODO(task 11): afterAll receives and deletes this test's job, then deletes uploads/<id> and
//   status/<id>.json, so GET /videos lists no test record.

test.todo("task 11: complete for an unknown id is a 404");
test.todo(
  "task 11: after a PutObjectCommand to uploads/<id>, complete is a 202 and the queue grows by one",
);
