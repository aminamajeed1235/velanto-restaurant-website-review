import { cms } from '@/lib/cms'
import { collections } from '@/lib/collections'
import type { CatalogProductData } from '@/v0-cms.config'

export type ProductVariant = { label: string; available: boolean }

export type StoreProduct = {
  slug: string
  title: string
  description: string
  category: string
  subcategory: string
  collectionHandle: string
  tags: string[]
  price: number
  compareAtPrice?: number
  imageUrl: string
  gallery: string[]
  available: boolean
  variants: ProductVariant[]
  sourceUrl: string
  featured: boolean
}

export type StoreCollection = {
  slug: string
  title: string
  description: string
  sourceHandle: string
  primary: boolean
}

export async function getProducts(): Promise<StoreProduct[]> {
  const entries = await cms.getEntries('products')
  return entries
    .filter((entry) => entry.data.status === 'published')
    .map((entry) => {
      const data = entry.data as CatalogProductData
      return {
        slug: entry.slug,
        title: data.title,
        description: data.description ?? '',
        category: data.category,
        subcategory: data.subcategory,
        collectionHandle: data.collectionHandle,
        tags: data.tags,
        price: data.price,
        compareAtPrice: data.compareAtPrice,
        imageUrl: data.imageUrl,
        gallery: data.gallery,
        available: data.available,
        variants: data.variants,
        sourceUrl: data.sourceUrl,
        featured: data.featured,
      }
    })
    .sort((a, b) => Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title))
}

export function getCollection(slug: string) {
  if (slug === 'all') {
    return { slug: 'all', title: 'All Finds', description: 'A considered snapshot of verified listings across the store.', sourceHandle: '', primary: false }
  }
  return collections.find((collection) => collection.slug === slug)
}

export function getProductsForCollection(products: StoreProduct[], slug: string) {
  if (slug === 'all') return products
  if (slug === 'new-arrivals') {
    const featured = products.filter((product) => product.featured)
    return featured.length ? featured : products
  }
  if (slug === 'beauty-personal-care') {
    return products.filter((product) => ['fragrances', 'cosmetics'].includes(product.category) || ['fragrances', 'cosmetics'].includes(product.collectionHandle))
  }
  if (slug === 'footwear') return products.filter((product) => product.tags.includes('footwear'))
  return products.filter((product) => product.collectionHandle === slug || product.category === slug)
}

export function discountPercent(product: StoreProduct) {
  if (!product.compareAtPrice || product.compareAtPrice <= product.price) return 0
  return Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
}

export function formatPrice(value: number) {
  return `Rs. ${new Intl.NumberFormat('en-PK').format(value)}`
}
