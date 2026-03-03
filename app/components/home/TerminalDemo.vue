<template>
  <div class="terminal-wrap reveal" ref="wrapRef">
    <!-- Window chrome -->
    <div class="terminal-titlebar">
      <span class="dot dot-red" />
      <span class="dot dot-yellow" />
      <span class="dot dot-green" />
      <span class="terminal-title">bash</span>
    </div>

    <!-- Body -->
    <div class="terminal-body">
      <div
        v-for="(line, i) in visibleLines"
        :key="i"
        class="terminal-line"
        :class="line.type"
      >
        <span v-if="line.type === 'cmd'" class="prompt">$ </span>
        <span class="line-text">{{ line.text }}<span v-if="line.typing" class="cursor">▋</span></span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Line {
  text: string
  type: 'cmd' | 'out' | 'blank' | 'heading'
  typing?: boolean
}

const SCRIPT: Line[] = [
  { type: 'cmd',  text: 'npx @koltakov/ffa-core init' },
  { type: 'out',  text: '  ✔ Created ffa.config.ts' },
  { type: 'blank', text: '' },
  { type: 'cmd',  text: 'npx ffa dev' },
  { type: 'blank', text: '' },
  { type: 'heading', text: '  FFA dev server  v0.16.0' },
  { type: 'blank', text: '' },
  { type: 'out',  text: '  Entity    Count  Route' },
  { type: 'out',  text: '  ────────────────────────────────────' },
  { type: 'out',  text: '  User         20  http://localhost:3333/users' },
  { type: 'out',  text: '  Post         50  http://localhost:3333/posts' },
  { type: 'out',  text: '  Tag          15  http://localhost:3333/tags' },
  { type: 'blank', text: '' },
  { type: 'out',  text: '  delay      200–600ms' },
  { type: 'out',  text: '  docs    http://localhost:3333/docs' },
  { type: 'blank', text: '' },
  { type: 'out',  text: '  GET    /users              200  14ms' },
  { type: 'out',  text: '  POST   /posts              201  312ms' },
  { type: 'out',  text: '  GET    /posts/abc-123      404  8ms' },
]

const visibleLines = ref<Line[]>([])
const wrapRef = ref<HTMLElement>()
let started = false

async function runAnimation() {
  for (let i = 0; i < SCRIPT.length; i++) {
    const line = SCRIPT[i]

    if (line.type === 'cmd') {
      // Type character by character
      visibleLines.value.push({ ...line, text: '', typing: true })
      const idx = visibleLines.value.length - 1
      for (let c = 0; c <= line.text.length; c++) {
        visibleLines.value[idx] = { ...line, text: line.text.slice(0, c), typing: true }
        await delay(40 + Math.random() * 30)
      }
      visibleLines.value[idx] = { ...line, typing: false }
      await delay(400)
    } else if (line.type === 'blank') {
      visibleLines.value.push(line)
      await delay(60)
    } else {
      visibleLines.value.push(line)
      await delay(80)
    }
  }
}

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms))
}

onMounted(() => {
  const io = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && !started) {
        started = true
        wrapRef.value?.classList.add('visible')
        runAnimation()
      }
    },
    { threshold: 0.3 }
  )
  if (wrapRef.value) io.observe(wrapRef.value)
})
</script>

<style scoped>
.terminal-wrap {
  width: 100%;
  max-width: 640px;
  margin: 0 auto;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--color-border);
  background: #1e1e2e;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255,255,255,0.05);
  font-family: 'JetBrains Mono', monospace;
}

/* Titlebar */
.terminal-titlebar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 12px 16px;
  background: #181825;
  border-bottom: 1px solid #313244;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}
.dot-red    { background: #f38ba8; }
.dot-yellow { background: #f9e2af; }
.dot-green  { background: #a6e3a1; }

.terminal-title {
  margin-left: 8px;
  font-size: 12px;
  color: #6c7086;
}

/* Body */
.terminal-body {
  padding: 20px;
  min-height: 280px;
  font-size: 13px;
  line-height: 1.7;
}

.terminal-line {
  white-space: pre;
  overflow: hidden;
}

.terminal-line.cmd .prompt {
  color: #a6e3a1;
  user-select: none;
}

.terminal-line.cmd .line-text {
  color: #cdd6f4;
}

.terminal-line.out .line-text {
  color: #a6adc8;
}

.terminal-line.heading .line-text {
  color: #cba6f7;
  font-weight: 600;
}

.terminal-line.blank {
  height: 0.5em;
  display: block;
}

/* Blinking cursor */
.cursor {
  display: inline-block;
  color: #89b4fa;
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0; }
}

/* Reveal */
.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}
</style>
