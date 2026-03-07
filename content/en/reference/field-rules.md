---
title: Field Rules
description: Validation and constraint modifiers for ffa field types.
---

Field rules modify the behavior of field types — they control validation on write operations and constrain data generation ranges.

## Available Rules

| Method | Applies To | Description |
|---|---|---|
| `.required()` | all | Field must be present in POST/PUT body |
| `.optional()` | all | Field is optional (this is the default) |
| `.min(n)` | `string`, `number`, `array` | Min length / value / array size |
| `.max(n)` | `string`, `number`, `array` | Max length / value / array size |

## `.required()`

Marks a field as required. ffa will return a `400 Bad Request` if this field is missing in a POST or PUT request.

```ts
name:  string().fullName().required()
email: string().email().required()
price: number().price().required()
```

```bash
# Missing required field → 400
POST /api/users
{ "email": "test@example.com" }
# → 400 { "error": "name is required" }
```

## `.optional()`

Fields are optional by default. `.optional()` is a no-op — it exists for explicit documentation purposes.

```ts
bio:     string().paragraph().optional()
website: string().url().optional()
```

## `.min(n)` and `.max(n)`

### On `number()`

Sets the minimum and maximum numeric value for generation and validation:

```ts
age:   number().int().min(0).max(120)
score: number().min(0).max(1)
```

### On `string()`

Sets the minimum and maximum character length:

```ts
username: string().username().min(3).max(30)
bio:      string().paragraph().max(500)
```

### On `array()`

Sets the minimum and maximum number of array items:

```ts
tags: array(string().word(), { min: 1, max: 10 })
```

> Note: For arrays, min/max are passed as options to `array()`, not chained.

## Combining Rules

Rules can be chained in any order:

```ts
username: string().username().min(3).max(20).required()
rating:   number().min(1).max(5).required()
```

## Validation Behavior

Rules are enforced on:
- **POST** — all `required()` fields must be present
- **PUT** — full replace; all `required()` fields must be present
- **PATCH** — partial update; only provided fields are validated

For generation (fake data), `min`/`max` constrain the generated values. `required`/`optional` have no effect on generation — all fields are always generated.

## Complete Example

```ts
import { defineConfig, entity, string, number, boolean, enumField, array } from '@koltakov/ffa-core'

export default defineConfig({
  entities: {
    User: entity({
      name:     string().fullName().min(2).max(100).required(),
      email:    string().email().required(),
      age:      number().int().min(0).max(150),
      username: string().username().min(3).max(30).required(),
      bio:      string().paragraph().max(1000).optional(),
      score:    number().min(0).max(100),
      role:     enumField(['admin', 'user', 'moderator']).required(),
    }),
  },
})
```
