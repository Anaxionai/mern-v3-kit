// One contract suite for every storage adapter (tasks 23 to 26):
// describe.each(["s3"]) in task 23, then "azure" (24) and "gcs" (25); in task 26 each
// cloud is skipped with a reason when nothing answers on its port. Test names then
// start with "s3 backend", "azure backend" or "gcs backend", so -t gcs picks one cloud.
// TODO(task 23): describe.each(["s3"]) with const backend = backendFor(name).
// TODO(task 26): answers(port) with net.connect, describe.skipIf, a unique prefix per test.

import { test } from "vitest";

test.todo("task 23: put then get");
test.todo("task 23: a missing key gives null");
test.todo("task 23: list by prefix");
test.todo("task 23: presignUpload, then fetch PUT with its headers, then get");
test.todo("task 26: putting a key twice keeps the second value");
test.todo("task 26: randomBytes(2048) come back unchanged");
test.todo("task 26: list of an unused prefix is []");
