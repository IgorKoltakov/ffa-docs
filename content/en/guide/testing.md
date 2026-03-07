---
title: Testing
description: Use ffa as a reliable mock backend in your test suites.
---

ffa is ideal for testing frontend apps that depend on a REST API. Since you control the data and behavior, tests become predictable and fast.

## Starting ffa in Tests

### Jest / Vitest — globalSetup

Start ffa as a background process before your tests:

```ts
// vitest.globalSetup.ts
import { exec } from 'child_process'
import { promisify } from 'util'

const execAsync = promisify(exec)

export async function setup() {
  await execAsync('npx ffa dev --port 3334')
  // Wait for server to be ready
  await waitForServer('http://localhost:3334/__health')
}

async function waitForServer(url: string, retries = 20) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url)
      if (res.ok) return
    } catch {}
    await new Promise(r => setTimeout(r, 200))
  }
  throw new Error('ffa server did not start in time')
}
```

```ts
// vitest.config.ts
export default {
  test: {
    globalSetup: './vitest.globalSetup.ts',
  },
}
```

### Playwright — globalSetup

```ts
// playwright.config.ts
export default defineConfig({
  globalSetup: './global-setup.ts',
})
```

```ts
// global-setup.ts
import { spawn } from 'child_process'

export default async function globalSetup() {
  const ffa = spawn('npx', ['ffa', 'dev', '--port', '3334'], { stdio: 'ignore' })
  // Wait for ready signal
  await fetch('http://localhost:3334/__health').catch(() => {})
  return () => ffa.kill()
}
```

## Test Config

Use a dedicated config file for tests with predictable seed data:

```ts
// ffa.test.config.ts
import { defineConfig, entity, string, enumField } from '@koltakov/ffa-core'

export default defineConfig({
  server: {
    port: 3334,
    delay: 0,        // no delay in tests
    persist: false,  // fresh data on each run
  },
  entities: {
    User: entity({
      name:  string().fullName(),
      email: string().email(),
      role:  enumField(['admin', 'user']),
    }, {
      count: 5,
      seeds: [
        { id: 1, name: 'Test Admin', email: 'admin@test.com', role: 'admin' },
        { id: 2, name: 'Test User',  email: 'user@test.com',  role: 'user' },
      ],
    }),
  },
})
```

Run with:

```bash
npx ffa dev --config ffa.test.config.ts --port 3334
```

## Using errorRate for Resilience Tests

Test how your app handles API errors:

```ts
// ffa.error.config.ts
export default defineConfig({
  server: {
    port: 3335,
    errorRate: 0.5, // 50% error rate
  },
  entities: { ... },
})
```

## Health Check Endpoint

Before running assertions, verify the server is up:

```ts
const health = await fetch('http://localhost:3334/__health')
const { status, uptime } = await health.json()
// { status: 'ok', uptime: 12.4 }
```

## Example: Vitest Integration Test

```ts
import { describe, it, expect, beforeAll } from 'vitest'

const BASE = 'http://localhost:3334/api'

describe('User API', () => {
  it('returns a list of users', async () => {
    const res = await fetch(`${BASE}/users`)
    const { data, meta } = await res.json()
    expect(res.status).toBe(200)
    expect(Array.isArray(data)).toBe(true)
    expect(meta.total).toBeGreaterThan(0)
  })

  it('creates a new user', async () => {
    const res = await fetch(`${BASE}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'New User', email: 'new@test.com' }),
    })
    const { data } = await res.json()
    expect(res.status).toBe(201)
    expect(data.name).toBe('New User')
  })
})
```

## Next Steps

- [Error Simulation](/reference/error-simulation) — `errorRate` reference
- [Seed Data](/reference/seed-data) — static seed records
- [Query Params](/reference/query-params) — filtering and pagination
