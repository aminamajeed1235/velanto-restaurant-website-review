'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Check, Heart, Plus, ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import type { StoreProduct } from '@/lib/store-data'
import { discountPercent, formatPrice } from '@/lib/store-utils'
import { useStore } from '@/components/store-context'

export function StoreProductCard({ product, priority = false }: { product: StoreProduct; priority?: boolean }) {
  const { addToCart, isWishlisted, toggleWishlist } = useStore()
  const [added, setAdded] = useState(false)
  const hasOptions = product.variants.some((variant) => variant.label !== 'Default Title')
  const discount = discountPercent(product)
  const wished = isWishlisted(product.slug)

  const quickAdd = () => {
    if (!product.available || hasOptions) return
    addToCart(product)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1500)
  }

  return (
    <article className="product-card">
      <div className="product-card-media">
        <Link href={`/products/${product.slug}`} className="product-card-image-link" aria-label={`View ${product.title}`}>
          <Image src={product.imageUrl} alt={product.title} fill sizes="(max-width: 620px) 50vw, (max-width: 1050px) 33vw, 22vw" priority={priority} unoptimized />
        </Link>
        {discount > 0 && <span className="sale-badge">-{discount}%</span>}
        {!product.available && <span className="sold-out-badge">Sold out</span>}
        <button className={`wishlist-button${wished ? ' is-active' : ''}`} type="button" aria-label={`${wished ? 'Remove' : 'Add'} ${product.title} ${wished ? 'from' : 'to'} wishlist`} aria-pressed={wished} onClick={() => toggleWishlist(product.slug)}>
          <Heart size={17} fill={wished ? 'currentColor' : 'none'} />
        </button>
        <Link className="product-view-link" href={`/products/${product.slug}`} aria-label={`Open ${product.title}`}><ArrowUpRight size={17} /></Link>
      </div>
      <div className="product-card-info">
        <p className="product-card-kicker font-mono">{product.subcategory}</p>
        <Link href={`/products/${product.slug}`} className="product-card-title">{product.title}</Link>
        <p className={`product-availability${product.available ? '' : ' is-sold-out'}`}>{product.available ? 'Available in snapshot' : 'Sold out in snapshot'}</p>
        <div className="product-card-bottom">
          <div className="product-prices"><strong>{formatPrice(product.price)}</strong>{product.compareAtPrice && product.compareAtPrice > product.price && <del>{formatPrice(product.compareAtPrice)}</del>}</div>
          {hasOptions ? (
            <Link className="quick-add" href={`/products/${product.slug}`} aria-label={`Choose options for ${product.title}`}>Choose <ArrowUpRight size={14} /></Link>
          ) : (
            <button className="quick-add" type="button" onClick={quickAdd} disabled={!product.available} aria-label={product.available ? `Quick add ${product.title}` : `${product.title} is sold out`}>
              {added ? <><Check size={14} /> Added</> : product.available ? <><Plus size={14} /> Add</> : 'Unavailable'}
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
