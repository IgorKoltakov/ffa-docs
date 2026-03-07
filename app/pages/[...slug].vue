<template>
  <div class="doc-page">
    <!-- Loading state -->
    <div v-if="pending" class="doc-loading">
      <div class="loading-bar" />
    </div>

    <!-- 404 -->
    <div v-else-if="!page" class="doc-not-found">
      <h1>404</h1>
      <p>Page not found</p>
      <NuxtLink :to="localePath('/guide/getting-started')" class="back-link">
        Go to Getting Started
      </NuxtLink>
    </div>

    <!-- Content -->
    <template v-else>
      <div class="doc-layout">
        <!-- Main content -->
        <article class="doc-article">
          <header class="doc-header">
            <h1 class="doc-title">{{ page.title }}</h1>
            <p v-if="page.description" class="doc-description">{{ page.description }}</p>
          </header>

          <div class="prose">
            <ContentRenderer :value="page" />
          </div>

          <!-- Prev / Next -->
          <nav v-if="prevPage || nextPage" class="doc-pagination">
            <NuxtLink
              v-if="prevPage"
              :to="localePath(prevPage.path)"
              class="pag-link pag-prev"
            >
              <span class="pag-dir">Previous</span>
              <span class="pag-label">{{ prevPage.label }}</span>
            </NuxtLink>
            <div v-else />
            <NuxtLink
              v-if="nextPage"
              :to="localePath(nextPage.path)"
              class="pag-link pag-next"
            >
              <span class="pag-dir">Next</span>
              <span class="pag-label">{{ nextPage.label }}</span>
            </NuxtLink>
          </nav>
        </article>

        <!-- Table of Contents -->
        <aside v-if="toc && toc.links && toc.links.length" class="doc-toc">
          <p class="toc-title">On this page</p>
          <ul class="toc-list">
            <li v-for="link in toc.links" :key="link.id" class="toc-item">
              <a :href="`#${link.id}`" class="toc-link" :class="{ active: activeId === link.id }">
                {{ link.text }}
              </a>
              <ul v-if="link.children && link.children.length" class="toc-sub">
                <li v-for="child in link.children" :key="child.id">
                  <a :href="`#${child.id}`" class="toc-link toc-link--sub" :class="{ active: activeId === child.id }">
                    {{ child.text }}
                  </a>
                </li>
              </ul>
            </li>
          </ul>
        </aside>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
const { locale } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

// Map route slug to content path
const slug = computed(() => (route.params.slug as string[]).join('/'))
const contentPath = computed(() => `/${locale.value}/${slug.value}`)
const collection = computed(() => locale.value === 'ru' ? 'docs_ru' : 'docs_en')

// Fetch page
const { data: page, pending } = await useAsyncData(
  `doc-${contentPath.value}`,
  () => queryCollection(collection.value as 'docs_en').path(contentPath.value).first(),
  { watch: [contentPath] }
)

// Table of contents
const toc = computed(() => (page.value as any)?.body?.toc)

// Active heading tracking
const activeId = ref('')
onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          activeId.value = entry.target.id
        }
      }
    },
    { rootMargin: '-60px 0px -70% 0px' }
  )
  document.querySelectorAll('h2[id], h3[id]').forEach((el) => observer.observe(el))
  onUnmounted(() => observer.disconnect())
})

// Navigation structure (same as sidebar)
const navItems = [
  { path: '/guide/getting-started',       label: 'Getting Started' },
  { path: '/guide/installation',          label: 'Installation' },
  { path: '/guide/configuration',         label: 'Configuration' },
  { path: '/guide/cli',                   label: 'CLI' },
  { path: '/guide/json-config',           label: 'JSON Config' },
  { path: '/guide/testing',              label: 'Testing' },
  { path: '/reference/field-types',       label: 'Field Types' },
  { path: '/reference/string-hints',      label: 'String Hints' },
  { path: '/reference/number-hints',      label: 'Number Hints' },
  { path: '/reference/enum-field',        label: 'Enum Field' },
  { path: '/reference/relations',         label: 'Relations' },
  { path: '/reference/nested-structures', label: 'Nested Structures' },
  { path: '/reference/field-rules',       label: 'Field Rules' },
  { path: '/reference/query-params',      label: 'Query Params' },
  { path: '/reference/endpoints',         label: 'Endpoints' },
  { path: '/reference/response-envelope', label: 'Response Envelope' },
  { path: '/reference/seed-data',         label: 'Seed Data' },
  { path: '/reference/custom-meta',       label: 'Custom Meta' },
  { path: '/reference/error-simulation',  label: 'Error Simulation' },
  { path: '/reference/persistence',       label: 'Persistence' },
  { path: '/reference/config-validation', label: 'Config Validation' },
]

