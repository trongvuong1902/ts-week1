# TypeScript practice: from Flutter/Swift to TypeScript

Short TypeScript exercises I wrote while adding TypeScript to my mobile stack (Flutter / Swift).
They use data from a rental-property app (rooms, invoices, Vietnamese citizen ID card scans), the domain I've built production mobile apps for.

Every function has unit tests. **19/19 pass.**

## What's inside

| File             | Topic                                                    | Examples                                                                                              |
| ---------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `01-basics.ts`   | Types, interfaces, optional fields, `null` handling      | `formatVnd`, `affordableRooms`, `pricePerM2` (returns `number \| null`)                               |
| `02-unions.ts`   | Union types, narrowing, **discriminated unions**         | `parseCccdQr`: parses a CCCD (citizen ID) QR string into `{ ok: true, info } \| { ok: false, error }` |
| `03-generics.ts` | Generics and utility types (`Partial`, `Omit`, `Record`) | `paginate<T>`, `groupBy<T>`, `minBy<T>`, immutable `applyPatch`                                       |
| `04-async.ts`    | `async/await`, `Promise.all`, error handling             | parallel `loadRooms`, `withTimeout<T>`, `retry<T>` with attempts                                      |
| `NOTES.md`       | My Dart → TypeScript cheat sheet                         |                                                                                                       |

## Run it

Requires **Node 24+**, which runs `.ts` files directly (no build step).

```bash
npm install
npm test            # Node's built-in test runner: 19 tests
npm run typecheck   # tsc --noEmit, strict mode
```

## Setup

- TypeScript in `strict` mode, `module: nodenext`, `verbatimModuleSyntax`
- Tests: `node:test` + `node:assert/strict` (no Jest needed)
- ESLint (typescript-eslint) + Prettier: installed, config coming next

## Next

These exercises lead into **RentDesk**: a React Native + NestJS + React rental-management app.
