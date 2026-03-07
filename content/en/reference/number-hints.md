---
title: Number Hints
description: All available hint methods for the number() field type.
---

The `number()` function generates random numeric values. Chain methods to control the output format and range.

## Usage

```ts
import { number } from '@koltakov/ffa-core'

const price = number().price()
const age   = number().int().min(18).max(80)
```

## Methods

### Integer

| Method | Description | Example |
|---|---|---|
| `.int()` | Generates a whole number | `42` |

Without `.int()`, the value is a floating-point number.

### Presets

| Method | Description | Example |
|---|---|---|
| `.price()` | Realistic price with 2 decimal places | `49.99` |
| `.age()` | Shorthand for `int().min(1).max(100)` | `34` |

### Range

| Method | Description |
|---|---|
| `.min(n)` | Sets the minimum value (inclusive) |
| `.max(n)` | Sets the maximum value (inclusive) |

```ts
// Random integer from 1 to 10
number().int().min(1).max(10)

// Random float from 0.0 to 5.0
number().min(0).max(5)

// Rating (0.0–5.0, one decimal)
number().min(0).max(5)
```

## Default (no hint)

`number()` without hints generates a float between 0 and 1:

```ts
const ratio = number()  // 0.7341...
```

## Chaining with Field Rules

```ts
const score = number().int().min(0).max(100).required()
```

## Complete Example

```ts
import { defineConfig, entity, number } from '@koltakov/ffa-core'

export default defineConfig({
  entities: {
    Product: entity({
      price:     number().price().required(),
      quantity:  number().int().min(0).max(999),
      rating:    number().min(0).max(5),
      discount:  number().int().min(0).max(90),
      weight:    number().min(0.1).max(50),
    }),
  },
})
```
