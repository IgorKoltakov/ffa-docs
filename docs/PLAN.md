# ffa-docs — План разработки сайта документации

> Библиотека: `@koltakov/ffa-core` — instant mock REST API for frontend development
> Стек: Nuxt 4 (уже инициализирован)
> Дата составления плана: 2026-03-03

---

## 1. Технологический стек

### Ядро
| Пакет | Версия | Назначение |
|---|---|---|
| `nuxt` | ^4 | Фреймворк (уже установлен) |
| `@nuxt/content` | ^3 | Markdown-based документация, встроенный поиск |
| `@nuxt/ui` | ^3 | UI-компоненты (построен на Tailwind v4 + Radix) |
| `@nuxtjs/color-mode` | ^3 | Светлая / тёмная тема (встроен в Nuxt UI) |

### Дополнительные модули
| Пакет | Назначение |
|---|---|
| `@nuxtjs/i18n` | Мультиязычность (EN + RU как базовые языки) |
| `nuxt-og-image` | OpenGraph-превью для страниц |
| `@vueuse/nuxt` | Утилиты (useClipboard, useScroll, usePreferredDark...) |
| `@shikijs/nuxt` | Подсветка синтаксиса в code-блоках (через Shiki) |

### Мультиязычность (бесплатно)
- **Базовый подход**: `@nuxtjs/i18n` + ручные JSON-файлы переводов для UI-элементов (кнопки, меню, подписи)
- **Контент**: Файлы в `content/en/` и `content/ru/` — переводить вручную по мере необходимости
- **Автоперевод для посетителей**: встроить Google Translate Widget (`translate.google.com/translate_a/element.js`) — бесплатно, без API-ключа, работает на клиенте
- Это сочетание даёт: фирменный переведённый UI + машинный перевод всего остального бесплатно

### Поиск
- `@nuxt/content` встроенный поиск на базе **MiniSearch** — без сервера, статически генерируется
- Открывается по `Ctrl+K` / `Cmd+K`
- Algolia DocSearch как опция в будущем (бесплатно для open source)

---

## 2. Дизайн-система и фирменный стиль

### Цветовая палитра
```
Primary:   #6366F1  (Indigo-500)     — акцент, кнопки, ссылки
Secondary: #22D3EE  (Cyan-400)       — highlights, badges
Dark BG:   #0F0F17  (почти чёрный)   — тёмная тема
Light BG:  #FAFAFA                   — светлая тема
Code BG:   #1E1E2E  (Catppuccin)     — все блоки кода
```

### Типографика
- **Заголовки**: `Inter` или `DM Sans` — современный sans-serif
- **Код**: `JetBrains Mono` или `Fira Code` — с лигатурами
- Загрузка через `@nuxt/fonts` или Google Fonts

### Дизайнерские фишки (без перебора)
1. **Animated gradient hero** — плавно анимированный mesh-градиент на главной (CSS keyframes, без библиотек)
2. **Animated terminal** — на главной странице: анимированная "печать" команд `npx ffa init` → `npx ffa dev` в терминале
3. **Scroll-reveal анимации** — компоненты появляются при скролле (через `IntersectionObserver` + CSS transitions)
4. **Floating navbar** — фиксированный хедер с `backdrop-filter: blur()` и лёгкой тенью
5. **Gradient text** — заголовки секций с CSS `background-clip: text`
6. **Code blocks** — с кнопкой Copy, названием файла, подсвеченными строками
7. **Feature cards** — карточки фич на главной с hover-эффектом (glow border)
8. **Version badge** — бейджик текущей версии `v0.16.0` рядом с названием
9. **Sidebar с прогрессом** — активный пункт меню подсвечен, показывает прогресс чтения

---

## 3. Структура страниц

```
/                           → Главная (Landing)
/guide/
  getting-started           → Быстрый старт
  installation              → Установка
  configuration             → Конфиг-файл полный
  cli                       → CLI-команды
  json-config               → JSON-формат конфига
  testing                   → Тестирование с ffa
/reference/
  field-types               → Типы полей (string, number, boolean, uuid, datetime)
  string-hints              → Все методы string()
  number-hints              → Все методы number()
  enum-field                → enumField()
  relations                 → belongsTo / hasMany / include
  nested-structures         → object() / array()
  field-rules               → .required() .optional() .min() .max() ...
  query-params              → Фильтры, пагинация, сортировка, поиск
  endpoints                 → Генерируемые эндпоинты (CRUD + system)
  response-envelope         → Формат ответа data/meta
  seed-data                 → Seed-записи
  custom-meta               → Custom meta в entity()
  error-simulation          → errorRate
  persistence               → persist
  config-validation         → Предупреждения при старте
/changelog                  → История версий
/donate                     → Поддержать проект
```

---

## 4. Страницы — детальное содержимое

---

### `/` — Главная (Landing Page)

