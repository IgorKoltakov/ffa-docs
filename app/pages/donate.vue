<template>
  <div class="donate-page">
    <!-- Hero -->
    <section class="donate-hero">
      <div class="hero-icon">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </div>
      <h1 class="hero-title">Support ffa</h1>
      <p class="hero-sub">
        If ffa saves you time, consider buying me a coffee.<br>
        It helps keep the project alive and growing.
      </p>
    </section>

    <!-- Donate cards -->
    <section class="donate-cards">
      <a
        v-for="platform in platforms"
        :key="platform.name"
        :href="platform.url"
        target="_blank"
        rel="noopener noreferrer"
        class="donate-card"
        :class="platform.key"
      >
        <div class="card-icon" v-html="platform.icon" />
        <div class="card-body">
          <p class="card-name">{{ platform.name }}</p>
          <p class="card-desc">{{ platform.desc }}</p>
        </div>
        <span class="card-cta">{{ platform.cta }}</span>
        <svg class="card-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M7 17L17 7M17 7H7M17 7v10"/>
        </svg>
      </a>
    </section>

    <!-- Other ways -->
    <section class="other-section">
      <h2 class="other-title">Other ways to support</h2>
      <div class="other-grid">
        <div v-for="item in otherWays" :key="item.label" class="other-card">
          <div class="other-icon" v-html="item.icon" />
          <div>
            <p class="other-label">{{ item.label }}</p>
            <p class="other-desc">{{ item.desc }}</p>
          </div>
          <component
            :is="item.href ? 'a' : 'div'"
            v-if="item.href"
            :href="item.href"
            target="_blank"
            rel="noopener noreferrer"
            class="other-link"
          >
            {{ item.action }}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M7 17L17 7M17 7H7M17 7v10"/>
            </svg>
          </component>
        </div>
      </div>
    </section>

    <!-- Thank you note -->
    <section class="thankyou">
      <p>Thank you for using ffa. Every bit of support means a lot.</p>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'landing' })

useHead({
  title: 'Donate — ffa',
  meta: [{ name: 'description', content: 'Support ffa development. If ffa saves you time, consider buying me a coffee.' }],
})

