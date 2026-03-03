<template>
  <section class="features-section">
    <div class="features-inner">
      <div class="section-header reveal" ref="headerRef">
        <p class="section-label">{{ $t('home.why_ffa') }}</p>
        <h2 class="section-title">{{ $t('home.features_title') }}</h2>
      </div>

      <div class="features-grid">
        <div
          v-for="(feat, i) in features"
          :key="feat.title"
          class="feature-card reveal"
          :ref="(el) => setRef(el as HTMLElement, i)"
          :style="{ transitionDelay: `${i * 0.07}s` }"
        >
          <div class="feat-icon" :style="{ background: feat.iconBg }">
            <span v-html="feat.icon" />
          </div>
          <h3 class="feat-title">{{ feat.title }}</h3>
          <p class="feat-desc">{{ feat.desc }}</p>
          <div class="feat-badge" v-if="feat.badge">{{ feat.badge }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()

const features = [
  {
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="13 2 13 9 20 9"/><path d="M20 14v7H4V3h9"/><path d="m15 2 5 5"/></svg>`,
    iconBg: 'rgba(99,102,241,0.15)',
    title: 'Zero boilerplate',
    desc: 'One config file, one command. No routers, no controllers, no DB setup.',
    badge: null,
  },
  {
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/></svg>`,
    iconBg: 'rgba(34,211,238,0.15)',
    title: 'Auto CRUD',
    desc: '6 REST routes per entity generated automatically: GET, POST, PUT, PATCH, DELETE.',
    badge: '6 routes',
  },
  {
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M4.93 4.93a10 10 0 0 0 0 14.14"/></svg>`,
    iconBg: 'rgba(168,85,247,0.15)',
    title: 'Smart fake data',
    desc: 'Field names drive generation: `email`, `price`, `avatar` — ffa knows what to generate.',
    badge: null,
  },
  {
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    iconBg: 'rgba(99,102,241,0.15)',
    title: 'Typed DSL',
    desc: '`string().email().required()` — full TypeScript autocomplete for your schema.',
    badge: 'TypeScript',
  },
  {
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    iconBg: 'rgba(34,211,238,0.15)',
    title: 'Zod validation',
    desc: 'POST/PUT/PATCH bodies are validated against your schema. Invalid requests get 422.',
    badge: null,
  },
  {
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`,
    iconBg: 'rgba(168,85,247,0.15)',
    title: 'Swagger UI',
    desc: 'Auto-generated interactive API docs at `/docs`. No extra config needed.',
    badge: 'Built-in',
  },
]

// Intersection observer for scroll-reveal
const headerRef = ref<HTMLElement>()
const cardRefs: HTMLElement[] = []

function setRef(el: HTMLElement | null, i: number) {
  if (el) cardRefs[i] = el
}

onMounted(() => {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
    { threshold: 0.15 }
  )
  if (headerRef.value) io.observe(headerRef.value)
  cardRefs.forEach((el) => io.observe(el))
})
</script>

<style scoped>
.features-section {
  padding: 80px 24px;
  background: var(--color-bg-secondary);
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
}

.features-inner {
  max-width: 1100px;
  margin: 0 auto;
}

/* Header */
.section-header {
  text-align: center;
  margin-bottom: 52px;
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
  font-size: clamp(24px, 4vw, 38px);
  font-weight: 700;
  letter-spacing: -0.5px;
  color: var(--color-text);
}

/* Grid */
.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

/* Card */
.feature-card {
  position: relative;
  padding: 28px;
  border-radius: 14px;
  border: 1px solid var(--color-border);
  background: var(--color-bg-card);
  transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.2s ease;
  overflow: hidden;
}

.feature-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 14px;
  background: linear-gradient(135deg, var(--color-primary-soft), transparent);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.feature-card:hover {
  border-color: var(--color-primary);
  box-shadow: 0 0 32px var(--color-primary-soft);
  transform: translateY(-3px);
}

.feature-card:hover::before {
  opacity: 1;
}

/* Icon */
.feat-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border-radius: 12px;
  margin-bottom: 16px;
  color: var(--color-primary);
  position: relative;
}

/* Title */
.feat-title {
  margin: 0 0 8px;
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text);
  position: relative;
}

/* Desc */
.feat-desc {
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
  color: var(--color-text-muted);
  position: relative;
}

/* Badge */
.feat-badge {
  display: inline-block;
  margin-top: 14px;
  padding: 2px 10px;
  border-radius: 99px;
  font-size: 11px;
  font-weight: 600;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  border: 1px solid rgba(99,102,241,0.2);
  position: relative;
}

/* Reveal */
.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.55s ease, transform 0.55s ease;
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

@media (max-width: 640px) {
  .features-section { padding: 60px 16px; }
  .features-grid { grid-template-columns: 1fr; }
}
</style>
