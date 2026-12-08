import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export const productSchema = z.object({
  title: z.string().min(1),
  status: z.enum(['draft', 'published']).default('published'),
  category: z.enum([
    'newborn-baby',
    'mens-fashion',
    'kids-girls',
    'home-essentials',
    'formal-wear',
    'women-accessories',
    'footwear',
    'fragrances',
    'cosmetics',
    'toys',
    'electronics',
    'tools',
    'beauty-personal-care',
    'stationery-craft',
    'birthday-party',
  ]),
  subcategory: z.string().min(1),
  collectionHandle: z.string().min(1),
  tags: z.array(z.string()).default([]),
  price: z.number().nonnegative(),
  compareAtPrice: z.number().nonnegative().optional(),
  imageUrl: fields.url(),
  gallery: z.array(fields.url()).default([]),
  available: z.boolean(),
  variants: z.array(z.object({ label: z.string(), available: z.boolean() })).default([]),
  sourceUrl: fields.url(),
  description: fields.textarea().optional(),
  featured: z.boolean().default(false),
})

export type CatalogProductData = z.infer<typeof productSchema>

export default defineConfig({
  collections: {
    products: defineCollection({
      label: 'Products',
      body: false,
      titleField: 'title',
      schema: productSchema,
    }),
  },
})
