---
title: Response Envelope
description: The standard response format returned by all ffa endpoints.
---

All ffa API responses follow a consistent envelope format with `data` and `meta` fields.

## List Response

```json
{
  "data": [
    { "id": 1, "name": "Alice", "email": "alice@example.com" },
    { "id": 2, "name": "Bob",   "email": "bob@example.com" }
  ],
  "meta": {
    "total": 50,
    "page": 1,
    "limit": 20,
    "pages": 3
  }
}
```

### `meta` Fields

| Field | Type | Description |
|---|---|---|
| `total` | `number` | Total number of matching records |
| `page` | `number` | Current page number (1-indexed) |
| `limit` | `number` | Items per page |
| `pages` | `number` | Total number of pages (`Math.ceil(total / limit)`) |

## Single Record Response

```json
{
  "data": {
    "id": 1,
    "name": "Alice",
    "email": "alice@example.com",
    "role": "admin"
  }
}
```

No `meta` is included for single-record responses.

## Error Response

```json
{
  "error": "Not found"
}
```

For validation errors:

```json
{
  "error": "Validation failed",
  "details": {
    "name": "name is required",
    "email": "email is required"
  }
}
```

## Create Response (201)

```json
{
  "data": {
    "id": 51,
    "name": "New User",
    "email": "new@example.com"
  }
}
```

Status code: `201 Created`

## Update Response (200)

```json
{
  "data": {
    "id": 1,
    "name": "Updated Name",
    "email": "alice@example.com"
  }
}
```

## Delete Response (204)

No response body. Status code: `204 No Content`.

## Custom Meta

You can add custom fields to the `meta` object via the `meta` option in `entity()`. See [Custom Meta](/reference/custom-meta).

## HTTP Status Codes

| Code | Meaning |
|---|---|
| `200` | Success (GET, PUT, PATCH) |
| `201` | Created (POST) |
| `204` | No Content (DELETE) |
| `400` | Bad Request (validation failed) |
| `404` | Not Found |
| `500` | Internal Server Error (when `errorRate > 0`) |
