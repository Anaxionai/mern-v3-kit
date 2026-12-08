// Tests for the week 25 problem session.
//
// The tests start one PGlite database (real PostgreSQL in WebAssembly) in
// memory. Each test builds a small RailSeat database inside a transaction,
// runs your query, compares the rows it returns, and rolls everything back.
// Run them from the problem-sessions folder with: npx vitest run week-25

import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, test } from "vitest";

import { QUERY_A, QUERY_B } from "./problems.ts";

type Train = [string, string, string, string];
type Journey = [number, string, string];
type Booking = [number, number, number, number, string];
type Row = (string | number)[];

const SCHEMA = `
CREATE TABLE trains (
    train_no TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    from_station TEXT NOT NULL,
    to_station TEXT NOT NULL
);
CREATE TABLE journeys (
    journey_id INTEGER PRIMARY KEY,
    train_no TEXT NOT NULL REFERENCES trains (train_no),
    journey_date TEXT NOT NULL
);
CREATE TABLE bookings (
    booking_id INTEGER PRIMARY KEY,
    journey_id INTEGER NOT NULL REFERENCES journeys (journey_id),
    user_id INTEGER NOT NULL,
    amount_paise INTEGER NOT NULL,
    status TEXT NOT NULL
);
`;

// The sample data in README.md.
const TRAINS: Train[] = [
  ["91001", "Deccan Link", "CSMT", "PUNE"],
  ["91002", "Konkan Breeze", "CSMT", "MAO"],
  ["91003", "Narmada Mail", "BCT", "BPL"],
  ["91004", "Vidarbha Link", "CSMT", "NGP"],
];

const JOURNEYS: Journey[] = [
  [1, "91001", "2026-10-01"],
  [2, "91002", "2026-10-01"],
  [3, "91003", "2026-10-01"],
  [4, "91001", "2026-10-02"],
  [5, "91002", "2026-10-02"],
  [6, "91004", "2026-10-02"],
  [7, "91003", "2026-10-03"],
];

const BOOKINGS: Booking[] = [
  [1, 1, 105, 45000, "confirmed"],
  [2, 1, 107, 45000, "confirmed"],
  [3, 1, 108, 52000, "confirmed"],
  [4, 1, 101, 45000, "cancelled"],
  [5, 2, 103, 120000, "confirmed"],
  [6, 2, 105, 95000, "confirmed"],
  [7, 2, 107, 120000, "confirmed"],
  [8, 2, 102, 120000, "cancelled"],
  [9, 2, 104, 95000, "cancelled"],
  [10, 3, 101, 60000, "confirmed"],
  [11, 3, 101, 60000, "cancelled"],
  [12, 3, 102, 60000, "cancelled"],
  [13, 3, 104, 75000, "cancelled"],
  [14, 3, 106, 60000, "cancelled"],
  [15, 4, 108, 45000, "confirmed"],
  [16, 4, 101, 45000, "cancelled"],
  [17, 4, 103, 90000, "cancelled"],
  [18, 5, 103, 120000, "confirmed"],
  [19, 5, 105, 95000, "confirmed"],
  [20, 5, 104, 120000, "cancelled"],
  [21, 6, 105, 155000, "confirmed"],
  [22, 6, 107, 155000, "confirmed"],
  [23, 6, 108, 130000, "confirmed"],
  [24, 6, 103, 155000, "confirmed"],
  [25, 6, 102, 155000, "cancelled"],
  [26, 7, 105, 60000, "confirmed"],
  [27, 7, 101, 60000, "cancelled"],
  [28, 7, 103, 75000, "cancelled"],
];

/** Return the sample bookings with these ids. */
function only(...bookingIds: number[]): Booking[] {
  return BOOKINGS.filter((row) => bookingIds.includes(row[0]));
}

