// Tests for the week 13 problem session.
// Run them from the problem-sessions folder with: npx vitest run week-13

import { describe, expect, test } from "vitest";

import { loopStart, Node, reverseRoute } from "./problems.ts";

// 2,000 made-up station codes of 4 capital letters: SAAA, SAAB, SAAC and so on.
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const MANY_STATIONS: string[] = Array.from(
  { length: 2000 },
  (_, n) => "S" + LETTERS[Math.floor(n / 676)] + LETTERS[Math.floor(n / 26) % 26] + LETTERS[n % 26],
);

/**
 * Build a route and return its nodes in order.
 * When `loopTo` is a position, the last stop points back to that stop.
 */
function makeNodes(values: string[], loopTo: number | null = null): Node[] {
  const nodes = values.map((value) => new Node(value));
  for (let i = 0; i + 1 < nodes.length; i++) {
    nodes[i].next = nodes[i + 1];
  }
  if (nodes.length > 0 && loopTo !== null) {
    nodes[nodes.length - 1].next = nodes[loopTo];
  }
  return nodes;
}

function firstOf(nodes: Node[]): Node | null {
  return nodes.length > 0 ? nodes[0] : null;
}

/** Walk a route that ends and return its station codes. */
function valuesOf(head: Node | null): string[] {
  const values: string[] = [];
  while (head !== null && values.length <= 20_000) {
    values.push(head.value);
    head = head.next;
  }
  return values;
}

describe("reverseRoute", () => {
  test.each([
    { name: "readme-1", values: ["NDLS", "AGC", "GWL", "BPL"], expected: ["BPL", "GWL", "AGC", "NDLS"] },
    { name: "readme-2-two-stops", values: ["MAS", "SBC"], expected: ["SBC", "MAS"] },
    { name: "readme-3-one-stop", values: ["PUNE"], expected: ["PUNE"] },
    { name: "readme-4-empty-route", values: [], expected: [] },
    { name: "same-code-twice", values: ["ADI", "BRC", "ADI"], expected: ["ADI", "BRC", "ADI"] },
    { name: "three-stops", values: ["HWH", "DHN", "GAYA"], expected: ["GAYA", "DHN", "HWH"] },
    { name: "larger-2000-stops", values: MANY_STATIONS, expected: MANY_STATIONS.toReversed() },
  ])("$name", ({ values, expected }) => {
    const result = reverseRoute(firstOf(makeNodes(values)));
    expect(valuesOf(result)).toEqual(expected);
  });

  test("reuses-the-nodes", () => {
    const nodes = makeNodes(["NDLS", "AGC", "BPL"]);
    const result = reverseRoute(nodes[0]);
    expect(result).toBe(nodes[2]);
    expect(nodes[2].next).toBe(nodes[1]);
    expect(nodes[1].next).toBe(nodes[0]);
    expect(nodes[0].next).toBeNull();
  });
});

describe("loopStart", () => {
  test.each([
    { name: "readme-1", values: ["NDLS", "AGC", "GWL", "BPL"], loopTo: 1, expected: 1 },
    { name: "readme-2-whole-route-loops", values: ["MAS", "SBC"], loopTo: 0, expected: 0 },
    { name: "readme-3-same-code-no-loop", values: ["ADI", "BRC", "ADI", "BCT"], loopTo: null, expected: -1 },
    { name: "readme-4-empty-route", values: [], loopTo: null, expected: -1 },
    { name: "one-stop-no-loop", values: ["PUNE"], loopTo: null, expected: -1 },
    { name: "one-stop-points-to-itself", values: ["PUNE"], loopTo: 0, expected: 0 },
    { name: "last-stop-points-to-itself", values: ["NDLS", "AGC", "GWL"], loopTo: 2, expected: 2 },
    { name: "same-code-before-the-loop", values: ["ADI", "BRC", "ADI", "BCT"], loopTo: 2, expected: 2 },
    { name: "larger-2000-stops", values: MANY_STATIONS, loopTo: 1000, expected: 1000 },
  ] as { name: string; values: string[]; loopTo: number | null; expected: number }[])(
    "$name",
    ({ values, loopTo, expected }) => {
      expect(loopStart(firstOf(makeNodes(values, loopTo)))).toBe(expected);
    },
  );

  test("keeps-the-route", () => {
    const nodes = makeNodes(["NDLS", "AGC", "GWL", "BPL"], 1);
    loopStart(nodes[0]);
    expect(nodes[0].next).toBe(nodes[1]);
    expect(nodes[1].next).toBe(nodes[2]);
    expect(nodes[2].next).toBe(nodes[3]);
    expect(nodes[3].next).toBe(nodes[1]);
  });
});
