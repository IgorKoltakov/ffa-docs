import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    docs_en: defineCollection({
      type: 'page',
      source: 'en/**/*.md',
      schema: z.object({
        title: z.string(),
        description: z.string().optional(),
        version: z.string().optional(),
      }),
    }),
    docs_ru: defineCollection({
      type: 'page',
      source: 'ru/**/*.md',
      schema: z.object({
        title: z.string(),
        description: z.string().optional(),
        version: z.string().optional(),
      }),
    }),
  },
})
