<template>
  <header class="app-header" :class="{ scrolled: isScrolled }">
    <div class="header-inner">
      <!-- Logo -->
      <NuxtLink :to="localePath('/')" class="logo">
        <span class="logo-icon">⚡</span>
        <span class="logo-name">ffa</span>
        <span class="logo-version">v{{ VERSION }}</span>
      </NuxtLink>

      <!-- Nav (desktop) -->
      <nav class="nav-links">
        <NuxtLink :to="localePath('/guide/getting-started')" class="nav-link">
          {{ $t('nav.guide') }}
        </NuxtLink>
        <NuxtLink :to="localePath('/reference/field-types')" class="nav-link">
          {{ $t('nav.reference') }}
        </NuxtLink>
        <NuxtLink :to="localePath('/changelog')" class="nav-link">
          {{ $t('nav.changelog') }}
        </NuxtLink>
        <NuxtLink :to="localePath('/donate')" class="nav-link donate-link">
          {{ $t('nav.donate') }}
        </NuxtLink>
      </nav>

      <!-- Actions -->
      <div class="nav-actions">
        <!-- Search trigger -->
        <button class="action-btn search-btn" @click="$emit('openSearch')" :title="$t('search.placeholder')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <span class="search-label">{{ $t('search.placeholder') }}</span>
          <kbd class="search-kbd">⌘K</kbd>
        </button>

        <!-- Lang switcher -->
        <LangSwitcher />

        <!-- Theme toggle -->
        <ThemeToggle />

        <!-- GitHub -->
        <a
          href="https://github.com/koltakov/ffa-core"
          target="_blank"
          rel="noopener"
          class="action-btn icon-btn"
          title="GitHub"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
          </svg>
        </a>

        <!-- Mobile burger -->
        <button class="action-btn icon-btn mobile-menu-btn" @click="mobileOpen = !mobileOpen">
          <svg v-if="!mobileOpen" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
          </svg>
          <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile menu -->
    <Transition name="mobile-menu">
      <div v-if="mobileOpen" class="mobile-menu" @click.self="mobileOpen = false">
        <NuxtLink :to="localePath('/guide/getting-started')" class="mobile-link" @click="mobileOpen = false">{{ $t('nav.guide') }}</NuxtLink>
        <NuxtLink :to="localePath('/reference/field-types')" class="mobile-link" @click="mobileOpen = false">{{ $t('nav.reference') }}</NuxtLink>
        <NuxtLink :to="localePath('/changelog')" class="mobile-link" @click="mobileOpen = false">{{ $t('nav.changelog') }}</NuxtLink>
        <NuxtLink :to="localePath('/donate')" class="mobile-link donate-link" @click="mobileOpen = false">{{ $t('nav.donate') }}</NuxtLink>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
const VERSION = '0.16.0'

const { y: scrollY } = useWindowScroll()
const isScrolled = computed(() => scrollY.value > 10)
const mobileOpen = ref(false)

const localePath = useLocalePath()

// Close mobile menu on route change
const route = useRoute()
watch(() => route.path, () => { mobileOpen.value = false })

defineEmits<{ openSearch: [] }>()
</script>

<style scoped>
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  border-bottom: 1px solid transparent;
  transition: background-color 0.2s ease, border-color 0.2s ease, backdrop-filter 0.2s ease;
}

.app-header.scrolled {
  background-color: color-mix(in srgb, var(--color-bg) 80%, transparent);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-color: var(--color-border);
}

.header-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
  height: 60px;
  display: flex;
  align-items: center;
  gap: 8px;
}

/* Logo */
.logo {
  display: flex;
  align-items: center;
  gap: 6px;
  text-decoration: none;
  color: var(--color-text);
  flex-shrink: 0;
}

.logo-icon {
  font-size: 20px;
  line-height: 1;
}

.logo-name {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.5px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.logo-version {
  font-size: 11px;
  font-weight: 500;
  color: var(--color-text-muted);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 1px 6px;
  font-family: 'JetBrains Mono', monospace;
}

/* Nav links */
.nav-links {
  display: flex;
  align-items: center;
  gap: 2px;
  margin-left: 24px;
  flex: 1;
}

.nav-link {
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-muted);
  text-decoration: none;
  transition: color 0.15s ease, background-color 0.15s ease;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: var(--color-text);
  background-color: var(--color-bg-secondary);
}

.donate-link {
  color: var(--color-primary);
}

.donate-link:hover {
  background-color: var(--color-primary-soft);
  color: var(--color-primary);
}

/* Actions */
.nav-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-left: auto;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid var(--color-border);
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: 13px;
  transition: color 0.15s ease, background-color 0.15s ease, border-color 0.15s ease;
}

.action-btn:hover {
  color: var(--color-text);
  background-color: var(--color-bg-secondary);
  border-color: var(--color-primary);
}

.icon-btn {
  padding: 7px;
  border-radius: 8px;
}

/* Search button */
.search-btn {
  min-width: 180px;
  justify-content: flex-start;
}

.search-label {
  flex: 1;
  text-align: left;
  color: var(--color-text-muted);
}

.search-kbd {
  margin-left: auto;
  font-size: 11px;
  font-family: 'JetBrains Mono', monospace;
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  border-radius: 4px;
  padding: 1px 5px;
  color: var(--color-text-muted);
}

/* Mobile */
.mobile-menu-btn {
  display: none;
}

.mobile-menu {
  display: flex;
  flex-direction: column;
  padding: 12px 24px 16px;
  border-top: 1px solid var(--color-border);
  background-color: var(--color-bg);
}

.mobile-link {
  padding: 12px 0;
  font-size: 15px;
  font-weight: 500;
  color: var(--color-text-muted);
  text-decoration: none;
  border-bottom: 1px solid var(--color-border);
  transition: color 0.15s ease;
}

.mobile-link:last-child { border-bottom: none; }
.mobile-link:hover { color: var(--color-text); }

/* Transitions */
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 768px) {
  .nav-links { display: none; }
  .search-btn .search-label,
  .search-btn .search-kbd { display: none; }
  .search-btn { min-width: unset; }
  .mobile-menu-btn { display: flex; }
}
</style>
