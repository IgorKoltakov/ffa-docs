---
title: CLI
description: All ffa command-line commands and flags.
---

ffa provides a simple CLI to manage your mock API server.

## Commands

| Command | Description |
|---|---|
| `ffa dev` | Start the mock API dev server |
| `ffa init` | Scaffold an ffa project in the current directory |
| `ffa inspect` | Print a summary of your current config |
| `ffa --version` | Show the installed version |
| `ffa --help` | Show help |

## `ffa dev`

Starts the mock API server using your `ffa.config.ts`.

```bash
npx ffa dev
```

**Flags:**

| Flag | Default | Description |
|---|---|---|
| `--port, -p` | `3333` | Override the port from config |
| `--config, -c` | `ffa.config.ts` | Path to a custom config file |
| `--no-persist` | — | Disable persistence even if `persist: true` in config |

**Examples:**

```bash
# Start on port 4000
npx ffa dev --port 4000

# Use a custom config file
npx ffa dev --config ./mock/api.config.ts
```

**Output:**

```
FFA dev server v0.16.0 started on :3333
  → REST API:  http://localhost:3333/api
  → Swagger:   http://localhost:3333/__swagger
  → Health:    http://localhost:3333/__health

Entities loaded:
  User      20 records  /api/users
  Post      50 records  /api/posts
  Comment   30 records  /api/comments
```

## `ffa init`

Scaffolds a new ffa project in the current directory.

```bash
npx @koltakov/ffa-core init
```

Creates:
- `ffa.config.ts` — starter config with example entities
- Adds `"ffa:dev": "ffa dev"` to your `package.json` scripts

## `ffa inspect`

Prints a human-readable summary of your config — all entities, field counts, and generated endpoint URLs.

```bash
npx ffa inspect
```

**Output:**

```
ffa v0.16.0 — Config: ffa.config.ts

Server
  Port:       3333
  Delay:      100–400ms
  Persist:    enabled
  Error rate: 0%

Entities (3)
  ┌──────────┬────────┬────────────────────────────────────────────┐
  │ Entity   │ Count  │ Endpoints                                  │
  ├──────────┼────────┼────────────────────────────────────────────┤
  │ User     │ 20     │ GET POST /api/users                        │
  │          │        │ GET PUT PATCH DELETE /api/users/:id        │
  ├──────────┼────────┼────────────────────────────────────────────┤
  │ Post     │ 50     │ GET POST /api/posts                        │
  │          │        │ GET PUT PATCH DELETE /api/posts/:id        │
  └──────────┴────────┴────────────────────────────────────────────┘
```

## Running via package.json

Add to `package.json`:

```json
{
  "scripts": {
    "ffa:dev": "ffa dev",
    "ffa:dev:4000": "ffa dev --port 4000"
  }
}
```

Then:

```bash
npm run ffa:dev
```

## Next Steps

- [Configuration](/guide/configuration) — configure your entities
- [JSON Config](/guide/json-config) — use JSON instead of TypeScript
