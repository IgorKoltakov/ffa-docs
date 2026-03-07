---
title: String Hints
description: All available hint methods for the string() field type.
---

The `string()` function generates random text. Chain hint methods to get a specific format.

## Usage

```ts
import { string } from '@koltakov/ffa-core'

const field = string().email()
```

## All Methods

### Personal

| Method | Example Output |
|---|---|
| `.fullName()` | `"Jane Smith"` |
| `.firstName()` | `"Jane"` |
| `.lastName()` | `"Smith"` |
| `.username()` | `"jane_smith42"` |

### Contact

| Method | Example Output |
|---|---|
| `.email()` | `"jane.smith@example.com"` |
| `.phone()` | `"+1-555-867-5309"` |
| `.url()` | `"https://example.com/path"` |

### Text

| Method | Example Output |
|---|---|
| `.word()` | `"lorem"` |
| `.sentence()` | `"The quick brown fox jumps."` |
| `.paragraph()` | `"Lorem ipsum dolor sit amet..."` |

### Location

| Method | Example Output |
|---|---|
| `.city()` | `"Austin"` |
| `.country()` | `"United States"` |
| `.zip()` | `"78701"` |
| `.address()` | `"123 Main Street"` |

### Business

| Method | Example Output |
|---|---|
| `.company()` | `"Acme Corp"` |

### Identifiers

| Method | Example Output |
|---|---|
| `.uuid()` | `"a3f2c1d4-8e5b-..."` |

> Note: Using `string().uuid()` is equivalent to using the top-level `uuid()` function.

## Default (no hint)

Calling `string()` without a hint generates a random word:

```ts
const tag = string()  // "ipsum"
```

## Chaining with Field Rules

Hints can be chained with [field rules](/reference/field-rules):

```ts
const email = string().email().required()
const name  = string().fullName().min(2).max(100)
```

## Complete Example

```ts
import { defineConfig, entity, string } from '@koltakov/ffa-core'

export default defineConfig({
  entities: {
    Contact: entity({
      firstName:  string().firstName().required(),
      lastName:   string().lastName().required(),
      email:      string().email().required(),
      phone:      string().phone(),
      website:    string().url(),
      company:    string().company(),
      address:    string().address(),
      city:       string().city(),
      country:    string().country(),
      postalCode: string().zip(),
      bio:        string().paragraph(),
    }),
  },
})
```
