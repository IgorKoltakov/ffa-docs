---
title: Persistence
description: Keep your mock data between server restarts with SQLite persistence.
---

By default, ffa generates fresh data every time it starts. Enable persistence to save all data to SQLite so your changes survive restarts.

## Enable Persistence

```ts
import { defineConfig } from '@koltakov/ffa-core'

export default defineConfig({
  server: {
    port: 3333,
    persist: true,
  },
  entities: { ... },
})
```

## How It Works

When `persist: true`:
1. On first start, ffa generates all entities and saves them to `.ffa.db` (SQLite)
2. On subsequent starts, ffa loads data from the database instead of regenerating
3. All writes (POST, PUT, PATCH, DELETE) are immediately persisted
4. Data survives process restarts, crashes, and system reboots

## Database File

The database is stored as `.ffa.db` in your project root:

```
my-project/
├── ffa.config.ts
├── .ffa.db          ← SQLite database
└── package.json
```

> Add `.ffa.db` to your `.gitignore` to avoid committing test data.

## Resetting Data

To reset all data back to freshly generated values, delete the database file:

```bash
rm .ffa.db
npx ffa dev
```

Or use the `--no-persist` flag to run a single session without persistence:

```bash
npx ffa dev --no-persist
```

## Custom Database Path

Specify a custom path with `dbPath`:

```ts
server: {
  persist: true,
  dbPath: './data/mock.db',
}
```

## Seeds and Persistence

Seed records (defined via `seeds: [...]` in `entity()`) are only inserted on the first run when the database is empty. After that, they're treated like any other record and can be modified via the API.

To restore seeds, delete the database and restart.

## Use Cases

- **Team development** — share a populated database file with your team
- **Demo environment** — persistent demo data that survives server restarts
- **Complex testing scenarios** — build up a specific data state over multiple requests

## Performance

SQLite is very fast for the data volumes typical in mock APIs. Persistence adds negligible overhead to request handling.

## Notes

- Requires `better-sqlite3` to be installed (included with `@koltakov/ffa-core`)
- The database schema is auto-managed by ffa — don't edit it manually
- When you add new entities to your config, they're added to the existing database on next start
