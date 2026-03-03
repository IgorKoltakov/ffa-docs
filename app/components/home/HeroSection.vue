<template>
  <section class="hero">
    <!-- Animated mesh gradient -->
    <div class="hero-bg" aria-hidden="true">
      <div class="blob blob-1" />
      <div class="blob blob-2" />
      <div class="blob blob-3" />
      <div class="grid-overlay" />
    </div>

    <div class="hero-inner">
      <!-- Badge -->
      <a
        href="https://www.npmjs.com/package/@koltakov/ffa-core"
        target="_blank"
        rel="noopener"
        class="hero-badge reveal"
      >
        <span class="badge-dot" />
        <span>v0.16.0 — now on npm</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </a>

      <!-- Heading -->
      <h1 class="hero-title reveal reveal-delay-1">
        <span class="gradient-text">Stop waiting</span><br />
        for the backend.
      </h1>

      <p class="hero-sub reveal reveal-delay-2">
        {{ $t('home.hero_sub') }}
      </p>

      <!-- CTAs -->
      <div class="hero-ctas reveal reveal-delay-3">
        <NuxtLink :to="localePath('/guide/getting-started')" class="btn-primary">
          {{ $t('home.get_started') }}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </NuxtLink>
        <a
          href="https://github.com/koltakov/ffa-core"
          target="_blank"
          rel="noopener"
          class="btn-secondary"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
          </svg>
          {{ $t('home.view_github') }}
        </a>
      </div>

      <!-- Install snippet -->
      <div class="hero-install reveal reveal-delay-4">
        <code class="install-code">npm install @koltakov/ffa-core</code>
        <button class="copy-btn" @click="copy" :title="copied ? 'Copied!' : 'Copy'">
          <svg v-if="!copied" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
          <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const localePath = useLocalePath()
const { copy: copyText, copied } = useClipboard({ legacy: true })

function copy() {
  copyText('npm install @koltakov/ffa-core')
}

// Scroll-reveal
onMounted(() => {
  const els = document.querySelectorAll('.hero .reveal')
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
    { threshold: 0.1 }
  )
  els.forEach((el) => io.observe(el))
  // Hero is always in view — trigger immediately
  setTimeout(() => els.forEach((el) => el.classList.add('visible')), 50)
})
</script>

<style scoped>
/* ── Section ─────────────────────────────────────────────── */
.hero {
  position: relative;
  overflow: hidden;
  padding: 100px 24px 120px;
  text-align: center;
}

/* ── Animated blobs ──────────────────────────────────────── */
.hero-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.35;
}

.dark .blob { opacity: 0.25; }

.blob-1 {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, #6366f1, transparent 70%);
  top: -100px;
  left: -100px;
  animation: drift 12s ease-in-out infinite alternate;
}

.blob-2 {
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, #22d3ee, transparent 70%);
  top: 0;
  right: -80px;
  animation: drift 15s ease-in-out infinite alternate-reverse;
}

.blob-3 {
  width: 350px;
  height: 350px;
  background: radial-gradient(circle, #818cf8, transparent 70%);
  bottom: -60px;
  left: 40%;
  animation: drift 10s ease-in-out infinite alternate;
}

@keyframes drift {
  from { transform: translate(0, 0) scale(1); }
  to   { transform: translate(40px, 30px) scale(1.08); }
}

/* Subtle grid */
.grid-overlay {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(var(--color-border) 1px, transparent 1px),
    linear-gradient(90deg, var(--color-border) 1px, transparent 1px);
  background-size: 48px 48px;
  opacity: 0.4;
  mask-image: radial-gradient(ellipse 80% 60% at 50% 50%, black 30%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 80% 60% at 50% 50%, black 30%, transparent 100%);
}

/* ── Content ─────────────────────────────────────────────── */
.hero-inner {
  position: relative;
  z-index: 1;
  max-width: 760px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}

/* Badge */
.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 99px;
  border: 1px solid var(--color-border);
  background: var(--color-bg-card);
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-muted);
  text-decoration: none;
  transition: border-color 0.2s ease, color 0.2s ease;
}

.hero-badge:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.badge-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 6px #22c55e;
  animation: pulse-dot 2s ease-in-out infinite;
}

@keyframes pulse-dot {
  0%, 100% { opacity: 1; transform: scale(1); }
  50%       { opacity: 0.6; transform: scale(0.85); }
}

/* Title */
.hero-title {
  margin: 0;
  font-size: clamp(40px, 7vw, 72px);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -2px;
  color: var(--color-text);
}

/* Sub */
.hero-sub {
  margin: 0;
  font-size: clamp(15px, 2vw, 18px);
  line-height: 1.6;
  color: var(--color-text-muted);
  max-width: 560px;
}

/* CTAs */
.hero-ctas {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 11px 24px;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  background: var(--color-primary);
  color: #fff;
  text-decoration: none;
  transition: background-color 0.2s ease, transform 0.15s ease, box-shadow 0.2s ease;
  box-shadow: 0 4px 16px var(--color-primary-soft);
}

.btn-primary:hover {
  background: var(--color-primary-hover);
  transform: translateY(-1px);
  box-shadow: 0 6px 24px rgba(99, 102, 241, 0.4);
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 24px;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  border: 1px solid var(--color-border);
  background: var(--color-bg-card);
  color: var(--color-text);
  text-decoration: none;
  transition: border-color 0.2s ease, background-color 0.2s ease, transform 0.15s ease;
}

.btn-secondary:hover {
  border-color: var(--color-primary);
  background: var(--color-primary-soft);
  transform: translateY(-1px);
}

/* Install */
.hero-install {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 14px 8px 16px;
  border-radius: 10px;
  border: 1px solid var(--color-border);
  background: var(--color-code-bg);
}

.install-code {
  font-family: 'JetBrains Mono', monospace;
  font-size: 13px;
  color: var(--color-text-muted);
}

.copy-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 6px;
  border: 1px solid var(--color-border);
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
  transition: color 0.15s ease, background-color 0.15s ease;
}

.copy-btn:hover {
  color: var(--color-primary);
  background: var(--color-primary-soft);
}

/* Reveal animations */
.reveal { opacity: 0; transform: translateY(20px); transition: opacity 0.6s ease, transform 0.6s ease; }
.reveal.visible { opacity: 1; transform: translateY(0); }
.reveal-delay-1 { transition-delay: 0.1s; }
.reveal-delay-2 { transition-delay: 0.2s; }
.reveal-delay-3 { transition-delay: 0.3s; }
.reveal-delay-4 { transition-delay: 0.4s; }

@media (max-width: 600px) {
  .hero { padding: 80px 20px 100px; }
  .hero-title { letter-spacing: -1px; }
}
</style>
