<template>
  <div class="layout-default">
    <AppHeader @open-search="searchOpen = true" />

    <div class="page-body">
      <!-- Sidebar -->
      <aside class="sidebar" :class="{ open: sidebarOpen }">
        <AppSidebar @close="sidebarOpen = false" />
      </aside>

      <!-- Overlay (mobile) -->
      <div
        v-if="sidebarOpen"
        class="sidebar-overlay"
        @click="sidebarOpen = false"
      />

      <!-- Main content -->
      <main class="doc-content">
        <slot />
      </main>
    </div>

    <AppFooter />

    <!-- Global search modal -->
    <DocSearch v-if="searchOpen" @close="searchOpen = false" />
  </div>
</template>

<script setup lang="ts">
const searchOpen = ref(false)
const sidebarOpen = ref(false)

// Ctrl+K / Cmd+K shortcut
onMounted(() => {
  const handler = (e: KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault()
      searchOpen.value = true
    }
    if (e.key === 'Escape') {
      searchOpen.value = false
    }
  }
  document.addEventListener('keydown', handler)
  onUnmounted(() => document.removeEventListener('keydown', handler))
})

// Close sidebar on route change
const route = useRoute()
watch(() => route.path, () => { sidebarOpen.value = false })
</script>

<style scoped>
.layout-default {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.page-body {
  display: flex;
  flex: 1;
  padding-top: 60px; /* header height */
  max-width: 1280px;
  margin: 0 auto;
  width: 100%;
}

/* Sidebar */
.sidebar {
  width: 260px;
  flex-shrink: 0;
  position: sticky;
  top: 60px;
  height: calc(100vh - 60px);
  overflow-y: auto;
  border-right: 1px solid var(--color-border);
  padding: 24px 0;
}

/* Doc content */
.doc-content {
  flex: 1;
  min-width: 0;
  padding: 32px 48px;
}

/* Sidebar overlay (mobile) */
.sidebar-overlay {
  display: none;
}

@media (max-width: 900px) {
  .page-body {
    max-width: 100%;
  }

  .sidebar {
    position: fixed;
    top: 60px;
    left: 0;
    bottom: 0;
    z-index: 90;
    background: var(--color-bg);
    transform: translateX(-100%);
    transition: transform 0.25s ease;
    border-right: 1px solid var(--color-border);
  }

  .sidebar.open {
    transform: translateX(0);
    box-shadow: 4px 0 24px rgba(0, 0, 0, 0.15);
  }

  .sidebar-overlay {
    display: block;
    position: fixed;
    inset: 60px 0 0 0;
    background: rgba(0, 0, 0, 0.4);
    z-index: 89;
  }

  .doc-content {
    padding: 24px 20px;
  }
}
</style>
