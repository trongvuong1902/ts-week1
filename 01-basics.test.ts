import { test } from "node:test";
import assert from "node:assert/strict";
import {
  affordableRooms,
  formatVnd,
  noteOrDefault,
  totalRentWithTag,
  pricePerM2,
  type Room,
} from "./01-basics.ts";

const rooms: Room[] = [
  {
    id: "r1",
    title: "Studio Q1",
    priceVnd: 6_500_000,
    areaM2: 25,
    tags: ["aircon", "balcony"],
  },
  {
    id: "r2",
    title: "Room Binh Thanh",
    priceVnd: 3_500_000,
    areaM2: 18,
    tags: ["aircon"],
    ownerNote: "No pets",
  },
  {
    id: "r3",
    title: "Room Go Vap",
    priceVnd: 2_800_000,
    areaM2: 15,
    tags: [],
    ownerNote: "",
  },
  {
    id: "r4",
    title: "Loft Q7",
    priceVnd: 5_000_000,
    areaM2: 0,
    tags: ["aircon", "loft"],
  },
];

test("1. affordableRooms: filters and sorts cheapest first", () => {
  assert.deepEqual(
    affordableRooms(rooms, 5_000_000).map((r) => r.id),
    ["r3", "r2", "r4"],
  );
  assert.equal(rooms[0].id, "r1", "the input array must not be changed");
});

test("2. formatVnd", () => {
  assert.equal(formatVnd(3_500_000).replace(/\s/g, " "), "3.500.000 ₫");
});

test("3. noteOrDefault handles missing and empty", () => {
  assert.equal(noteOrDefault(rooms[1]), "No pets");
  assert.equal(noteOrDefault(rooms[0]), "No note");
  assert.equal(noteOrDefault(rooms[2]), "No note");
});

test("4. totalRentWithTag", () => {
  assert.equal(totalRentWithTag(rooms, "aircon"), 15_000_000);
  assert.equal(totalRentWithTag(rooms, "pool"), 0);
});

test("5. pricePerM2", () => {
  assert.equal(pricePerM2(rooms[1]), 194_000);
  assert.equal(pricePerM2(rooms[3]), null);
});
