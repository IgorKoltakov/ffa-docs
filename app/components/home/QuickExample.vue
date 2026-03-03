<template>
  <section class="quick-section">
    <div class="quick-inner">
      <div class="section-header reveal" ref="headerRef">
        <p class="section-label">Quick Start</p>
        <h2 class="section-title">Up and running in <span class="gradient-text">60 seconds</span></h2>
        <p class="section-sub">Describe your data once, get a full REST API instantly.</p>
      </div>

      <div class="quick-grid">
        <!-- Code block -->
        <div class="code-panel reveal" ref="codeRef">
          <div class="code-header">
            <div class="code-dots">
              <span /><span /><span />
            </div>
            <span class="code-filename">ffa.config.ts</span>
            <button class="code-copy" @click="copyCode" :title="copied ? 'Copied!' : 'Copy'">
              <svg v-if="!copied" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
              </svg>
              <svg v-else width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M20 6 9 17l-5-5"/>
              </svg>
            </button>
          </div>
          <pre class="code-body"><code><span class="kw">import</span> <span class="op">{</span> defineConfig<span class="op">,</span> entity<span class="op">,</span> string<span class="op">,</span> number<span class="op">,</span> enumField <span class="op">}</span>
  <span class="kw">from</span> <span class="str">'@koltakov/ffa-core'</span>

<span class="kw">export default</span> defineConfig<span class="op">({</span>
  server<span class="op">:</span> <span class="op">{</span>
    port<span class="op">:</span> <span class="num">3333</span><span class="op">,</span>
    delay<span class="op">:</span> <span class="op">[</span><span class="num">200</span><span class="op">,</span> <span class="num">600</span><span class="op">],</span>
    persist<span class="op">:</span> <span class="bool">true</span><span class="op">,</span>
  <span class="op">},</span>
  entities<span class="op">:</span> <span class="op">{</span>
    Post<span class="op">:</span> entity<span class="op">({</span>
      title<span class="op">:</span>    string<span class="op">().</span>sentence<span class="op">().</span>required<span class="op">(),</span>
      status<span class="op">:</span>   enumField<span class="op">([</span><span class="str">'draft'</span><span class="op">,</span> <span class="str">'published'</span><span class="op">]),</span>
      price<span class="op">:</span>    number<span class="op">().</span>price<span class="op">().</span>required<span class="op">(),</span>
    <span class="op">},</span> <span class="op">{</span> count<span class="op">:</span> <span class="num">50</span> <span class="op">}),</span>
  <span class="op">},</span>
<span class="op">})</span></code></pre>
        </div>

        <!-- Endpoints table -->
        <div class="endpoints-panel reveal" ref="endpointsRef">
          <p class="endpoints-label">Generated endpoints</p>
          <div class="endpoints-list">
            <div v-for="ep in endpoints" :key="ep.method + ep.path" class="endpoint-row">
              <span class="method" :class="ep.method.toLowerCase()">{{ ep.method }}</span>
              <span class="ep-path">/posts{{ ep.path }}</span>
              <span class="ep-desc">{{ ep.desc }}</span>
            </div>
          </div>

          <div class="endpoints-note">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            Names are auto-pluralized: <code>Post</code> → <code>/posts</code>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { copy: copyText, copied } = useClipboard({ legacy: true })

const CODE = `import { defineConfig, entity, string, number, enumField }
  from '@koltakov/ffa-core'

export default defineConfig({
  server: { port: 3333, delay: [200, 600], persist: true },
  entities: {
    Post: entity({
      title:  string().sentence().required(),
      status: enumField(['draft', 'published']),
      price:  number().price().required(),
    }, { count: 50 }),
  },
})`

function copyCode() { copyText(CODE) }

const endpoints = [
  { method: 'GET',    path: '',      desc: 'List all posts' },
  { method: 'GET',    path: '/:id',  desc: 'Get single post' },
  { method: 'POST',   path: '',      desc: 'Create a post' },
  { method: 'PUT',    path: '/:id',  desc: 'Full replace' },
  { method: 'PATCH',  path: '/:id',  desc: 'Partial update' },
  { method: 'DELETE', path: '/:id',  desc: 'Delete a post' },
]