// A larger data set: 4 trains on 10 dates (40 journeys) and 400 bookings from 60 users.
const LARGE_JOURNEYS: Journey[] = [];
for (let day = 0; day < 10; day++) {
  TRAINS.forEach((train, position) => {
    LARGE_JOURNEYS.push([100 + 4 * day + position, train[0], `2026-11-${String(day + 1).padStart(2, "0")}`]);
  });
}
const LARGE_BOOKINGS: Booking[] = Array.from({ length: 400 }, (_, k): Booking => [
  k + 1,
  LARGE_JOURNEYS[(k * 7 + Math.floor(k / 40)) % 40][0],
  300 + ((k * 13) % 60),
  30000 + ((k * 37) % 50) * 1000,
  k % 5 === 0 || k % 7 === 0 ? "cancelled" : "confirmed",
]);

/** Work out the answer to problem A for the larger data set in plain TypeScript. */
function largeExpectedA(): Row[] {
  const count = new Map<number, number>();
  const paise = new Map<number, number>();
  for (const [, , userId, amount, status] of LARGE_BOOKINGS) {
    if (status === "cancelled") {
      count.set(userId, (count.get(userId) ?? 0) + 1);
      paise.set(userId, (paise.get(userId) ?? 0) + amount);
    }
  }
  return [...count]
    .filter(([, n]) => n >= 3)
    .map(([userId, n]) => [userId, n, paise.get(userId) as number])
    .sort((a, b) => b[1] - a[1] || a[0] - b[0]);
}

/** Work out the answer to problem B for the larger data set in plain TypeScript. */
function largeExpectedB(): Row[] {
  const journey = new Map(LARGE_JOURNEYS.map(([journeyId, trainNo, date]) => [journeyId, { date, trainNo }]));
  const names = new Map(TRAINS.map(([trainNo, name]) => [trainNo, name]));
  // date -> train_no -> confirmed bookings
  const count = new Map<string, Map<string, number>>();
  for (const [, journeyId, , , status] of LARGE_BOOKINGS) {
    if (status === "confirmed") {
      const { date, trainNo } = journey.get(journeyId) as { date: string; trainNo: string };
      const onDate = count.get(date) ?? new Map<string, number>();
      onDate.set(trainNo, (onDate.get(trainNo) ?? 0) + 1);
      count.set(date, onDate);
    }
  }
  const rows: Row[] = [];
  for (const date of [...count.keys()].sort()) {
    const onDate = [...(count.get(date) as Map<string, number>)].sort(
      (a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1),
    );
    onDate.slice(0, 2).forEach(([trainNo, n], i) => {
      rows.push([date, trainNo, names.get(trainNo) as string, n, i + 1]);
    });
  }
  return rows;
}

let db: PGlite;

beforeAll(async () => {
  db = await PGlite.create();
}, 120_000);

afterAll(async () => {
  await db?.close();
});

/** Insert `rows` into `table` with one parameterised INSERT. */
async function insert(table: string, rows: (string | number)[][]): Promise<void> {
  if (rows.length === 0) {
    return;
  }
  const width = rows[0].length;
  const groups = rows.map(
    (_, r) => `(${Array.from({ length: width }, (_, c) => `$${r * width + c + 1}`).join(", ")})`,
  );
  await db.query(`INSERT INTO ${table} VALUES ${groups.join(", ")}`, rows.flat());
}

async function run(query: string, queryName: string, journeys: Journey[], bookings: Booking[]): Promise<Row[]> {
  if (query.trim() === "") {
    throw new Error(`TODO: ${queryName} is empty. Write your SQL between the backticks in problems.ts.`);
  }
  await db.exec("BEGIN");
  try {
    await db.exec(SCHEMA);
    await insert("trains", TRAINS);
    await insert("journeys", journeys);
    await insert("bookings", bookings);
    const result = await db.query<Row>(query, [], { rowMode: "array" });
    return result.rows;
  } finally {
    await db.exec("ROLLBACK");
  }
}

