---
title: Custom Meta
description: Add custom fields to the meta object in list responses.
---

By default, list responses include `total`, `page`, `limit`, and `pages` in the `meta` object. You can extend this with custom fields using the `meta` option in `entity()`.

## Usage

```ts
import { defineConfig, entity, string, number } from '@koltakov/ffa-core'

export default defineConfig({
  entities: {
    Product: entity({
      name:  string().word(),
      price: number().price(),
    }, {
      count: 50,
      meta: {
        currency: 'USD',
        version: 'v1',
      },
    }),
  },
})
```

List response:

```json
{
  "data": [ ... ],
  "meta": {
    "total": 50,
    "page": 1,
    "limit": 20,
    "pages": 3,
    "currency": "USD",
    "version": "v1"
  }
}
```

## Dynamic Meta

Custom meta can also be a function that receives the current query context:

```ts
Product: entity({
  name:  string().word(),
  price: number().price(),
}, {
  meta: (ctx) => ({
    currency: 'USD',
    filtered: ctx.filtered,
    timestamp: new Date().toISOString(),
  }),
})
```

Where `ctx` contains:
- `ctx.total` — total records before filtering
- `ctx.filtered` — total records after filtering
- `ctx.page` — current page
- `ctx.limit` — current limit

## Use Cases

- **Currency / locale** — include currency code alongside price data
- **API version** — signal the API version to the client
- **Timestamp** — include response time for debugging
- **Stats** — aggregate values like total price or average rating

## Example: E-commerce Stats

```ts
Product: entity({
  name:  string().word(),
  price: number().price(),
  stock: number().int().min(0).max(200),
}, {
  count: 100,
  meta: {
    currency: 'USD',
    warehouse: 'US-EAST-1',
    inStockCount: 72,
  },
})
```

Response:

```json
{
  "data": [ ... ],
  "meta": {
    "total": 100,
    "page": 1,
    "limit": 20,
    "pages": 5,
    "currency": "USD",
    "warehouse": "US-EAST-1",
    "inStockCount": 72
  }
}
```

## Notes

- Custom meta is only added to **list** responses, not single-record responses
- Meta values are serialized as-is (strings, numbers, booleans, arrays, objects all work)
- Custom meta is merged with default pagination meta; pagination fields take precedence if there's a name conflict
