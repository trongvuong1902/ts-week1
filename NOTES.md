# Dart → TypeScript cheat sheet (my notes)

> Source: TypeScript Handbook — Everyday Types, Narrowing, Generics. Write each row in your own words, with a tiny example.

## [Everyday Types](<[text](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)>)

| Dart                    | TypeScript              | Note                                         |
| ----------------------- | ----------------------- | -------------------------------------------- |
| `String`                | `string`                | represents string values like "Hello, world" |
| `num` (`int`, `double`) | `number` (int or float) |                                              |
| `bool`                  | `boolean`               | true/false                                   |
| `List<T>`               | `T[] or Array<T>`       | T is generic or any type                     |

`any`
TypeScript also has a special type, `any`, that you can use whenever you don’t want a particular value to cause typechecking errors.

noImplicitAny: any isn't type-checked. Use compiler flag to flag any implicit any as an error.

### Functions

```ts
// return type annotations
function name(input: string): string {
  return input;
}
```

Promise return

```ts
async function getFavoriteNumber(): Promise<number> {
  return 26;
}
```

Annonymous functions

```ts
names.forEach(function (s) {
  console.log(s.toUpperCase());
});

// Contextual typing also applies to arrow functions
names.forEach((s) => {
  console.log(s.toUpperCase());
});
```

### Object Types

the most common sort of type is an object type. To define an object type, list its properties and their types.

```ts
function printCoord(pt: { x: number; y: number }) {
  console.log("The coordinate's x value is " + pt.x);
  console.log("The coordinate's y value is " + pt.y);
}
printCoord({ x: 3, y: 7 });
```

#### Optional Properties

Object types can also specify that some or all of their properties are optional. add a ? after property name:
when you read from an optional property, you’ll have to check for undefined before using it.

### Union Types

combine type
Define: A union type is a type formed from two or more other types, representing values that may be any one of those types.

```ts
function printId(id: number | string) {
  console.log("Your ID is: " + id);
}
```

Narrow type by
typeof x === string | number | boolean
Array.isArray(x)

If every member in a union has a property in common, you can use that property without narrowing:

```ts
// Return type is inferred as number[] | string
function getFirstThree(x: number[] | string) {
  return x.slice(0, 3);
}
```

## [Type Aliases](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-aliases)

use a type alias to give a name to any type at all
type alias can name a union type
type cannot be re-opened to add new properties

```ts
type ID = number | string;
```

## Interfaces

like Type aliases
different: interface could be always extendable

<table>
<tr><th>Interface</th><th>Type</th></tr>
<tr>
<td>

Extending an interface

```ts
interface Animal {
  name: string;
}

interface Bear extends Animal {
  honey: boolean;
}

const bear = getBear();
bear.name;
bear.honey;
```

</td>
<td>

Extending a type via intersections

```ts
type Animal = {
  name: string;
};

type Bear = Animal & {
  honey: boolean;
};

const bear = getBear();
bear.name;
bear.honey;
```

</td>
</tr>
<tr>
<td>

Adding new fields to an existing interface

```ts
interface Window {
  title: string;
}

interface Window {
  ts: TypeScriptAPI;
}

const src = 'const a = "Hello World"';
window.ts.transpileModule(src, {});
```

</td>
<td>

A type cannot be changed after being created

```ts
type Window = {
  title: string;
};

type Window = {
  ts: TypeScriptAPI;
};

// Error: Duplicate identifier 'Window'.
```

</td>
</tr>
</table>

## Type Assertions

```ts
const myCanvas = document.getElementById("main_canvas") as HTMLCanvasElement;
```

## Literal Types

You want variable just have specific types value

```ts
let x: "hello" = "hello";
// OK
x = "hello";
// ...
x = "howdy";
```

## Narrowing

| Dart | TypeScript | Note |
| ---- | ---------- | ---- |
|      |            |      |
|      |            |      |
|      |            |      |

## Generics

| Dart | TypeScript | Note |
| ---- | ---------- | ---- |
|      | `typeof`   |      |
|      |            |      |
|      |            |      |

## Gotchas (things that surprised me)

- typeof compare to "string", "number", "boolean" and ... in string value
