---
title: Installation
description: All ways to install and set up ffa in your project.
---

## Via npm init (recommended)

The `init` command scaffolds everything for you — config file, TypeScript types, and a dev script:

```bash
npx @koltakov/ffa-core init
```

This creates:

```
my-project/
├── ffa.config.ts        ← your API config
└── package.json         ← adds "ffa:dev" script
```

## Manual Install

Add ffa as a dev dependency:

```bash
# npm
npm install -D @koltakov/ffa-core

# yarn
yarn add -D @koltakov/ffa-core

# pnpm
pnpm add -D @koltakov/ffa-core
```

Then create `ffa.config.ts` manually:

```ts
import { defineConfig } from '@koltakov/ffa-core'

export default defineConfig({
  server: { port: 3333 },
  entities: {},
})
```

## Add a Script

Add a convenient script to your `package.json`:

```json
{
  "scripts": {
    "ffa:dev": "ffa dev"
  }
}
```

Then run:

```bash
npm run ffa:dev
```

## TypeScript Support

ffa is written in TypeScript and ships with full type definitions. No additional `@types` packages needed.

If your project uses `"type": "module"` in `package.json`, the config file works as-is. For CommonJS projects, you can also use `ffa.config.js`:

```js
const { defineConfig } = require('@koltakov/ffa-core')

module.exports = defineConfig({
  server: { port: 3333 },
  entities: {},
})
```

## Verify Installation

```bash
npx ffa --version
# 0.16.0
```

## Next Steps

- [Configuration](/guide/configuration) — configure server options and entities
- [CLI](/guide/cli) — all available commands
