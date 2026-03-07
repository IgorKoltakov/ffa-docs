<template>
  <div class="changelog-page">
    <div class="changelog-hero">
      <p class="changelog-label">What's new</p>
      <h1 class="changelog-title">Changelog</h1>
      <p class="changelog-sub">All notable changes to <code>@koltakov/ffa-core</code></p>
    </div>

    <div class="changelog-feed">
      <article v-for="release in releases" :key="release.version" class="release">
        <!-- Sticky version badge -->
        <aside class="release-aside">
          <span class="version-badge">v{{ release.version }}</span>
          <time class="release-date">{{ release.date }}</time>
        </aside>

        <div class="release-body">
          <div class="release-header">
            <h2 class="release-version">v{{ release.version }}</h2>
            <time class="release-date-inline">{{ release.date }}</time>
            <span v-if="release.tag" class="release-tag" :class="release.tag">{{ release.tag }}</span>
          </div>

          <div v-if="release.breaking && release.breaking.length" class="change-group">
            <p class="change-group-title breaking">Breaking Changes</p>
            <ul class="change-list">
              <li v-for="item in release.breaking" :key="item" class="change-item breaking">
                {{ item }}
              </li>
            </ul>
          </div>

          <div v-if="release.added && release.added.length" class="change-group">
            <p class="change-group-title added">Added</p>
            <ul class="change-list">
              <li v-for="item in release.added" :key="item" class="change-item added">
                {{ item }}
              </li>
            </ul>
          </div>

          <div v-if="release.changed && release.changed.length" class="change-group">
            <p class="change-group-title changed">Changed</p>
            <ul class="change-list">
              <li v-for="item in release.changed" :key="item" class="change-item changed">
                {{ item }}
              </li>
            </ul>
          </div>

          <div v-if="release.fixed && release.fixed.length" class="change-group">
            <p class="change-group-title fixed">Fixed</p>
            <ul class="change-list">
              <li v-for="item in release.fixed" :key="item" class="change-item fixed">
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'landing' })

useHead({
  title: 'Changelog — ffa',
  meta: [{ name: 'description', content: 'All notable changes to @koltakov/ffa-core.' }],
})

const releases = [
  {
    version: '0.16.0',
    date: 'March 2026',
    tag: 'latest',
    added: [
      'New `array()` field type for generating arrays of any type',
      'New `object()` field type for nested objects',
      '`_contains` filter operator for string fields',
      '`_in` filter operator for multi-value matching',
      '`ffa inspect` CLI command — prints a summary of entities and endpoints',
      'Custom `meta` option in `entity()` — add arbitrary fields to list response meta',
      '`dbPath` option in server config for custom SQLite database path',
    ],
    changed: [
      'Response envelope now always wraps data in `{ data, meta }` format',
      'Improved startup logs — shows entity names, record counts, and endpoint URLs',
      'Better pluralization for entity URL paths (e.g. Person → /people)',
    ],
    fixed: [
      'PATCH on non-existent ID now correctly returns 404 instead of 500',
      '`persist: true` now correctly restores seed records after database wipe',
      'Fixed `_sort` with nested object fields causing a 500 error',
    ],
  },
  {
    version: '0.15.0',
    date: 'February 2026',
    tag: null,
    added: [
      '`belongsTo()` and `hasMany()` relation types',
      '`?include=relation` query parameter for embedding related records',
      '`string().company()` hint',
      '`string().address()` hint',
      'Swagger UI now shows relation fields and include examples',
    ],
    changed: [
      '`delay` option now accepts a `[min, max]` tuple for random range delays',
      'Improved TypeScript types for `defineConfig` — full autocomplete for all options',
    ],
    fixed: [
      'Fixed `DELETE` returning 200 instead of 204',
      'Fixed foreign key values pointing to non-existent IDs when using seeds',
    ],
  },
  {
    version: '0.14.0',
    date: 'January 2026',
    tag: null,
    added: [
      '`errorRate` server option — simulate random 500 errors',
      '`persist` server option — SQLite-backed data persistence',
      '`/__health` system endpoint',
      '`string().paragraph()` hint',
      '`number().age()` shorthand hint',
    ],
    changed: [
      'Pagination meta now includes `pages` field in addition to `total`, `page`, `limit`',
      'Generated IDs are now stable integers starting from 1',
    ],
    fixed: [
      'Fixed `_gte` / `_lte` operators not working on string fields',
      'Fixed POST not returning the created record body',
    ],
  },
  {
    version: '0.13.0',
    date: 'December 2025',
    tag: null,
    added: [
      '`enumField()` — pick random values from a fixed set',
      '`datetime()` field type',
      '`uuid()` field type',
      '`_search` full-text search query param',
      '`seeds` option in `entity()` for static seed records',
    ],
    changed: [
      'CLI command renamed from `ffa-core dev` to `ffa dev`',
      '`npx @koltakov/ffa-core init` now adds a `ffa:dev` script to package.json',
    ],
    fixed: [
      'Fixed `_sort=createdAt` not sorting correctly when persist is disabled',
    ],
  },
  {
    version: '0.12.0',
    date: 'November 2025',
    tag: null,
    breaking: [
      '`entities` is now a plain object instead of an array — entity names are keys',
    ],
    added: [
      'Field validation — `.required()` enforced on POST and PUT',
      '`.min()` and `.max()` modifiers for `string()` and `number()`',
      'PATCH endpoint — partial record updates',
      'Swagger UI at `/__swagger`',
    ],
    fixed: [
      'Fixed duplicate IDs being generated when multiple entities are defined',
    ],
  },
  {
    version: '0.11.0',
    date: 'October 2025',
    tag: null,
    added: [
      'Initial public release',
      'Core CRUD endpoints: GET list, GET by ID, POST, PUT, DELETE',
      '`string()` with hints: fullName, firstName, lastName, email, url, username, word, sentence, city, country, zip, phone',
      '`number()` with `.int()`, `.price()`, `.min()`, `.max()`',
      '`boolean()` field type',
      'Pagination via `_page` and `_limit`',
      'Sorting via `_sort` and `_order`',
      'Filter operators: exact match, `_gte`, `_lte`, `_gt`, `_lt`, `_ne`',
      '`defineConfig()` TypeScript API',
      '`count` option in `entity()` for controlling record count',
      'CORS enabled by default',
    ],
    fixed: [],
  },
]
</script>

