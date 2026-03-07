---
title: Seed Data
description: Provide static records that are always present in your mock API.
---

Seed data lets you define specific records that are always present when ffa starts, regardless of the randomly generated data.

## Usage

Pass a `seeds` array as the second argument to `entity()`:

```ts
import { defineConfig, entity, string, enumField } from '@koltakov/ffa-core'

export default defineConfig({
  entities: {
    User: entity({
      name:  string().fullName(),
      email: string().email(),
      role:  enumField(['admin', 'user']),
    }, {
      count: 20,
      seeds: [
        { id: 1, name: 'Admin User',  email: 'admin@example.com',  role: 'admin' },
        { id: 2, name: 'Test User',   email: 'test@example.com',   role: 'user' },
      ],
    }),
  },
})
```

The `seeds` records are always created first, then the remaining random records fill up to `count` total.

## Seed ID Assignment

If you specify an `id` in a seed record, that ID is used as-is. If you omit `id`, ffa assigns one automatically.

```ts
seeds: [
  { id: 1, name: 'Admin' },       // ID = 1
  { name: 'Test User' },          // ID assigned automatically
]
```

## Partial Seeds

Seeds don't need all fields — missing fields get generated:

```ts
seeds: [
  { id: 1, role: 'admin' },  // name and email are still generated
]
```

## Seeds Without Random Records

Set `count: 0` to use only seed records:

```ts
Category: entity({
  name:  string().word(),
  slug:  string().word(),
}, {
  count: 0,
  seeds: [
    { id: 1, name: 'Technology', slug: 'tech' },
    { id: 2, name: 'Design',     slug: 'design' },
    { id: 3, name: 'Business',   slug: 'business' },
  ],
})
```

## Seeds and Persistence

When `persist: true`, seeds are only inserted on first run (or if the database is empty). Subsequent restarts preserve any changes made via the API.

To reset to seeds, delete the SQLite database file (`.ffa.db` by default) and restart.

## Complete Example

```ts
import { defineConfig, entity, string, number, enumField, belongsTo } from '@koltakov/ffa-core'

export default defineConfig({
  entities: {
    Category: entity({
      name: string().word(),
      icon: string().word(),
    }, {
      count: 0,
      seeds: [
        { id: 1, name: 'JavaScript', icon: 'js' },
        { id: 2, name: 'TypeScript', icon: 'ts' },
        { id: 3, name: 'CSS',        icon: 'css' },
      ],
    }),
    Post: entity({
      title:      string().sentence().required(),
      body:       string().paragraph(),
      views:      number().int().min(0).max(10000),
      status:     enumField(['draft', 'published']),
      category:   belongsTo('Category'),
    }, {
      count: 30,
      seeds: [
        { id: 1, title: 'Welcome to ffa', status: 'published', categoryId: 1 },
      ],
    }),
  },
})
```
