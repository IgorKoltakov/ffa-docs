<template>
  <div class="layout-landing">
    <AppHeader @open-search="searchOpen = true" />
    <main class="main-content">
      <slot />
    </main>
    <AppFooter />

    <!-- Global search modal (placeholder) -->
    <DocSearch v-if="searchOpen" @close="searchOpen = false" />
  </div>
</template>

<script setup lang="ts">
const searchOpen = ref(false)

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
</script>

<style scoped>
.layout-landing {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  padding-top: 60px; /* header height */
}
</style>