const platforms = [
  {
    key: 'github',
    name: 'GitHub Sponsors',
    desc: 'Sponsor directly on GitHub. One-time or monthly.',
    cta: 'Sponsor',
    url: 'https://github.com/sponsors/koltakov',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>`,
  },
  {
    key: 'coffee',
    name: 'Buy Me a Coffee',
    desc: 'Quick one-time donation, no account needed.',
    cta: 'Buy a coffee',
    url: 'https://buymeacoffee.com/koltakov',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M20.216 6.415l-.132-.666c-.119-.598-.388-1.163-1.001-1.379-.197-.069-.42-.098-.57-.241-.152-.143-.196-.366-.231-.572-.065-.378-.125-.756-.192-1.133-.057-.325-.102-.69-.25-.987-.195-.4-.597-.634-.996-.788a5.723 5.723 0 00-.626-.194c-1-.263-2.05-.36-3.077-.416a25.834 25.834 0 00-3.7.062c-.915.083-1.88.184-2.75.5-.318.116-.646.256-.888.501-.297.302-.393.77-.177 1.146.154.267.415.456.692.58.36.162.737.284 1.107.386 1.orchid 2-.26.569-.275 1.167-.233 1.758.019.272.09.55.232.784.153.246.382.404.64.5.3.11.612.173.93.195.78.056 1.562.026 2.34-.01 1.435-.064 2.862-.196 4.285-.305.664-.05 1.33-.099 1.99-.148l.51-.04.132.666c.172.869.453 1.693.916 2.427.388.619.92 1.143 1.558 1.505.631.358 1.34.55 2.063.55.427 0 .858-.06 1.273-.183.83-.242 1.563-.743 2.054-1.412.506-.69.758-1.538.758-2.392 0-1.11-.41-2.18-1.14-2.99z"/></svg>`,
  },
  {
    key: 'kofi',
    name: 'Ko-fi',
    desc: 'Support with a coffee or monthly membership.',
    cta: 'Support',
    url: 'https://ko-fi.com/koltakov',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M23.881 8.948c-.773-4.085-4.859-4.593-4.859-4.593H.723c-.604 0-.679.798-.679.798s-.082 7.324-.022 11.822c.164 2.424 2.586 2.672 2.586 2.672s8.267-.023 11.966-.049c2.438-.426 2.683-2.566 2.658-3.734 4.352.24 7.422-2.831 6.649-6.916zm-11.062 3.511c-1.246 1.453-4.011 3.976-4.011 3.976s-.121.119-.31.023c-.076-.057-.108-.09-.108-.09-.443-.441-3.368-3.049-4.034-3.954-.709-.965-1.041-2.7-.091-3.71.951-1.01 3.005-1.086 4.363.407 0 0 1.565-1.782 3.468-.963 1.904.82 1.832 3.011.723 4.311zm6.173.478c-.928.116-1.682-.652-1.682-.652s.153 1.479-1.773 1.027c0 0-.61-.169-.701-.585-.09-.416.201-.814.201-.814l.026-.024c.468-.555.755-1.295.755-2.11 0-1.79-1.45-3.24-3.24-3.24-1.79 0-3.24 1.45-3.24 3.24 0 .815.287 1.555.755 2.11l.026.024s.291.398.201.814c-.091.416-.701.585-.701.585-1.926.452-1.773-1.027-1.773-1.027s-.754.768-1.682.652c-.928-.116-1.299-.99-1.299-.99s.358 3.242 3.75 3.242c3.393 0 3.75-3.242 3.75-3.242s.372.874-.3.99z"/></svg>`,
  },
  {
    key: 'paypal',
    name: 'PayPal',
    desc: 'Send a donation via PayPal.',
    cta: 'Donate',
    url: 'https://paypal.me/koltakov',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M7.076 21.337H2.47a.641.641 0 01-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 00-.607-.541c-.013.076-.026.175-.041.254-.93 4.778-4.005 7.201-9.138 7.201h-2.19a.563.563 0 00-.556.479l-1.187 7.527h-.506l-.24 1.516a.56.56 0 00.554.647h3.882c.46 0 .85-.334.922-.788.06-.26.76-4.852.816-5.09a.932.932 0 01.923-.788h.58c3.76 0 6.705-1.528 7.565-5.946.36-1.847.174-3.388-.777-4.471z"/></svg>`,
  },
]

const otherWays = [
  {
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    label: 'Star on GitHub',
    desc: 'Give the repo a star — it helps ffa get discovered.',
    action: 'Star',
    href: 'https://github.com/koltakov/ffa-core',
  },
  {
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13"/></svg>`,
    label: 'Share with others',
    desc: 'Tell your team, write a blog post, or mention it on social media.',
    action: null,
    href: null,
  },
  {
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
    label: 'Report bugs',
    desc: 'Found an issue? Open a GitHub issue — it helps improve ffa for everyone.',
    action: 'Open issue',
    href: 'https://github.com/koltakov/ffa-core/issues',
  },
  {
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
    label: 'Contribute',
    desc: 'Open a PR — new field types, bug fixes, or docs improvements are all welcome.',
    action: 'Contribute',
    href: 'https://github.com/koltakov/ffa-core/pulls',
  },
]
</script>

<style scoped>
.donate-page {
  max-width: 760px;
  margin: 0 auto;
  padding: 60px 24px 100px;
}

/* Hero */
.donate-hero {
  text-align: center;
  padding: 20px 0 56px;
}

