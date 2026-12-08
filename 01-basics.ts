// DAY 1: types, interfaces, null safety
// Replace each `throw new Error("TODO")` with your code, then run: npm run day1
//
// Dart → TypeScript
//   class Room { final String id; ... }   →  interface Room { id: string; ... }
//   String? ownerNote                      →  ownerNote?: string   (value is undefined when missing)
//   List<String>                           →  string[]
//   int / double                           →  number (only one number type)
//   ?? and ?.                              →  the same: ?? and ?.
//   list.where(...).toList()               →  array.filter(...)
//   list.map(...).toList()                 →  array.map(...)
//   list.fold(0, (sum, x) => ...)          →  array.reduce((sum, x) => ..., 0)

export interface Room {
  id: string;
  title: string;
  priceVnd: number;
  areaM2: number;
  tags: string[];
  ownerNote?: string;
}

// 1. Rooms priced at or under maxPrice, cheapest first.
//    Don't change the input array (hint: copy it with [...rooms] before .sort()).
export function affordableRooms(rooms: Room[], maxPrice: number): Room[] {
  return [...rooms]
    .filter((r) => r.priceVnd <= maxPrice)
    .sort((a, b) => a.priceVnd - b.priceVnd);
}

// 2. Format a price as Vietnamese currency, e.g. 3500000 → "3.500.000 ₫"
//    Hint: new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" })
export function formatVnd(amount: number): string {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(amount);
}

// 3. The owner's note, or "No note" when it is missing or empty.
//    Careful: ?? only catches null/undefined, not "" (same as Dart).
export function noteOrDefault(room: Room): string {
  return room.ownerNote && room.ownerNote.trim() !== ""
    ? room.ownerNote
    : "No note";
}

// 4. Total monthly rent of all rooms that have the given tag. Use reduce.
export function totalRentWithTag(rooms: Room[], tag: string): number {
  return [...rooms]
    .filter((r) => r.tags.includes(tag))
    .reduce((sum, r) => sum + r.priceVnd, 0);
}

// 5. Price per m², rounded to the nearest 1,000 VND. Return null if areaM2 is 0.
export function pricePerM2(room: Room): number | null {
  return room.areaM2 === 0
    ? null
    : Math.round(room.priceVnd / room.areaM2 / 1000) * 1000;
}