const headerRef = ref<HTMLElement>()
const codeRef = ref<HTMLElement>()
const endpointsRef = ref<HTMLElement>()

onMounted(() => {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
    { threshold: 0.15 }
  )
  ;[headerRef.value, codeRef.value, endpointsRef.value].forEach((el) => el && io.observe(el))
})
</script>

<style scoped>
.quick-section {
  padding: 80px 24px;
}

.quick-inner {
  max-width: 1100px;
  margin: 0 auto;
}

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
  margin: 0 0 12px;
  font-size: clamp(24px, 4vw, 36px);
  font-weight: 700;
  letter-spacing: -0.5px;
  color: var(--color-text);
}

.section-sub {
  margin: 0;
  font-size: 15px;
  color: var(--color-text-muted);
}

/* Grid */
.quick-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  align-items: start;
}

/* Code panel */
.code-panel {
  border-radius: 12px;
  border: 1px solid var(--color-border);
  background: #1e1e2e;
  overflow: hidden;
}

.code-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: #181825;
  border-bottom: 1px solid #313244;
}

.code-dots {
  display: flex;
  gap: 5px;
}
.code-dots span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #313244;
}

.code-filename {
  flex: 1;
  font-family: 'JetBrains Mono', monospace;
  font-size: 12px;
  color: #6c7086;
}

.code-copy {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border: 1px solid #313244;
  border-radius: 5px;
  background: transparent;
  color: #6c7086;
  cursor: pointer;
  transition: color 0.15s, border-color 0.15s;
}
.code-copy:hover {
  color: #cdd6f4;
  border-color: #6c7086;
}

.code-body {
  margin: 0;
  padding: 20px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 13px;
  line-height: 1.75;
  overflow-x: auto;
  color: #cdd6f4;
}

/* Syntax highlight tokens */
.kw   { color: #cba6f7; }
.str  { color: #a6e3a1; }
.num  { color: #fab387; }
.bool { color: #fab387; }
.op   { color: #89dceb; }

/* Endpoints panel */
.endpoints-panel {
  display: flex;
  flex-direction: column;
  gap: 0;
  border-radius: 12px;
  border: 1px solid var(--color-border);
  background: var(--color-bg-card);
  overflow: hidden;
}

.endpoints-label {
  margin: 0;
  padding: 14px 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: var(--color-text-muted);
  border-bottom: 1px solid var(--color-border);
}

.endpoints-list {
  display: flex;
  flex-direction: column;
}

.endpoint-row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 11px 20px;
  border-bottom: 1px solid var(--color-border);
  transition: background-color 0.15s ease;
}

.endpoint-row:last-child {
  border-bottom: none;
}

.endpoint-row:hover {
  background: var(--color-bg-secondary);
}

.method {
  font-family: 'JetBrains Mono', monospace;
  font-size: 12px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 5px;
  min-width: 62px;
  text-align: center;
}

.method.get    { background: rgba(34,197,94,0.15);  color: #22c55e; }
.method.post   { background: rgba(99,102,241,0.15); color: #818cf8; }
.method.put    { background: rgba(234,179,8,0.15);  color: #eab308; }
.method.patch  { background: rgba(234,179,8,0.1);   color: #ca8a04; }
.method.delete { background: rgba(239,68,68,0.15);  color: #ef4444; }

.ep-path {
  font-family: 'JetBrains Mono', monospace;
  font-size: 13px;
  color: var(--color-text);
  flex: 1;
}

.ep-desc {
  font-size: 12px;
  color: var(--color-text-muted);
}

.endpoints-note {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 12px 20px;
  font-size: 12px;
  color: var(--color-text-muted);
  background: var(--color-bg-secondary);
  border-top: 1px solid var(--color-border);
}

.endpoints-note code {
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  background: var(--color-code-bg);
  border: 1px solid var(--color-border);
  border-radius: 4px;
  padding: 1px 5px;
  color: var(--color-primary);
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

@media (max-width: 860px) {
  .quick-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .quick-section { padding: 60px 16px; }
  .ep-desc { display: none; }
}
</style>
