<template>
  <Teleport to="body">
    <div class="search-overlay" @click.self="$emit('close')">
      <div class="search-modal">
        <div class="search-input-wrap">
          <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            ref="inputRef"
            v-model="query"
            class="search-input"
            :placeholder="$t('search.placeholder')"
            @keydown.escape="$emit('close')"
          />
          <kbd class="search-close-kbd" @click="$emit('close')">Esc</kbd>
        </div>

        <div v-if="query && results.length === 0" class="search-empty">
          {{ $t('search.empty') }} "{{ query }}"
        </div>

        <ul v-if="results.length > 0" class="search-results">
          <li v-for="result in results" :key="result._path" class="search-result-item">
            <NuxtLink
              :to="localePath(result._path || '/')"
              class="search-result-link"
              @click="$emit('close')"
            >
              <span class="result-title">{{ result.title }}</span>
              <span v-if="result.description" class="result-desc">{{ result.description }}</span>
            </NuxtLink>
          </li>
        </ul>

        <div v-if="!query" class="search-hint">
          <span>Start typing to search...</span>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

defineEmits<{ close: [] }>()

const query = ref('')
const inputRef = ref<HTMLInputElement>()
const results = ref<any[]>([])

// Auto-focus on open
onMounted(() => {
  nextTick(() => inputRef.value?.focus())
})

// Search via @nuxt/content v3
watchDebounced(query, async (val) => {
  if (!val.trim()) { results.value = []; return }
  try {
    const q = val.toLowerCase()
    const data = await queryCollection('docs_en').all()
    results.value = data
      .filter(
        (item: any) =>
          item.title?.toLowerCase().includes(q) ||
          item.description?.toLowerCase().includes(q)
      )
      .slice(0, 8)
  } catch {
    results.value = []
  }
}, { debounce: 200 })
</script>

<style scoped>
.search-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 500;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 15vh;
}

.search-modal {
  width: 100%;
  max-width: 560px;
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: 14px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  overflow: hidden;
}

.search-input-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px;
  border-bottom: 1px solid var(--color-border);
}

.search-icon {
  color: var(--color-text-muted);
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  background: none;
  border: none;
  outline: none;
  font-size: 15px;
  color: var(--color-text);
  font-family: inherit;
}

.search-input::placeholder {
  color: var(--color-text-muted);
}

.search-close-kbd {
  font-size: 11px;
  font-family: 'JetBrains Mono', monospace;
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  border-radius: 4px;
  padding: 2px 6px;
  color: var(--color-text-muted);
  cursor: pointer;
  flex-shrink: 0;
}

.search-results {
  list-style: none;
  margin: 0;
  padding: 8px;
  max-height: 380px;
  overflow-y: auto;
}

.search-result-item + .search-result-item {
  margin-top: 2px;
}

.search-result-link {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px 12px;
  border-radius: 8px;
  text-decoration: none;
  transition: background-color 0.1s ease;
}

.search-result-link:hover {
  background-color: var(--color-bg-secondary);
}

.result-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text);
}

.result-desc {
  font-size: 12px;
  color: var(--color-text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.search-empty,
.search-hint {
  padding: 24px;
  text-align: center;
  font-size: 13px;
  color: var(--color-text-muted);
}
</style>
