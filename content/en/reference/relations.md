---
title: Relations
description: Define relationships between entities with belongsTo and hasMany.
---

ffa supports basic entity relationships. You can link records together with `belongsTo` and include related data in responses using the `include` query parameter.

## `belongsTo`

Defines a many-to-one relationship. Adds a foreign key field to the entity.

```ts
import { defineConfig, entity, string, number, belongsTo } from '@koltakov/ffa-core'

export default defineConfig({
  entities: {
    Category: entity({
      name: string().word().required(),
    }),
    Post: entity({
      title:      string().sentence().required(),
      category:   belongsTo('Category'),  // adds categoryId field
    }),
  },
})
```

This generates a `categoryId` field on each `Post` that references an existing `Category` record.

## `hasMany`

Defines a one-to-many relationship. Used on the "parent" side for documentation purposes — ffa uses it to build `include` queries.

```ts
export default defineConfig({
  entities: {
    User: entity({
      name:     string().fullName().required(),
      comments: hasMany('Comment'),
    }),
    Comment: entity({
      body:   string().sentence().required(),
      user:   belongsTo('User'),
    }),
  },
})
```

## `include` Query Parameter

Use `?include=relation` to embed related data in the response.

### Include a belongsTo relation

```bash
# Get posts with their category embedded
GET /api/posts?include=category
```

```json
{
  "data": [
    {
      "id": 1,
      "title": "Hello World",
      "categoryId": 3,
      "category": { "id": 3, "name": "tech" }
    }
  ]
}
```

### Include a hasMany relation

```bash
# Get users with their comments embedded
GET /api/users?include=comments
```

```json
{
  "data": [
    {
      "id": 1,
      "name": "Jane Smith",
      "comments": [
        { "id": 5, "body": "Great post!", "userId": 1 }
      ]
    }
  ]
}
```

### Include multiple relations

```bash
GET /api/posts?include=category,author
```

## Complete Example

```ts
import { defineConfig, entity, string, enumField, belongsTo, hasMany } from '@koltakov/ffa-core'

export default defineConfig({
  entities: {
    User: entity({
      name:  string().fullName().required(),
      email: string().email().required(),
      posts: hasMany('Post'),
    }),
    Post: entity({
      title:  string().sentence().required(),
      body:   string().paragraph(),
      status: enumField(['draft', 'published']),
      author: belongsTo('User'),
    }, { count: 50 }),
  },
})
```

## Notes

- Relations are resolved lazily — only when `?include=` is specified
- Circular includes are not supported
- The foreign key is always `{relationName}Id` (camelCase)