<style scoped>
.changelog-page {
  max-width: 820px;
  margin: 0 auto;
  padding: 0 24px 80px;
}

/* Hero */
.changelog-hero {
  padding: 48px 0 40px;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 48px;
}

.changelog-label {
  margin: 0 0 10px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-primary);
}

.changelog-title {
  margin: 0 0 10px;
  font-size: 36px;
  font-weight: 700;
  letter-spacing: -0.5px;
  color: var(--color-text);
}

.changelog-sub {
  margin: 0;
  font-size: 15px;
  color: var(--color-text-muted);
}

.changelog-sub code {
  font-family: 'JetBrains Mono', monospace;
  font-size: 13px;
  background: var(--color-code-bg);
  border: 1px solid var(--color-code-border);
  border-radius: 5px;
  padding: 1px 6px;
  color: var(--color-secondary);
}

/* Feed */
.changelog-feed {
  display: flex;
  flex-direction: column;
  gap: 0;
}

/* Release */
.release {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 0 40px;
  padding: 40px 0;
  border-bottom: 1px solid var(--color-border);
}

.release:last-child {
  border-bottom: none;
}

/* Aside */
.release-aside {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  padding-top: 3px;
}

.version-badge {
  font-family: 'JetBrains Mono', monospace;
  font-size: 12px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 99px;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  white-space: nowrap;
}

.release-aside .release-date {
  font-size: 11px;
  color: var(--color-text-muted);
  white-space: nowrap;
}

/* Body */
.release-body {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.release-header {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.release-version {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: var(--color-text);
  font-family: 'JetBrains Mono', monospace;
}

.release-date-inline {
  font-size: 13px;
  color: var(--color-text-muted);
}

.release-tag {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  padding: 2px 8px;
  border-radius: 99px;
}

.release-tag.latest {
  background: rgba(34, 197, 94, 0.15);
  color: #22c55e;
}

/* Change groups */
.change-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.change-group-title {
  margin: 0;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 2px 8px;
  border-radius: 4px;
  display: inline-flex;
  align-self: flex-start;
}

.change-group-title.added   { background: rgba(34,197,94,0.12);  color: #22c55e; }
.change-group-title.changed { background: rgba(99,102,241,0.12); color: #818cf8; }
.change-group-title.fixed   { background: rgba(234,179,8,0.12);  color: #eab308; }
.change-group-title.breaking{ background: rgba(239,68,68,0.12);  color: #ef4444; }

.change-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.change-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 14px;
  color: var(--color-text);
  line-height: 1.6;
  padding: 6px 12px;
  border-radius: 7px;
  background: var(--color-bg-secondary);
}

.change-item::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 7px;
}

.change-item.added::before   { background: #22c55e; }
.change-item.changed::before { background: #818cf8; }
.change-item.fixed::before   { background: #eab308; }
.change-item.breaking::before{ background: #ef4444; }

/* Mobile */
@media (max-width: 640px) {
  .release {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .release-aside {
    flex-direction: row;
    align-items: center;
  }

  .changelog-title {
    font-size: 28px;
  }
}
</style>
