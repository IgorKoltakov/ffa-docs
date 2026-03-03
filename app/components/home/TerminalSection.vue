<template>
  <section class="terminal-section">
    <div class="terminal-inner">
      <div class="t-header reveal" ref="headerRef">
        <p class="section-label">See it in action</p>
        <h2 class="section-title">
          One command.<br />
          <span class="gradient-text">Full API.</span>
        </h2>
      </div>
      <TerminalDemo />
    </div>
  </section>
</template>

<script setup lang="ts">
const headerRef = ref<HTMLElement>()

onMounted(() => {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
    { threshold: 0.2 }
  )
  if (headerRef.value) io.observe(headerRef.value)
})
</script>

<style scoped>
.terminal-section {
  padding: 80px 24px;
  background: linear-gradient(180deg, var(--color-bg) 0%, var(--color-bg-secondary) 100%);
}

.terminal-inner {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.t-header {
  text-align: center;
}

.section-label {
  margin: 0 0 10px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-primary);
}

.section-title {
  margin: 0;
  font-size: clamp(28px, 4vw, 42px);
  font-weight: 700;
  letter-spacing: -0.5px;
  color: var(--color-text);
  line-height: 1.15;
}

.reveal {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.55s ease, transform 0.55s ease;
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

@media (max-width: 600px) {
  .terminal-section { padding: 60px 16px; }
}
</style>
