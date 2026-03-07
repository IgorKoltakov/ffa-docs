---
title: Config Validation
description: ffa validates your config on startup and warns about potential issues.
---

ffa validates your `ffa.config.ts` (or `.json`) at startup and logs warnings for common mistakes. This helps catch typos and misconfigurations early.

## Startup Warnings

When ffa starts, it checks your config and prints warnings if:

- An unknown `server` option is used
- A field type is missing or invalid
- `errorRate` is outside the 0–1 range
- `delay` has a `min` greater than `max`
- An entity has no fields
- A `belongsTo` references an entity that doesn't exist
- `count` is negative

Example startup output with warnings:

```
FFA dev server v0.16.0 started on :3333

Warnings:
  [config] Unknown server option: "timout" (did you mean "timeout"?)
  [entity:Post] belongsTo references unknown entity "Author" — did you mean "User"?
  [entity:Category] count is 0 with no seeds — entity will be empty
```

## Common Mistakes

### Typo in server option

```ts
// Wrong
server: { timout: 500 }

// Correct
server: { delay: 500 }
```

### Invalid errorRate

```ts
// Wrong — must be 0–1
server: { errorRate: 10 }

// Correct
server: { errorRate: 0.1 }
```

### Invalid delay range

```ts
// Wrong — min > max
server: { delay: [500, 100] }

// Correct
server: { delay: [100, 500] }
```

### Missing entity reference

```ts
// Wrong — "Author" doesn't exist in entities
Post: entity({
  author: belongsTo('Author'),  // warning: unknown entity
})

// Correct — use the actual entity name
Post: entity({
  author: belongsTo('User'),
})
```

### Empty entity

```ts
// Warning — entity has no fields, all records will only have id
EmptyEntity: entity({})
```

## Strict Mode

Set `strict: true` in your config to turn warnings into errors:

```ts
export default defineConfig({
  server: {
    strict: true,  // config errors will throw instead of warn
  },
  entities: { ... },
})
```

In strict mode, ffa will refuse to start if any config issue is detected.

## TypeScript Type Safety

When using `ffa.config.ts`, TypeScript catches most config errors at compile time before runtime. All exported functions (`defineConfig`, `entity`, `string`, etc.) are fully typed.

```ts
// TypeScript error at compile time
defineConfig({
  server: {
    timout: 500,  // TS: Object literal may only specify known properties
  },
})
```

This is the primary reason to use TypeScript config over JSON config.
