// Tests for the week 14 problem session.
// Run them from the problem-sessions folder with: npx vitest run week-14
//
// Each test replays an array of steps on one cache. A step is either
// ["put", code, url] or ["get", code]. The test compares what every
// `get` returned with the expected array.

import { describe, expect, test } from "vitest";

import { LeastRecentCache, OldestFirstCache } from "./problems.ts";

type Step = ["put", string, string] | ["get", string];
type Cache = { get(code: string): string | undefined; put(code: string, url: string): void };
type Case = { name: string; capacity: number; steps: Step[]; expected: (string | undefined)[] };

const DELHI = "https://example.com/delhi";
const DELHI_NEW = "https://example.com/delhi-new";
const MUMBAI = "https://example.com/mumbai";
const MUMBAI_NEW = "https://example.com/mumbai-new";
const CHENNAI = "https://example.com/chennai";
const KOLKATA = "https://example.com/kolkata";

const link = (code: string): string => `https://example.com/${code}`;
const put = (code: string, url: string = link(code)): Step => ["put", code, url];
const get = (code: string): Step => ["get", code];

/** Run each step on `cache` and return what every `get` returned. */
function replay(cache: Cache, steps: Step[]): (string | undefined)[] {
  const answers: (string | undefined)[] = [];
  for (const step of steps) {
    if (step[0] === "put") {
      cache.put(step[1], step[2]);
    } else {
      answers.push(cache.get(step[1]));
    }
  }
  return answers;
}

// 1,005 steps on a cache with room for 500 links. After 1,000 puts it holds
// c500 to c999. Then c500 is read, and one more link arrives.
const MANY_LINKS: Step[] = [
  ...Array.from({ length: 1000 }, (_, n) => put(`c${n}`)),
  get("c499"),
  get("c500"),
  put("c1000"),
  get("c500"),
  get("c501"),
];

const README_OLDEST_FIRST: Step[] = [
  get("dl7"),
  put("dl7", DELHI),
  put("mb2", MUMBAI),
  get("dl7"),
  put("ch9", CHENNAI),
  get("dl7"),
  put("mb2", MUMBAI_NEW),
  put("kl5", KOLKATA),
  get("mb2"),
  get("ch9"),
];

const README_LEAST_RECENT: Step[] = [
  get("dl7"),
  put("dl7", DELHI),
  put("mb2", MUMBAI),
  get("dl7"),
  put("ch9", CHENNAI),
  get("mb2"),
  put("dl7", DELHI_NEW),
  put("kl5", KOLKATA),
  get("ch9"),
  get("dl7"),
];

// The same steps give different answers in the two caches.
const GET_THEN_FULL: Step[] = [put("a1"), put("b2"), get("a1"), put("c3"), get("a1"), get("b2"), get("c3")];

const FIVE_CODES = ["a1", "b2", "c3", "d4", "e5"];

describe("OldestFirstCache", () => {
  test.each<Case>([
    {
      name: "readme-scenario",
      capacity: 2,
      steps: README_OLDEST_FIRST,
      expected: [undefined, DELHI, undefined, undefined, CHENNAI],
    },
    { name: "empty-cache", capacity: 3, steps: [get("dl7")], expected: [undefined] },
    {
      name: "room-for-one-link",
      capacity: 1,
      steps: [put("a1"), put("b2"), get("a1"), get("b2")],
      expected: [undefined, link("b2")],
    },
    {
      name: "same-put-twice-takes-one-place",
      capacity: 2,
      steps: [put("a1"), put("a1"), put("b2"), get("a1"), get("b2")],
      expected: [link("a1"), link("b2")],
    },
    {
      name: "get-does-not-refresh",
      capacity: 2,
      steps: GET_THEN_FULL,
      expected: [link("a1"), undefined, link("b2"), link("c3")],
    },
    {
      name: "changed-url-keeps-its-age",
      capacity: 2,
      steps: [put("a1"), put("b2"), put("a1", "https://example.com/changed"), put("c3"), get("a1"), get("b2")],
      expected: [undefined, link("b2")],
    },
    {
      name: "miss-changes-nothing",
      capacity: 2,
      steps: [put("a1"), put("b2"), get("zz"), put("c3"), get("a1"), get("b2"), get("c3")],
      expected: [undefined, undefined, link("b2"), link("c3")],
    },
    {
      name: "oldest-leave-in-order",
      capacity: 3,
      steps: [...FIVE_CODES.map((code) => put(code)), ...FIVE_CODES.map(get)],
      expected: [undefined, undefined, link("c3"), link("d4"), link("e5")],
    },
    {
      name: "larger-1005-steps",
      capacity: 500,
      steps: MANY_LINKS,
      expected: [undefined, link("c500"), undefined, link("c501")],
    },
  ])("$name", ({ capacity, steps, expected }) => {
    expect(replay(new OldestFirstCache(capacity), steps)).toEqual(expected);
  });
});

describe("LeastRecentCache", () => {
  test.each<Case>([
    {
      name: "readme-scenario",
      capacity: 2,
      steps: README_LEAST_RECENT,
      expected: [undefined, DELHI, undefined, undefined, DELHI_NEW],
    },
    { name: "empty-cache", capacity: 3, steps: [get("dl7")], expected: [undefined] },
    {
      name: "room-for-one-link",
      capacity: 1,
      steps: [put("a1"), put("b2"), get("a1"), get("b2")],
      expected: [undefined, link("b2")],
    },
    {
      name: "same-get-three-times",
      capacity: 2,
      steps: [put("a1"), put("b2"), get("a1"), get("a1"), get("a1"), put("c3"), get("b2"), get("a1"), get("c3")],
      expected: [link("a1"), link("a1"), link("a1"), undefined, link("a1"), link("c3")],
    },
    {
      name: "get-is-a-use",
      capacity: 2,
      steps: GET_THEN_FULL,
      expected: [link("a1"), link("a1"), undefined, link("c3")],
    },
    {
      name: "changed-url-is-a-use",
      capacity: 2,
      steps: [put("a1"), put("b2"), put("a1", "https://example.com/changed"), put("c3"), get("b2"), get("a1")],
      expected: [undefined, "https://example.com/changed"],
    },
    {
      name: "miss-changes-nothing",
      capacity: 2,
      steps: [put("a1"), put("b2"), get("zz"), put("c3"), get("a1"), get("b2")],
      expected: [undefined, undefined, link("b2")],
    },
    {
      name: "longer-mix",
      capacity: 3,
      steps: [
        put("a1"),
        put("b2"),
        put("c3"),
        get("a1"),
        get("b2"),
        put("d4"),
        get("c3"),
        get("a1"),
        put("e5"),
        get("b2"),
        get("d4"),
      ],
      expected: [link("a1"), link("b2"), undefined, link("a1"), undefined, link("d4")],
    },
    {
      name: "larger-1005-steps",
      capacity: 500,
      steps: MANY_LINKS,
      expected: [undefined, link("c500"), link("c500"), undefined],
    },
  ])("$name", ({ capacity, steps, expected }) => {
    expect(replay(new LeastRecentCache(capacity), steps)).toEqual(expected);
  });
});
