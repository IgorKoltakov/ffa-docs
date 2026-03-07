---
title: Getting Started
description: Get a full mock REST API running in under a minute with ffa.
---

## Requirements

- **Node.js** v18 or later
- npm, yarn, or pnpm

## Quick Start

The fastest way to get started is with the `init` command, which creates a project structure and config file for you:

```bash
npx @koltakov/ffa-core init
```

Or install as a dev dependency in an existing project:

```bash
npm install -D @koltakov/ffa-core
```

## Create Your Config

After init, you'll have an `ffa.config.ts` in your project root. Here's a minimal example:

```ts
import { defineConfig, entity, string, number, enumField } from '@koltakov/ffa-core'

export default defineConfig({
  server: {
    port: 3333,
  },
  entities: {
    User: entity({
      name:  string().fullName(),
      email: string().email(),
      role:  enumField(['admin', 'user']),
    }),
  },
})
```

## Start the Server

```bash
npx ffa dev
```

You'll see:

```
FFA dev server v0.16.0 started on :3333
  → REST API:  http://localhost:3333/api
  → Swagger:   http://localhost:3333/__swagger
  → Health:    http://localhost:3333/__health
```

## Make Your First Request

```bash
# List all users
curl http://localhost:3333/api/users

# Get a single user
curl http://localhost:3333/api/users/1

# Create a user
curl -X POST http://localhost:3333/api/users \
  -H 'Content-Type: application/json' \
  -d '{"name": "Alice", "email": "alice@example.com", "role": "admin"}'
```

## Explore with Swagger UI

Open [http://localhost:3333/__swagger](http://localhost:3333/__swagger) in your browser to see an interactive Swagger UI with all your generated endpoints.

## Next Steps

- [Installation](/guide/installation) — all install options and project structure
- [Configuration](/guide/configuration) — full config reference
- [CLI](/guide/cli) — all available commands
