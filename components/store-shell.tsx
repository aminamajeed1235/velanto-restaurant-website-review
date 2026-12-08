import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react'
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
        <Link className="store-wordmark footer-wordmark" href="/" aria-label="The Cut Price home"><Image className="store-logo" src="/the-cut-price-logo.png" alt="The Cut Price" width={80} height={80} /></Link>
        <p>Fashion, home and everyday finds.</p>
        <Link className="back-to-top" href="#main-content">Back to top <ArrowUpRight size={15} /></Link>
      </div>
      <div className="footer-links">
        <div className="footer-departments"><p className="footer-heading">Shop departments</p>{collections.map((collection) => <Link key={collection.slug} href={`/collections/${collection.slug}`}>{collection.title}</Link>)}</div>
        <div className="footer-contact"><p className="footer-heading">Contact</p><a href="mailto:info@thecutprice.com"><Mail size={14} aria-hidden="true" /> info@thecutprice.com</a><a href="tel:+923362418969"><Phone size={14} aria-hidden="true" /> +92 336 2418969 <span>10 AM–5 PM</span></a><a href="https://wa.me/923201931990" target="_blank" rel="noopener noreferrer"><MessageCircle size={14} aria-hidden="true" /> WhatsApp orders · +92 320 1931990</a><p className="footer-note">This preview uses a local product snapshot. Inventory and checkout are not live-connected.</p><a href="https://thecutprice.com" target="_blank" rel="noopener noreferrer">Visit the original store <ArrowUpRight size={13} /></a></div>
      </div>
      <div className="footer-bottom"><span>THE CUT PRICE</span><span>Local catalogue preview · checkout not connected</span></div>
    </footer>
    <CartDrawer />
  </>
}
