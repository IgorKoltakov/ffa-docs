<template>
  <nav class="sidebar-nav">
    <div
      v-for="section in navigation"
      :key="section.title"
      class="nav-section"
    >
      <p class="section-title">{{ section.title }}</p>
      <ul class="section-links">
        <li v-for="item in section.items" :key="item.path">
          <NuxtLink
            :to="localePath(item.path)"
            class="sidebar-link"
            :class="{ active: isActive(item.path) }"
            @click="$emit('close')"
          >
            {{ item.label }}
          </NuxtLink>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

defineEmits<{ close: [] }>()

const navigation = computed(() => [
  {
    title: 'Guide',
    items: [
      { path: '/guide/getting-started', label: 'Getting Started' },
      { path: '/guide/installation',    label: 'Installation' },
      { path: '/guide/configuration',   label: 'Configuration' },
      { path: '/guide/cli',             label: 'CLI' },
      { path: '/guide/json-config',     label: 'JSON Config' },
      { path: '/guide/testing',         label: 'Testing' },
    ],
  },
  {
    title: 'Reference',
    items: [
      { path: '/reference/field-types',        label: 'Field Types' },
      { path: '/reference/string-hints',       label: 'String Hints' },
      { path: '/reference/number-hints',       label: 'Number Hints' },
      { path: '/reference/enum-field',         label: 'Enum Field' },
      { path: '/reference/relations',          label: 'Relations' },
      { path: '/reference/nested-structures',  label: 'Nested Structures' },
      { path: '/reference/field-rules',        label: 'Field Rules' },
      { path: '/reference/query-params',       label: 'Query Params' },
      { path: '/reference/endpoints',          label: 'Endpoints' },
      { path: '/reference/response-envelope',  label: 'Response Envelope' },
      { path: '/reference/seed-data',          label: 'Seed Data' },
      { path: '/reference/custom-meta',        label: 'Custom Meta' },
      { path: '/reference/error-simulation',   label: 'Error Simulation' },
      { path: '/reference/persistence',        label: 'Persistence' },
      { path: '/reference/config-validation',  label: 'Config Validation' },
    ],
  },
])

function isActive(path: string) {
  const resolved = localePath(path)
  return route.path === resolved || route.path.startsWith(resolved + '/')
}
</script>

<style scoped>
.sidebar-nav {
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.nav-section {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.section-title {
  margin: 0 0 8px;
  padding: 0 12px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: var(--color-text-muted);
}

.section-links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.sidebar-link {
  display: block;
  padding: 7px 12px;
  border-radius: 8px;
  font-size: 13.5px;
  color: var(--color-text-muted);
  text-decoration: none;
  transition: color 0.15s ease, background-color 0.15s ease;
  position: relative;
}

.sidebar-link:hover {
  color: var(--color-text);
  background-color: var(--color-bg-secondary);
}

.sidebar-link.active {
  color: var(--color-primary);
  background-color: var(--color-primary-soft);
  font-weight: 500;
}

.sidebar-link.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 60%;
  background: var(--color-primary);
  border-radius: 0 2px 2px 0;
}
</style>
