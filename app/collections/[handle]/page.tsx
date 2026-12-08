import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { StoreCollectionPage } from '@/components/store-collection-page'
import { StoreShell } from '@/components/store-shell'
import { collections } from '@/lib/collections'
import { getCollection, getProducts, getProductsForCollection } from '@/lib/store-data'

export const dynamicParams = false

export function generateStaticParams() {
  return [...collections.map(({ slug }) => ({ handle: slug })), { handle: 'all' }]
}

export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const { handle } = await params
  const collection = getCollection(handle)
  return collection
    ? { title: `${collection.title} | The Cut Price`, description: collection.description }
    : { title: 'Collection not found | The Cut Price' }
}

export default async function CollectionRoute({ params, searchParams }: { params: Promise<{ handle: string }>; searchParams: Promise<{ tag?: string }> }) {
  const [{ handle }, { tag }, products] = await Promise.all([params, searchParams, getProducts()])
  const collection = getCollection(handle)
  if (!collection) notFound()
  const collectionProducts = getProductsForCollection(products, handle)
  return <StoreShell products={products}><StoreCollectionPage collection={collection} products={collectionProducts} initialTag={tag ?? ''} /></StoreShell>
}