const currentIndex = computed(() =>
  navItems.findIndex((item) => {
    const resolved = localePath(item.path)
    return route.path === resolved || route.path.startsWith(resolved + '/')
  })
)
const prevPage = computed(() => currentIndex.value > 0 ? navItems[currentIndex.value - 1] : null)
const nextPage = computed(() => currentIndex.value < navItems.length - 1 ? navItems[currentIndex.value + 1] : null)

// Head
useHead({
  title: computed(() => page.value?.title ? `${page.value.title} — ffa docs` : 'ffa docs'),
  meta: computed(() => page.value?.description
    ? [{ name: 'description', content: page.value.description }]
    : []
  ),
})
</script>

<style scoped>
.doc-page {
  width: 100%;
}

.doc-loading {
  padding: 80px 0;
  display: flex;
  justify-content: center;
}

.loading-bar {
  width: 200px;
  height: 3px;
  background: var(--color-border);
  border-radius: 99px;
  overflow: hidden;
}

.loading-bar::after {
  content: '';
  display: block;
  height: 100%;
  width: 40%;
  background: var(--color-primary);
  border-radius: 99px;
  animation: loading 1s ease-in-out infinite;
}

@keyframes loading {
  0%   { transform: translateX(-100%); }
  100% { transform: translateX(350%); }
}

.doc-not-found {
  padding: 80px 0;
  text-align: center;
  color: var(--color-text-muted);
}

.doc-not-found h1 {
  font-size: 72px;
  font-weight: 700;
  margin: 0 0 8px;
  color: var(--color-border);
}

.back-link {
  display: inline-block;
  margin-top: 16px;
  color: var(--color-primary);
  text-decoration: none;
  font-weight: 500;
}

/* Layout */
.doc-layout {
  display: flex;
  gap: 48px;
  align-items: flex-start;
}

.doc-article {
  flex: 1;
  min-width: 0;
}

.doc-header {
  margin-bottom: 32px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--color-border);
}

.doc-title {
  margin: 0 0 10px;
  font-size: 30px;
  font-weight: 700;
  letter-spacing: -0.5px;
  color: var(--color-text);
  line-height: 1.2;
}

.doc-description {
  margin: 0;
  font-size: 16px;
  color: var(--color-text-muted);
  line-height: 1.6;
}

/* Pagination */
.doc-pagination {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid var(--color-border);
}

.pag-link {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 18px;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  text-decoration: none;
  transition: border-color 0.15s, background-color 0.15s;
  max-width: 220px;
}

.pag-link:hover {
  border-color: var(--color-primary);
  background: var(--color-primary-soft);
}

.pag-next {
  text-align: right;
  margin-left: auto;
}

.pag-dir {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: var(--color-text-muted);
}

.pag-label {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-primary);
}

/* Table of Contents */
.doc-toc {
  width: 220px;
  flex-shrink: 0;
  position: sticky;
  top: 80px;
  max-height: calc(100vh - 100px);
  overflow-y: auto;
}

.toc-title {
  margin: 0 0 10px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: var(--color-text-muted);
}

.toc-list,
.toc-sub {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.toc-sub {
  margin-left: 12px;
  margin-top: 1px;
}

.toc-link {
  display: block;
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 12.5px;
  color: var(--color-text-muted);
  text-decoration: none;
  transition: color 0.15s, background-color 0.15s;
  border-left: 2px solid transparent;
}

.toc-link:hover {
  color: var(--color-text);
  background: var(--color-bg-secondary);
}

.toc-link.active {
  color: var(--color-primary);
  border-left-color: var(--color-primary);
}

.toc-link--sub {
  font-size: 12px;
}

@media (max-width: 1200px) {
  .doc-toc {
    display: none;
  }
}
</style>