describe("QUERY_A", () => {
  test.each([
    {
      name: "readme-1-sample-data",
      journeys: JOURNEYS,
      bookings: BOOKINGS,
      expected: [
        [101, 4, 210000],
        [102, 3, 335000],
        [104, 3, 290000],
      ],
    },
    { name: "readme-2-no-bookings", journeys: JOURNEYS, bookings: [], expected: [] },
    { name: "readme-3-one-user", journeys: JOURNEYS, bookings: only(8, 12, 25), expected: [[102, 3, 335000]] },
    { name: "one-booking", journeys: JOURNEYS, bookings: only(4), expected: [] },
    {
      name: "confirmed-bookings-do-not-count",
      journeys: JOURNEYS,
      bookings: only(1, 6, 19, 21, 26, 4, 16),
      expected: [],
    },
    {
      name: "most-first-then-smaller-user-id",
      journeys: JOURNEYS,
      bookings: [
        [1, 1, 9, 10000, "cancelled"],
        [2, 2, 9, 20000, "cancelled"],
        [3, 3, 9, 30000, "cancelled"],
        [4, 1, 5, 40000, "cancelled"],
        [5, 2, 5, 40000, "cancelled"],
        [6, 3, 5, 40000, "cancelled"],
        [7, 4, 7, 5000, "cancelled"],
        [8, 5, 7, 5000, "cancelled"],
        [9, 6, 7, 5000, "cancelled"],
        [10, 7, 7, 5000, "cancelled"],
        [11, 1, 8, 90000, "cancelled"],
        [12, 2, 8, 90000, "cancelled"],
      ],
      expected: [
        [7, 4, 20000],
        [5, 3, 120000],
        [9, 3, 60000],
      ],
    },
    { name: "larger-400-bookings", journeys: LARGE_JOURNEYS, bookings: LARGE_BOOKINGS, expected: largeExpectedA() },
  ] as { name: string; journeys: Journey[]; bookings: Booking[]; expected: Row[] }[])(
    "$name",
    async ({ journeys, bookings, expected }) => {
      expect(await run(QUERY_A, "QUERY_A", journeys, bookings)).toEqual(expected);
    },
  );
});

describe("QUERY_B", () => {
  test.each([
    {
      name: "readme-1-sample-data",
      journeys: JOURNEYS,
      bookings: BOOKINGS,
      expected: [
        ["2026-10-01", "91001", "Deccan Link", 3, 1],
        ["2026-10-01", "91002", "Konkan Breeze", 3, 2],
        ["2026-10-02", "91004", "Vidarbha Link", 4, 1],
        ["2026-10-02", "91002", "Konkan Breeze", 2, 2],
        ["2026-10-03", "91003", "Narmada Mail", 1, 1],
      ],
    },
    { name: "readme-2-no-bookings", journeys: JOURNEYS, bookings: [], expected: [] },
    {
      name: "readme-3-one-booking",
      journeys: JOURNEYS,
      bookings: only(10),
      expected: [["2026-10-01", "91003", "Narmada Mail", 1, 1]],
    },
    { name: "readme-4-cancelled-does-not-count", journeys: JOURNEYS, bookings: only(11), expected: [] },
    {
      name: "three-trains-tie",
      journeys: JOURNEYS,
      bookings: only(3, 7, 10, 23),
      expected: [
        ["2026-10-01", "91001", "Deccan Link", 1, 1],
        ["2026-10-01", "91002", "Konkan Breeze", 1, 2],
        ["2026-10-02", "91004", "Vidarbha Link", 1, 1],
      ],
    },
    {
      name: "each-date-ranked-on-its-own",
      journeys: JOURNEYS,
      bookings: only(1, 2, 15, 18, 19, 21),
      expected: [
        ["2026-10-01", "91001", "Deccan Link", 2, 1],
        ["2026-10-02", "91002", "Konkan Breeze", 2, 1],
        ["2026-10-02", "91001", "Deccan Link", 1, 2],
      ],
    },
    { name: "larger-400-bookings", journeys: LARGE_JOURNEYS, bookings: LARGE_BOOKINGS, expected: largeExpectedB() },
  ] as { name: string; journeys: Journey[]; bookings: Booking[]; expected: Row[] }[])(
    "$name",
    async ({ journeys, bookings, expected }) => {
      expect(await run(QUERY_B, "QUERY_B", journeys, bookings)).toEqual(expected);
    },
  );
});
