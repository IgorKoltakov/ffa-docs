---
title: Configuration
description: Full reference for ffa.config.ts — server options, entities, and everything in between.
---

The config file is the heart of ffa. It defines your mock API's behavior, data structure, and server settings.

## Overview

```ts
import { defineConfig, entity, string, number, boolean, enumField } from '@koltakov/ffa-core'

export default defineConfig({
  server: {
    port: 3333,
    delay: [100, 400],
    persist: true,
    errorRate: 0,
  },
  entities: {
    User: entity({
      name:      string().fullName(),
      email:     string().email().required(),
      age:       number().int().min(18).max(80),
      isActive:  boolean(),
      role:      enumField(['admin', 'user', 'moderator']),
    }, { count: 20 }),
  },
})
```

## `server` Options

| Option | Type | Default | Description |
|---|---|---|---|
| `port` | `number` | `3333` | Port to listen on |
| `delay` | `number \| [min, max]` | `0` | Artificial response delay in ms. Pass a tuple for a random range. |
| `persist` | `boolean` | `false` | Persist data between restarts using SQLite |
| `errorRate` | `number` | `0` | Probability of a random 500 error (0–1). `0.1` = 10% chance. |

### `delay` examples

```ts
// Fixed 300ms delay
delay: 300

// Random delay between 100ms and 600ms
delay: [100, 600]
```

### `errorRate` example

```ts
// 20% of requests will return a 500 error
errorRate: 0.2
```

## `entities`

Each key in `entities` becomes a resource with a full CRUD API. The key name is auto-pluralized for URL paths.

```ts
entities: {
  Post: entity({ ... }),    // → /api/posts
  Category: entity({ ... }) // → /api/categories
}
```

## `entity(fields, options?)`

The `entity()` function accepts a field map and optional config:

```ts
entity(fields, {
  count: 50,    // number of records to generate (default: 20)
  seeds: [...], // optional static seed records
  meta: {},     // custom meta fields in response
})
```

### `count`

Controls how many fake records are generated on startup:

```ts
Post: entity({ title: string().sentence() }, { count: 100 })
```

### `seeds`

Provide specific records that are always present:

```ts
User: entity({ name: string() }, {
  seeds: [
    { id: 1, name: 'Admin', role: 'admin' },
    { id: 2, name: 'Test User', role: 'user' },
  ]
})
```

## Field Types

| Function | Description |
|---|---|
| `string()` | Generates fake string data |
| `number()` | Generates fake numeric data |
| `boolean()` | Random true/false |
| `uuid()` | Random UUID v4 |
| `datetime()` | Random ISO datetime string |
| `enumField([...])` | Picks randomly from the provided array |
| `object({ ... })` | Nested object |
| `array(type)` | Array of a type |

See the [Field Types reference](/reference/field-types) for full details.

## Config Validation

ffa validates your config on startup and logs warnings for unknown or invalid options. See [Config Validation](/reference/config-validation) for details.

## Next Steps

- [CLI](/guide/cli) — how to run ffa
- [Field Types](/reference/field-types) — all available field generators