**Hero Section**
- Анимированный градиентный фон
- Логотип / название `ffa` крупно
- Tagline: *"Stop waiting for the backend. Instant mock REST API for frontend devs."*
- Две CTA-кнопки: `Get Started →` и `GitHub ↗`
- Animated terminal с командами:
  ```
  $ npx @koltakov/ffa-core init
  $ npx ffa dev
  → FFA dev server v0.16.0 started on :3333
  ```

**Why ffa? — Feature Grid (6 карточек)**
- Zero boilerplate
- Auto CRUD (6 routes per entity)
- Smart fake data
- Typed DSL (TypeScript)
- Zod validation
- Swagger UI out of the box

**Quick Example — код**
- Блок с `ffa.config.ts` из README
- Рядом (или под ним): визуализация сгенерированных эндпоинтов

**Instant CRUD — таблица**
- Таблица с 6 HTTP-методами, наглядно и красиво

**Version & Install**
```bash
npm install @koltakov/ffa-core
# or
npx @koltakov/ffa-core init
```

**Footer**
- Навигация, GitHub, npm, версия, копирайт

---

### `/guide/getting-started`

- Требования (Node.js ≥ 18)
- Установка
- Первый конфиг (минимальный пример)
- Запуск сервера
- Первый запрос (curl / fetch)
- Ссылка на Swagger UI
- "Next steps" — ссылки на Configuration, CLI

---

### `/guide/configuration`

- Полный разбор всех опций `server:` (port, delay, persist, errorRate)
- Полный разбор `entities:` с примерами
- Интерактивная таблица всех опций с типами и дефолтами

---

### `/guide/cli`

- Таблица всех команд с флагами
- Примеры вывода в терминале
- Описание `ffa inspect` с примером вывода

---

### `/reference/query-params`

- Таблица всех операторов: `_gte`, `_lte`, `_gt`, `_lt`, `_ne`, `_in`, `_contains`
- Примеры комбинирования
- Response envelope с pagination + custom meta

---

### `/changelog`

- По версиям: v0.16.0, v0.15.0, v0.14.0...
- Для каждой версии: дата, что добавлено, что исправлено
- Версии совпадают с версиями npm-пакета

**Разделение по версиям**
- В `@nuxt/content` контент организован в `content/v0.16/`, `content/v0.15/` и т.д.
- В хедере: dropdown-переключатель версий
- URL-схема: `/v0.16/guide/...` или параметр в query

---

### `/donate` — Страница доната

**Что должно быть:**
- Короткий текст: "Если ffa экономит тебе время — поддержи проект"
- Секция с методами доната (карточки):
  - **GitHub Sponsors** — https://github.com/sponsors/[username]
  - **Buy Me a Coffee** — https://buymeacoffee.com/[username]
  - **Ko-fi** — https://ko-fi.com/[username]
  - **PayPal** — донат через PayPal
- Каждая карточка: логотип платформы, название, краткое описание, кнопка-ссылка
- Секция "Other ways to support": поставить звезду на GitHub, рассказать друзьям, открыть PR

---

## 5. Навигация (Header)

```
[ffa logo]  Docs  Guide  Reference  Changelog  Donate   [🔍 Search]  [🌙 Theme]  [v0.16 ▾]  [GitHub]
```

- Лого + название слева
- Основные ссылки по центру / слева
- Справа: поиск (`Ctrl+K`), переключатель темы, переключатель версии, GitHub-иконка
- На мобильном: бургер-меню

---

## 6. Sidebar (для страниц документации)

```
Guide
  ├─ Getting Started
  ├─ Installation
  ├─ Configuration
  ├─ CLI
  ├─ JSON Config
  └─ Testing

Reference
  ├─ Field Types
  ├─ String Hints
  ├─ Number Hints
  ├─ Enum Field
  ├─ Relations
  ├─ Nested Structures
  ├─ Field Rules
  ├─ Query Params
  ├─ Endpoints
  ├─ Response Envelope
  ├─ Seed Data
  ├─ Custom Meta
  ├─ Error Simulation
  ├─ Persistence
  └─ Config Validation
```

- Активный пункт подсвечен индиго-полоской слева
- Плавный скролл к секции при клике
- На мобильном — выезжающая панель

---

## 7. Мультиязычность — реализация

### Файловая структура
```
content/
  en/
    guide/
      getting-started.md
      ...
    reference/
      ...
  ru/
    guide/
      getting-started.md
      ...
```

### UI-переводы
```
locales/
  en.json    { "nav.docs": "Docs", "nav.guide": "Guide", ... }
  ru.json    { "nav.docs": "Документация", "nav.guide": "Гайд", ... }
```

### Переключатель языка
- В хедере: `EN | RU` или dropdown с флагами
- URL-схема: `/en/guide/...` и `/ru/guide/...`

### Google Translate виджет (для остальных языков)
- Добавить Google Translate element для остальных языков (бесплатно, без ключа)
- Показывать только если выбранный язык ≠ EN и ≠ RU

---

## 8. Структура файлов проекта

