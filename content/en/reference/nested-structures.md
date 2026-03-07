---
title: Nested Structures
description: Create nested objects and arrays in your entity fields.
---

ffa supports nested data structures via `object()` and `array()`.

## `object(fields)`

Creates a nested object with its own field definitions.

```ts
import { object, string, number } from '@koltakov/ffa-core'

const address = object({
  street: string().address(),
  city:   string().city(),
  state:  string().word(),
  zip:    string().zip(),
})
```

Generated output:
```json
{
  "street": "123 Maple Ave",
  "city": "Austin",
  "state": "texas",
  "zip": "78701"
}
```

### Nested objects within objects

```ts
const profile = object({
  bio:     string().paragraph(),
  address: object({
    city:    string().city(),
    country: string().country(),
  }),
  social: object({
    twitter: string().username(),
    github:  string().username(),
  }),
})
```

## `array(type, options?)`

Generates an array of values using the provided field type.

```ts
import { array, string, number, enumField } from '@koltakov/ffa-core'

const tags    = array(string().word())
const scores  = array(number().int().min(0).max(100))
const roles   = array(enumField(['reader', 'editor', 'admin']))
```

### Options

| Option | Type | Default | Description |
|---|---|---|---|
| `min` | `number` | `1` | Minimum array length |
| `max` | `number` | `5` | Maximum array length |

```ts
// Always exactly 3 items
const triple = array(string().word(), { min: 3, max: 3 })

// 0 to 10 items
const optional = array(string().word(), { min: 0, max: 10 })
```

### Array of objects

```ts
const images = array(object({
  url:  string().url(),
  alt:  string().word(),
  size: number().int().min(100).max(2000),
}), { min: 1, max: 4 })
```

## Complete Example

```ts
import { defineConfig, entity, string, number, boolean, array, object, enumField } from '@koltakov/ffa-core'

export default defineConfig({
  entities: {
    Product: entity({
      name:        string().word().required(),
      price:       number().price(),
      tags:        array(string().word(), { min: 1, max: 5 }),
      images:      array(object({
        url:    string().url(),
        width:  number().int().min(200).max(2000),
        height: number().int().min(200).max(2000),
      }), { min: 1, max: 3 }),
      attributes: object({
        color:    enumField(['red', 'blue', 'green', 'black']),
        material: string().word(),
        weight:   number().min(0.1).max(10),
      }),
      variants: array(object({
        sku:   string().uuid(),
        size:  enumField(['S', 'M', 'L', 'XL']),
        stock: number().int().min(0).max(100),
      })),
    }),
  },
})
```

## Notes

- Nested objects are stored as JSON in the database when `persist: true` is enabled
- Arrays inside nested objects are fully supported
- Depth is practically unlimited, but keep it reasonable for performance
