// A fake backend for the weekend exercises. Don't edit.
import type { Room } from "./01-basics.ts";

export const delay = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

const db: Record<string, Room> = {
  r1: {
    id: "r1",
    title: "Studio Q1",
    priceVnd: 6_500_000,
    areaM2: 25,
    tags: ["aircon"],
  },
  r2: {
    id: "r2",
    title: "Room Binh Thanh",
    priceVnd: 3_500_000,
    areaM2: 18,
    tags: [],
  },
  r3: {
    id: "r3",
    title: "Room Go Vap",
    priceVnd: 2_800_000,
    areaM2: 15,
    tags: [],
  },
};

export let callCount = 0;
export function resetCalls() {
  callCount = 0;
}

// Each call takes 50 ms. Unknown ids reject with Error("not_found").
export async function fetchRoom(id: string): Promise<Room> {
  callCount++;
  await delay(50);
  const room = db[id];
  if (!room) throw new Error("not_found");
  return room;
}

// Fails the first `failTimes` calls, then succeeds. Used to test retry().
export function flaky<T>(value: T, failTimes: number): () => Promise<T> {
  let calls = 0;
  return async () => {
    calls++;
    await delay(10);
    if (calls <= failTimes) throw new Error("network");
    return value;
  };
}
