---
title: Enum Field
description: Generate random values from a fixed set of options with enumField().
---

`enumField()` picks a random value from the array you provide. It's perfect for status fields, categories, roles, and any field with a known set of possible values.

## Usage

```ts
import { enumField } from '@koltakov/ffa-core'

const status = enumField(['draft', 'published', 'archived'])
const role   = enumField(['admin', 'user', 'moderator'])
```

## Syntax

```ts
enumField(values: string[])
```

| Parameter | Type | Description |
|---|---|---|
| `values` | `string[]` | Array of possible values. One is chosen randomly per record. |

## Behavior

Each record gets an independently random pick. With 3 values and 100 records, you'll get roughly equal distribution across all three values.

```ts
// These are all valid
enumField(['active', 'inactive'])
enumField(['low', 'medium', 'high', 'critical'])
enumField(['pending', 'processing', 'shipped', 'delivered', 'cancelled'])
```

## With Field Rules

```ts
// Required enum — must be provided on POST/PUT
const status = enumField(['active', 'inactive']).required()
```

## Complete Example

```ts
import { defineConfig, entity, string, enumField } from '@koltakov/ffa-core'

export default defineConfig({
  entities: {
    Task: entity({
      title:    string().sentence().required(),
      status:   enumField(['todo', 'in_progress', 'done', 'cancelled']),
      priority: enumField(['low', 'medium', 'high']),
      type:     enumField(['bug', 'feature', 'improvement']).required(),
    }),
  },
})
```

## TypeScript Note

To get strong typing for enum values in your frontend, use TypeScript's `as const`:

```ts
const STATUSES = ['draft', 'published', 'archived'] as const
type Status = typeof STATUSES[number]

// In your ffa config:
status: enumField([...STATUSES])
```
