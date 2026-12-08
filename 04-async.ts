// WEEKEND: async/await, Promise.all, error handling
// Run: npm run weekend
//
// Dart → TypeScript
//   Future<T>                  →  Promise<T>
//   async / await              →  the same
//   Future.wait([...])         →  Promise.all([...])
//   try/catch on await         →  the same
//   future.timeout(duration)   →  no built-in: build it with Promise.race (exercise 3)

import type { Room } from "./01-basics.ts";
import { fetchRoom, delay } from "./fake-api.ts";

// 1. Load all rooms IN PARALLEL (3 rooms should take ~50 ms, not 150 ms).
//    If any id fails, the whole call rejects.
export async function loadRooms(ids: string[]): Promise<Room[]> {
  return await Promise.all(ids.map((id) => fetchRoom(id)));
}

// 2. Load in parallel but never reject: return what loaded and which ids failed.
//    Hint: Promise.allSettled
export async function loadRoomsSafe(
  ids: string[],
): Promise<{ loaded: Room[]; failed: string[] }> {
  const results = await Promise.allSettled(ids.map((id) => fetchRoom(id)));
  const loaded: Room[] = [];
  const failed: string[] = [];

  for (let i = 0; i < results.length; i++) {
    const result = results[i];
    if (result.status === "fulfilled") {
      loaded.push(result.value);
    } else {
      failed.push(ids[i]);
    }
  }

  return { loaded, failed };
}

// 3. Reject with Error("timeout") if the promise takes longer than ms.
export function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) => {
      setTimeout(() => reject(new Error("timeout")), ms);
    }),
  ]);
}

// 4. Call fn; on failure, wait waitMs and try again, up to `attempts` calls in total.
//    If every attempt fails, reject with the last error.
export async function retry<T>(
  fn: () => Promise<T>,
  attempts: number,
  waitMs = 10,
): Promise<T> {
  let lastError: unknown;
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (i < attempts - 1) {
        await delay(waitMs);
      }
    }
  }
  throw lastError;
}

// Keep the linter quiet about the unused import until you need it.
void delay;
