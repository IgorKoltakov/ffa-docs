<template>
  <div class="lang-switcher" ref="container">
    <button class="action-btn lang-btn" @click="open = !open">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
      <span>{{ currentLocale?.code.toUpperCase() }}</span>
    </button>

    <Transition name="dropdown">
      <div v-if="open" class="dropdown">
        <button
          v-for="locale in locales"
          :key="locale.code"
          class="dropdown-item"
          :class="{ active: locale.code === currentLocale?.code }"
          @click="switchLocale(locale.code)"
        >
          {{ locale.name }}
        </button>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
const { locale, locales, setLocale } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const router = useRouter()

const open = ref(false)
const container = ref<HTMLElement>()

const currentLocale = computed(() =>
  locales.value.find((l) => l.code === locale.value)
)

async function switchLocale(code: string) {
  open.value = false
  await setLocale(code)
  const path = switchLocalePath(code)
  if (path) router.push(path)
}

// Close on outside click
onMounted(() => {
  document.addEventListener('click', (e) => {
    if (container.value && !container.value.contains(e.target as Node)) {
      open.value = false
    }
  })
})
</script>

<style scoped>
.lang-switcher {
  position: relative;
}

.lang-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid var(--color-border);
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: 13px;
  font-weight: 500;
  transition: color 0.15s ease, background-color 0.15s ease, border-color 0.15s ease;
}

.lang-btn:hover {
  color: var(--color-text);
  background-color: var(--color-bg-secondary);
  border-color: var(--color-primary);
}

.dropdown {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  min-width: 130px;
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  z-index: 200;
}

.dropdown-item {
  display: block;
  width: 100%;
  padding: 9px 14px;
  text-align: left;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-muted);
  background: transparent;
  border: none;
  cursor: pointer;
  transition: background-color 0.1s ease, color 0.1s ease;
}

.dropdown-item:hover {
  background-color: var(--color-bg-secondary);
  color: var(--color-text);
}

.dropdown-item.active {
  color: var(--color-primary);
  background-color: var(--color-primary-soft);
}

/* Transition */
.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
