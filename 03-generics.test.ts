import { test } from "node:test";
import assert from "node:assert/strict";
import { paginate, groupBy, applyPatch, minBy } from "./03-generics.ts";
import type { Room } from "./01-basics.ts";

const nums = Array.from({ length: 23 }, (_, i) => i + 1);

test("1. paginate", () => {
  assert.deepEqual(paginate(nums, 1, 10), {
    items: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    page: 1,
    totalItems: 23,
    totalPages: 3,
    hasMore: true,
  });
  assert.deepEqual(paginate(nums, 3, 10), {
    items: [21, 22, 23],
    page: 3,
    totalItems: 23,
    totalPages: 3,
    hasMore: false,
  });
  assert.deepEqual(paginate([], 1, 10), {
    items: [],
    page: 1,
    totalItems: 0,
    totalPages: 0,
    hasMore: false,
  });
});

test("2. groupBy", () => {
  const rooms = [
    { id: "a", district: "Q1" },
    { id: "b", district: "Q7" },
    { id: "c", district: "Q1" },
  ];
  assert.deepEqual(
    groupBy(rooms, (r) => r.district),
    {
      Q1: [
        { id: "a", district: "Q1" },
        { id: "c", district: "Q1" },
      ],
      Q7: [{ id: "b", district: "Q7" }],
    },
  );
});

test("3. applyPatch returns a new object", () => {
  const room: Room = {
    id: "r1",
    title: "Studio",
    priceVnd: 5_000_000,
    areaM2: 20,
    tags: ["aircon"],
  };
  const updated = applyPatch(room, { priceVnd: 5_500_000 });
  assert.deepEqual(updated, { ...room, priceVnd: 5_500_000 });
  assert.equal(room.priceVnd, 5_000_000);
  assert.notEqual(updated, room);
});

test("4. minBy", () => {
  assert.deepEqual(
    minBy([{ p: 3 }, { p: 1 }, { p: 2 }], (x) => x.p),
    { p: 1 },
  );
  assert.equal(
    minBy([], (x: number) => x),
    undefined,
  );
});
