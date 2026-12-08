import { cms } from '@/lib/cms'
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

export const collections: StoreCollection[] = [
  { slug: 'newborn-baby', title: 'Newborn & Baby', description: 'Little looks, newborn essentials and first-size finds.', sourceHandle: 'new-born-baby-suits', primary: true },
  { slug: 'mens-fashion', title: "Men's Fashion", description: 'Everyday staples, footwear and easy-to-wear pieces.', sourceHandle: 'mens-fashion', primary: true },
  { slug: 'kids-girls', title: 'Kids & Girls', description: 'Playful picks and practical sizes for growing days.', sourceHandle: 'kids', primary: true },
  { slug: 'home-essentials', title: 'Home Essentials', description: 'Useful details for kitchen, bedroom and everyday living.', sourceHandle: 'home-essentials', primary: true },
  { slug: 'formal-wear', title: 'Formal Wear', description: 'Polished pieces and shoes for a sharper finish.', sourceHandle: 'mens-formal-wear', primary: false },
  { slug: 'women-accessories', title: 'Women Accessories', description: 'Accessories and carry-alls from the wider catalogue.', sourceHandle: 'women-accessories', primary: false },
  { slug: 'footwear', title: 'Footwear', description: 'Shoes and easy everyday steps for all ages.', sourceHandle: 'mens-foot-wear', primary: false },
  { slug: 'fragrances', title: 'Fragrances', description: 'Fragrance finds from the public catalogue.', sourceHandle: 'fragrances-1', primary: false },
  { slug: 'cosmetics', title: 'Cosmetics', description: 'Beauty and personal-care accessories.', sourceHandle: 'cosmetics', primary: false },
  { slug: 'toys', title: 'Toys', description: 'Playtime picks and little surprises.', sourceHandle: 'cars', primary: false },
  { slug: 'electronics', title: 'Electronics', description: 'Useful electronic accessories from the catalogue.', sourceHandle: 'electronic-accessories', primary: false },
  { slug: 'tools', title: 'Tools', description: 'Practical tools and handy little helpers.', sourceHandle: 'hardware-tools', primary: false },
]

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
  if (slug === 'footwear') return products.filter((product) => product.tags.includes('footwear'))
  return products.filter((product) => product.collectionHandle === slug)
}

export function discountPercent(product: StoreProduct) {
  if (!product.compareAtPrice || product.compareAtPrice <= product.price) return 0
  return Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
}

export function formatPrice(value: number) {
  return `Rs. ${new Intl.NumberFormat('en-PK').format(value)}`
}