.hero-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 72px;
  height: 72px;
  border-radius: 20px;
  background: linear-gradient(135deg, var(--color-primary-soft), rgba(239,68,68,0.1));
  border: 1px solid var(--color-border);
  margin-bottom: 20px;
  color: #ef4444;
}

.hero-title {
  margin: 0 0 12px;
  font-size: 40px;
  font-weight: 700;
  letter-spacing: -0.5px;
  color: var(--color-text);
}

.hero-sub {
  margin: 0;
  font-size: 16px;
  color: var(--color-text-muted);
  line-height: 1.7;
}

/* Donate cards */
.donate-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 64px;
}

.donate-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  border-radius: 14px;
  border: 1px solid var(--color-border);
  background: var(--color-bg-card);
  text-decoration: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  position: relative;
  overflow: hidden;
}

.donate-card::before {
  content: '';
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.donate-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(0,0,0,0.12);
}

.donate-card.github:hover  { border-color: #6e7681; }
.donate-card.coffee:hover  { border-color: #FFDD00; box-shadow: 0 8px 30px rgba(255,221,0,0.15); }
.donate-card.kofi:hover    { border-color: #29abe0; box-shadow: 0 8px 30px rgba(41,171,224,0.15); }
.donate-card.paypal:hover  { border-color: #003087; box-shadow: 0 8px 30px rgba(0,48,135,0.1); }

.card-icon {
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background: var(--color-bg-secondary);
}

.donate-card.github  .card-icon { color: var(--color-text); }
.donate-card.coffee  .card-icon { color: #FFDD00; }
.donate-card.kofi    .card-icon { color: #29abe0; }
.donate-card.paypal  .card-icon { color: #003087; }

.dark .donate-card.paypal .card-icon { color: #009cde; }

.card-body {
  flex: 1;
  min-width: 0;
}

.card-name {
  margin: 0 0 3px;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
}

.card-desc {
  margin: 0;
  font-size: 12px;
  color: var(--color-text-muted);
  line-height: 1.4;
}

.card-cta {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-primary);
  white-space: nowrap;
}

.card-arrow {
  color: var(--color-text-muted);
  flex-shrink: 0;
  opacity: 0;
  transform: translate(-4px, 4px);
  transition: opacity 0.2s, transform 0.2s;
}

.donate-card:hover .card-arrow {
  opacity: 1;
  transform: translate(0, 0);
}

/* Other ways */
.other-section {
  margin-bottom: 48px;
}

.other-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--color-text);
  margin: 0 0 20px;
  letter-spacing: -0.3px;
}

.other-grid {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.other-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border-radius: 10px;
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  transition: background-color 0.15s;
}

.other-card:hover {
  background: var(--color-bg-secondary);
}

.other-icon {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: var(--color-bg-secondary);
  color: var(--color-primary);
  flex-shrink: 0;
}

.other-label {
  margin: 0 0 2px;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
}

.other-desc {
  margin: 0;
  font-size: 12px;
  color: var(--color-text-muted);
  line-height: 1.4;
}

.other-link {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-primary);
  text-decoration: none;
  padding: 6px 12px;
  border: 1px solid var(--color-primary-soft);
  border-radius: 8px;
  background: var(--color-primary-soft);
  white-space: nowrap;
  transition: background-color 0.15s, border-color 0.15s;
  flex-shrink: 0;
}

.other-link:hover {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: #fff;
}

/* Thank you */
.thankyou {
  text-align: center;
  padding: 32px;
  border-radius: 14px;
  background: var(--color-primary-soft);
  border: 1px solid rgba(99,102,241,0.2);
}

.thankyou p {
  margin: 0;
  font-size: 15px;
  color: var(--color-text-muted);
}

/* Mobile */
@media (max-width: 600px) {
  .donate-cards {
    grid-template-columns: 1fr;
  }

  .hero-title { font-size: 30px; }

  .donate-card {
    flex-wrap: wrap;
  }

  .card-cta, .card-arrow {
    display: none;
  }
}
</style>
