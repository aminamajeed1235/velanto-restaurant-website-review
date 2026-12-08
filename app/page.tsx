import { getProducts } from '@/lib/store-data'
import { StoreHomePage } from '@/components/store-homepage'
import { StoreShell } from '@/components/store-shell'

export default async function Home({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const [{ q }, products] = await Promise.all([searchParams, getProducts()])
  return <StoreShell products={products}><StoreHomePage products={products} query={q ?? ''} /></StoreShell>
}