```
ffa-docs/
├── app/
│   ├── app.vue
│   ├── layouts/
│   │   ├── default.vue      # с sidebar
│   │   └── landing.vue      # без sidebar
│   ├── pages/
│   │   ├── index.vue        # Landing
│   │   ├── donate.vue       # Donate
│   │   ├── changelog.vue    # Changelog
│   │   └── [...slug].vue    # Все doc-страницы через @nuxt/content
│   ├── components/
│   │   ├── AppHeader.vue
│   │   ├── AppFooter.vue
│   │   ├── AppSidebar.vue
│   │   ├── DocSearch.vue    # Ctrl+K поиск
│   │   ├── VersionSwitcher.vue
│   │   ├── LangSwitcher.vue
│   │   ├── home/
│   │   │   ├── HeroSection.vue
│   │   │   ├── FeaturesGrid.vue
│   │   │   ├── TerminalDemo.vue
│   │   │   └── QuickExample.vue
│   │   └── ui/
│   │       ├── CodeBlock.vue
│   │       └── DonateCard.vue
│   └── assets/
│       └── css/
│           └── main.css
├── content/
│   ├── en/
│   │   ├── guide/
│   │   └── reference/
│   └── ru/
│       ├── guide/
│       └── reference/
├── locales/
│   ├── en.json
│   └── ru.json
├── public/
│   └── logo.svg
├── docs/
│   └── PLAN.md              # этот файл
├── nuxt.config.ts
└── package.json
```

---

## 9. Порядок реализации (этапы)

### Этап 1 — Фундамент ✅ ВЫПОЛНЕН
- [x] Установить `@nuxt/content`, `@nuxt/ui`, `@nuxtjs/i18n`, `@vueuse/nuxt`, `better-sqlite3`
- [x] Настроить `nuxt.config.ts` (модули, colorMode, i18n, content)
- [x] Настроить CSS-переменные для цветовой палитры (`app/assets/css/main.css`)
- [x] Создать базовые layout'ы (`landing.vue` без sidebar, `default.vue` с sidebar)
- [x] `AppHeader.vue` — лого, навигация, поиск-кнопка, переключатель темы, языка, GitHub
- [x] `ThemeToggle.vue` — переключение dark/light через `useColorMode`
- [x] `LangSwitcher.vue` — dropdown EN/RU через `@nuxtjs/i18n`
- [x] `AppSidebar.vue` — полная навигация Guide + Reference с active-state
- [x] `AppFooter.vue` — бренд, ссылки, копирайт
- [x] `DocSearch.vue` — модальное окно поиска с `Ctrl+K`, интеграция с `@nuxt/content`
- [x] `content.config.ts` — конфигурация коллекций (`docs_en`, `docs_ru`)
- [x] `locales/en.json` и `locales/ru.json` — переводы UI
- [x] `public/logo.svg` — SVG-логотип с градиентом
- [x] `app/pages/index.vue` — заглушка главной страницы

### Этап 2 — Landing Page ✅ ВЫПОЛНЕН
- [x] HeroSection с анимированным градиентом (blobs + grid overlay + reveal)
- [x] TerminalSection + TerminalDemo (анимированная "печать" команд, IntersectionObserver)
- [x] FeaturesGrid (6 карточек с hover glow, staggered reveal)
- [x] QuickExample (код с подсветкой + таблица эндпоинтов, кнопка Copy)
- [x] CtaBanner (секция призыва к действию)
- [x] AppFooter (бренд + колонки навигации)

### Этап 3 — Документация ✅ ВЫПОЛНЕН
- [x] Настроить `@nuxt/content` с версионированием
- [x] AppSidebar с навигацией и active-state
- [x] Написать контент в Markdown (6 Guide + 15 Reference страниц)
- [x] CodeBlock с подсветкой и копированием (`app/components/ui/CodeBlock.vue`)
- [x] Страница `[...slug].vue` с TOC, prev/next, active headings
- [x] Prose CSS стили для рендеринга контента
- [x] Глобальный поиск (Ctrl+K, DocSearch.vue)

### Этап 4 — Дополнительные страницы
- [x] /changelog — история версий
- [x] /donate — карточки платформ доната

### Этап 5 — Финальная полировка
- [ ] Scroll-reveal анимации
- [ ] OG-изображения (`nuxt-og-image`)
- [ ] SEO мета-теги
- [ ] Мобильная адаптация
- [ ] Google Translate виджет

---

## 10. Ресурсы и ссылки

- npm: `https://www.npmjs.com/package/@koltakov/ffa-core`
- GitHub: `https://github.com/[username]/ffa-core`
- Nuxt Content docs: `https://content.nuxt.com`
- Nuxt UI docs: `https://ui.nuxt.com`
- nuxtjs/i18n: `https://i18n.nuxtjs.org`
- Donate: GitHub Sponsors / Ko-fi / Buy Me a Coffee

---

*Этот план — живой документ. По мере реализации он будет обновляться.*
