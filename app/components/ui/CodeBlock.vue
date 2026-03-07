<template>
  <div class="code-block">
    <!-- Header -->
    <div class="cb-header">
      <div class="cb-dots">
        <span /><span /><span />
      </div>
      <span v-if="filename" class="cb-filename">{{ filename }}</span>
      <span v-if="lang && !filename" class="cb-lang">{{ lang }}</span>
      <button class="cb-copy" :title="copied ? 'Copied!' : 'Copy'" @click="doCopy">
        <svg v-if="!copied" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
        <svg v-else width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </button>
    </div>

    <!-- Code -->
    <pre class="cb-pre"><code class="cb-code"><slot /></code></pre>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  filename?: string
  lang?: string
  code?: string
}>()

const { copy, copied } = useClipboard({ legacy: true })

function doCopy() {
  const text = props.code || document.querySelector('.cb-code')?.textContent || ''
  copy(text)
}
</script>

<style scoped>
.code-block {
  border-radius: 12px;
  border: 1px solid var(--color-code-border);
  background: var(--color-code-bg);
  overflow: hidden;
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
}

.cb-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: color-mix(in srgb, var(--color-code-bg) 85%, #000);
  border-bottom: 1px solid var(--color-code-border);
}

.cb-dots {
  display: flex;
  gap: 5px;
}

.cb-dots span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--color-border);
}

.cb-filename,
.cb-lang {
  flex: 1;
  font-size: 12px;
  color: var(--color-text-muted);
}

.cb-copy {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border: 1px solid var(--color-code-border);
  border-radius: 5px;
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
  transition: color 0.15s, border-color 0.15s;
}

.cb-copy:hover {
  color: var(--color-text);
  border-color: var(--color-text-muted);
}

.cb-pre {
  margin: 0;
  padding: 20px;
  overflow-x: auto;
  font-size: 13px;
  line-height: 1.75;
  color: var(--color-text);
}

.cb-code {
  font-family: inherit;
  font-size: inherit;
}
</style>
