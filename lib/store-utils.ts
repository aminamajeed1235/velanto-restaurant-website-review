import type { StoreProduct } from '@/lib/store-data'

export function discountPercent(product: StoreProduct) {
  if (!product.compareAtPrice || product.compareAtPrice <= product.price) return 0
  return Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
}

export function formatPrice(value: number) {
  return `Rs. ${new Intl.NumberFormat('en-PK').format(value)}`
}
