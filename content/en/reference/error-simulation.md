---
title: Error Simulation
description: Simulate random server errors to test your app's error handling.
---

ffa can randomly return `500 Internal Server Error` responses to help you test how your frontend handles API failures.

## Configuration

Set `errorRate` in the `server` config:

```ts
import { defineConfig } from '@koltakov/ffa-core'

export default defineConfig({
  server: {
    port: 3333,
    errorRate: 0.1,  // 10% of requests will fail
  },
  entities: { ... },
})
```

## `errorRate` Values

| Value | Behavior |
|---|---|
| `0` | No errors (default) |
| `0.1` | 10% error rate |
| `0.5` | 50% error rate |
| `1` | Every request fails |

## Error Response Format

When a request is randomly selected to fail:

```json
HTTP 500 Internal Server Error

{
  "error": "Internal Server Error",
  "simulated": true
}
```

The `"simulated": true` field lets you distinguish ffa errors from real errors in your code.

## Which Requests Are Affected?

By default, `errorRate` applies to all endpoints equally:
- GET (list and single)
- POST, PUT, PATCH, DELETE

System endpoints (`/__health`, `/__swagger`) are not affected.

## Use Cases

### Test loading and error states

```ts
// React / Vue component example
const { data, error, loading } = useFetch('/api/users')

// With errorRate: 0.3, you'll regularly see the error state
```

### Test retry logic

If your app retries failed requests, `errorRate` makes it easy to trigger retries reliably during development.

### Resilience testing

Set `errorRate: 1` temporarily to verify your app degrades gracefully:

```ts
server: {
  port: 3335,
  errorRate: 1,  // All requests fail
}
```

## Combining with delay

`errorRate` and `delay` work independently. A request can be both delayed and fail:

```ts
server: {
  delay: [200, 1000],
  errorRate: 0.2,
}
```

## Notes

- Error selection is random per request — the same URL may succeed one time and fail the next
- The error rate is approximate; with `errorRate: 0.1` you might see 8% or 13% errors in practice
- Use a separate config file for error testing to avoid affecting your normal dev workflow
