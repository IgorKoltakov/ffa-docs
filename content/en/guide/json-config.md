---
title: JSON Config
description: Use a plain JSON file instead of TypeScript for your ffa config.
---

If your project doesn't use TypeScript, or you prefer a simpler setup, ffa supports JSON-based configuration.

## `ffa.config.json`

Create `ffa.config.json` in your project root:

```json
{
  "server": {
    "port": 3333,
    "delay": [100, 400],
    "persist": false
  },
  "entities": {
    "User": {
      "fields": {
        "name":  { "type": "string", "hint": "fullName" },
        "email": { "type": "string", "hint": "email", "required": true },
        "age":   { "type": "number", "int": true, "min": 18, "max": 80 },
        "role":  { "type": "enum",   "values": ["admin", "user"] }
      },
      "count": 20
    }
  }
}
```

## Run with JSON Config

ffa auto-detects `ffa.config.json` if no TypeScript config is found:

```bash
npx ffa dev
```

Or specify explicitly:

```bash
npx ffa dev --config ffa.config.json
```

## Field Type Syntax in JSON

### String

```json
{ "type": "string", "hint": "email" }
{ "type": "string", "hint": "fullName" }
{ "type": "string", "hint": "sentence" }
```

Available `hint` values: `fullName`, `firstName`, `lastName`, `email`, `url`, `username`, `word`, `sentence`, `paragraph`, `phone`, `zip`, `city`, `country`, `address`, `company`.

### Number

```json
{ "type": "number", "int": true }
{ "type": "number", "hint": "price" }
{ "type": "number", "int": true, "min": 1, "max": 100 }
```

### Boolean

```json
{ "type": "boolean" }
```

### UUID

```json
{ "type": "uuid" }
```

### Datetime

```json
{ "type": "datetime" }
```

### Enum

```json
{ "type": "enum", "values": ["draft", "published", "archived"] }
```

## Field Rules in JSON

Add `"required": true` to any field:

```json
{
  "email": { "type": "string", "hint": "email", "required": true }
}
```

## Seed Data in JSON

```json
{
  "entities": {
    "User": {
      "fields": { "name": { "type": "string", "hint": "fullName" } },
      "count": 10,
      "seeds": [
        { "id": 1, "name": "Admin User", "role": "admin" }
      ]
    }
  }
}
```

## Limitations

JSON config does not support:
- Complex conditional logic
- Custom field generators
- TypeScript type safety

For advanced use cases, use the TypeScript config (`ffa.config.ts`).

## Next Steps

- [Configuration](/guide/configuration) — full TypeScript config reference
- [Field Types](/reference/field-types) — all available field types
