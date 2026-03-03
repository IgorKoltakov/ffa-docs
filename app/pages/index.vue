<template>
  <div class="landing">
    <HomeHeroSection />
    <HomeTerminalSection />
    <HomeFeaturesGrid />
    <HomeQuickExample />
    <HomeCtaBanner />
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'landing' })

useSeoMeta({
  title: 'ffa — Instant Mock REST API',
  description: 'Frontend First API. Stop waiting for the backend. One config file, one command, fully working CRUD.',
  ogTitle: 'ffa — Instant Mock REST API',
  ogDescription: 'Frontend First API. Stop waiting for the backend.',
})
</script>

<style scoped>
.landing {
  display: flex;
  flex-direction: column;
}
</style>
