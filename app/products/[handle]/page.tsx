import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { StoreProductPage } from '@/components/store-product-page'
import { StoreShell } from '@/components/store-shell'
import { getProducts } from '@/lib/store-data'

export const dynamicParams = false

export async function generateStaticParams() {
  const products = await getProducts()
  return products.map(({ slug }) => ({ handle: slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const [{ handle }, products] = await Promise.all([params, getProducts()])
  const product = products.find((item) => item.slug === handle)
  if (!product) return { title: 'Product not found | The Cut Price' }
  return {
    title: `${product.title} | The Cut Price`,
    description: product.description || `View ${product.title} in The Cut Price local catalogue preview. Product details and inventory are not live-synced.`,
  }
}

export default async function ProductRoute({ params }: { params: Promise<{ handle: string }> }) {
  const [{ handle }, products] = await Promise.all([params, getProducts()])
  const product = products.find((item) => item.slug === handle)
  if (!product) notFound()
  const related = products.filter((item) => item.slug !== product.slug && item.category === product.category).slice(0, 4)
  return <StoreShell products={products}><StoreProductPage product={product} related={related} /></StoreShell>
}
