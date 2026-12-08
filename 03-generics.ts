// DAY 3: generics and utility types
// Run: npm run day3
//
// Dart → TypeScript
//   List<T> paginate<T>(List<T> items)   →  function paginate<T>(items: T[]): ...
//   Map<String, List<T>>                 →  Record<string, T[]>
//   copyWith(...)                        →  { ...room, ...patch }   (spread makes a new object)
//   No Dart equivalent:                  Partial<T>, Pick<T, K>, Omit<T, K>, Readonly<T>

import type { Room } from "./01-basics.ts";

export interface Page<T> {
  items: T[];
  page: number; // starts at 1
  totalItems: number;
  totalPages: number;
  hasMore: boolean;
}

// 1. Generic pagination. Page 1 = the first pageSize items.
export function paginate<T>(
  items: T[],
  page: number,
  pageSize: number,
): Page<T> {
  return {
    items: items.slice((page - 1) * pageSize, page * pageSize),
    page,
    totalItems: items.length,
    totalPages: Math.ceil(items.length / pageSize),
    hasMore: page * pageSize < items.length,
  };
}

// 2. Group items by a key, e.g. rooms by district.
export function groupBy<T>(
  items: T[],
  keyOf: (item: T) => string,
): Record<string, T[]> {
  const groups: Record<string, T[]> = {};
  for (const item of items) {
    const key = keyOf(item);
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(item);
  }
  return groups;
}

// 3. Utility types. A draft has no id yet; a patch may contain any subset of fields.
export type RoomDraft = Omit<Room, "id">;
export type RoomPatch = Partial<RoomDraft>;

// Return a NEW room with the patch applied (like copyWith). Don't change the original.
export function applyPatch(room: Room, patch: RoomPatch): Room {
  return { ...room, ...patch };
}

// 4. Return the item with the smallest score, or undefined for an empty list.
export function minBy<T>(
  items: T[],
  score: (item: T) => number,
): T | undefined {
  return items.reduce(
    (min, item) => {
      return min === undefined || score(item) < score(min) ? item : min;
    },
    undefined as T | undefined,
  );
}
