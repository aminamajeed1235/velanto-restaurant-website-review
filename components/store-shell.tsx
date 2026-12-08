import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { collections } from '@/lib/collections'
import type { StoreProduct } from '@/lib/store-data'
import { StoreHeader } from '@/components/store-header'
import { CartDrawer } from '@/components/cart-drawer'

export function StoreShell({ products, children }: { products: StoreProduct[]; children: ReactNode }) {
  return <>
    <StoreHeader products={products} />
    <main id="main-content">{children}</main>
    <footer className="site-footer">
      <div className="footer-top">
        <Link className="store-wordmark footer-wordmark" href="/" aria-label="The Cut Price home"><span>THE CUT</span><strong>PRICE<span>.</span></strong></Link>
        <p>Everyday finds from across the catalogue.</p>
        <Link className="back-to-top" href="#main-content">Back to top <ArrowUpRight size={15} /></Link>
      </div>
      <div className="footer-links"><div><p className="footer-heading">Shop departments</p>{collections.map((collection) => <Link key={collection.slug} href={`/collections/${collection.slug}`}>{collection.title}</Link>)}</div><div><p className="footer-heading">About this preview</p><p className="footer-note">Product details are a curated snapshot of publicly visible listings. This site is not live-synced with Shopify; inventory, checkout and order processing are not connected.</p><a href="https://thecutprice.com" target="_blank" rel="noopener noreferrer">View the original store <ArrowUpRight size={13} /></a></div></div>
      <div className="footer-bottom"><span>THE CUT PRICE</span><span>Catalogue preview · checkout not connected</span></div>
    </footer>
    <CartDrawer />
  </>
}
