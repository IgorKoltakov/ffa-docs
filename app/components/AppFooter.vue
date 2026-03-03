<template>
  <footer class="app-footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <span class="footer-logo">⚡ ffa</span>
        <p class="footer-tagline">{{ $t('footer.tagline') }}</p>
        <p class="footer-copy">{{ $t('footer.copyright') }}</p>
      </div>

      <div class="footer-links">
        <div class="footer-col">
          <p class="col-title">Docs</p>
          <NuxtLink :to="localePath('/guide/getting-started')" class="footer-link">{{ $t('nav.guide') }}</NuxtLink>
          <NuxtLink :to="localePath('/reference/field-types')" class="footer-link">{{ $t('nav.reference') }}</NuxtLink>
          <NuxtLink :to="localePath('/changelog')" class="footer-link">{{ $t('nav.changelog') }}</NuxtLink>
        </div>
        <div class="footer-col">
          <p class="col-title">Project</p>
          <a href="https://github.com/koltakov/ffa-core" target="_blank" rel="noopener" class="footer-link">GitHub</a>
          <a href="https://www.npmjs.com/package/@koltakov/ffa-core" target="_blank" rel="noopener" class="footer-link">npm</a>
          <NuxtLink :to="localePath('/donate')" class="footer-link">{{ $t('nav.donate') }}</NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const localePath = useLocalePath()
</script>

<style scoped>
.app-footer {
  border-top: 1px solid var(--color-border);
  margin-top: 80px;
}

.footer-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 48px 24px 32px;
  display: flex;
  gap: 48px;
  flex-wrap: wrap;
}

.footer-brand {
  flex: 1;
  min-width: 200px;
}

.footer-logo {
  font-size: 20px;
  font-weight: 700;
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.footer-tagline {
  margin: 8px 0 4px;
  font-size: 13px;
  color: var(--color-text-muted);
  line-height: 1.5;
}

.footer-copy {
  margin: 0;
  font-size: 12px;
  color: var(--color-text-muted);
  opacity: 0.7;
}

.footer-links {
  display: flex;
  gap: 48px;
}

.footer-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.col-title {
  margin: 0 0 4px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-text-muted);
}

.footer-link {
  font-size: 13px;
  color: var(--color-text-muted);
  text-decoration: none;
  transition: color 0.15s ease;
}

.footer-link:hover {
  color: var(--color-primary);
}
</style>
