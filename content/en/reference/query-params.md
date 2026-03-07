---
title: Query Params
description: Filter, sort, paginate, and search your mock API with query parameters.
---

All list endpoints (`GET /api/:resource`) support a rich set of query parameters for filtering, sorting, pagination, and full-text search.

## Filtering

### Exact match

```bash
GET /api/users?role=admin
GET /api/posts?status=published
```

### Comparison operators

| Operator | Meaning | Example |
|---|---|---|
| `_gte` | Greater than or equal | `?age_gte=18` |
| `_lte` | Less than or equal | `?age_lte=65` |
| `_gt` | Strictly greater than | `?score_gt=90` |
| `_lt` | Strictly less than | `?price_lt=100` |
| `_ne` | Not equal | `?status_ne=archived` |

```bash
# Users aged 18–30
GET /api/users?age_gte=18&age_lte=30

# Products under $50
GET /api/products?price_lt=50

# Posts that are not drafts
GET /api/posts?status_ne=draft
```

### Array / multi-value

| Operator | Meaning | Example |
|---|---|---|
| `_in` | Value is one of | `?status_in=draft,published` |

```bash
# Posts with status draft or published
GET /api/posts?status_in=draft,published
```

### String search

| Operator | Meaning | Example |
|---|---|---|
| `_contains` | Field contains substring (case-insensitive) | `?title_contains=hello` |

```bash
GET /api/posts?title_contains=hello
```

## Combining Filters

Multiple filter params are combined with AND:

```bash
GET /api/products?category=electronics&price_lte=200&inStock=true
```

## Sorting

| Param | Values | Description |
|---|---|---|
| `_sort` | field name | Field to sort by |
| `_order` | `asc` \| `desc` | Sort direction (default: `asc`) |

```bash
# Newest posts first
GET /api/posts?_sort=createdAt&_order=desc

# Products by price (cheapest first)
GET /api/products?_sort=price&_order=asc
```

## Pagination

| Param | Default | Description |
|---|---|---|
| `_page` | `1` | Page number (1-indexed) |
| `_limit` | `20` | Items per page |

```bash
GET /api/users?_page=2&_limit=10
```

Response includes pagination in `meta`:

```json
{
  "data": [...],
  "meta": {
    "total": 100,
    "page": 2,
    "limit": 10,
    "pages": 10
  }
}
```

## Full-text Search

`_search` performs a case-insensitive search across all string fields:

```bash
GET /api/posts?_search=javascript
GET /api/users?_search=john
```

## Combining Everything

```bash
GET /api/products
  ?category=electronics
  &price_lte=500
  &_search=wireless
  &_sort=price
  &_order=asc
  &_page=1
  &_limit=12
```

## Examples

```bash
# Get the 5 most expensive products
GET /api/products?_sort=price&_order=desc&_limit=5

# Get all active admin users, sorted by name
GET /api/users?role=admin&status=active&_sort=name

# Search posts containing "API" with pagination
GET /api/posts?_search=API&_page=1&_limit=20

# Products priced $10–$50 in stock
GET /api/products?price_gte=10&price_lte=50&inStock=true
```
