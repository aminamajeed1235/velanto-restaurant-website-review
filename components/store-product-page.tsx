'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, ExternalLink, Heart, Minus, Plus, ShoppingBag } from 'lucide-react'
import { discountPercent, formatPrice } from '@/lib/store-utils'
import type { StoreProduct } from '@/lib/store-data'
import { useStore } from '@/components/store-context'
import { StoreProductCard } from '@/components/store-product-card'

export function StoreProductPage({ product, related }: { product: StoreProduct; related: StoreProduct[] }) {
  const { addToCart, openCart, isWishlisted, toggleWishlist } = useStore()
  const images = [product.imageUrl, ...product.gallery].filter((image, index, all) => all.indexOf(image) === index)
  const [selectedImage, setSelectedImage] = useState(images[0])
  const firstAvailable = product.variants.find((variant) => variant.available)
  const [selectedVariant, setSelectedVariant] = useState(firstAvailable?.label ?? '')
  const [quantity, setQuantity] = useState(1)
  const [cartMessage, setCartMessage] = useState('')
  const discount = discountPercent(product)
  const hasVariants = product.variants.some((variant) => variant.label !== 'Default Title')
  const selectedVariantData = product.variants.find((variant) => variant.label === selectedVariant)
  const canAdd = product.available && (!hasVariants || Boolean(selectedVariantData?.available))

  const add = (buyNow = false) => {
    if (!canAdd) return
    addToCart(product, selectedVariant || null, quantity)
    if (buyNow) openCart()
    setCartMessage(`${product.title} added to your bag.`)
    window.setTimeout(() => setCartMessage(''), 2500)
  }

  return <>
    <section className="product-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href={`/collections/${product.collectionHandle}`}>{product.category.replaceAll('-', ' ')}</Link><span aria-hidden="true">/</span><span aria-current="page">{product.title}</span></nav>
      <div className="product-detail-grid">
        <div className="product-gallery">
          {images.length > 1 && <div className="product-thumbnails" aria-label="Product images">{images.map((image, index) => <button key={image} type="button" className={selectedImage === image ? 'is-active' : ''} onClick={() => setSelectedImage(image)} aria-label={`View product image ${index + 1}`} aria-pressed={selectedImage === image}><Image src={image} alt="" fill sizes="74px" unoptimized /></button>)}</div>}
          <div className="product-main-image"><Image src={selectedImage} alt={product.title} fill priority loading="eager" sizes="(max-width: 640px) 100vw, 52vw" unoptimized /></div>
        </div>
        <div className="product-detail-copy">
          <p className="eyebrow">{product.subcategory}</p>
          <h1>{product.title}</h1>
          <div className="product-detail-price"><strong>{formatPrice(product.price)}</strong>{product.compareAtPrice && product.compareAtPrice > product.price && <><del>{formatPrice(product.compareAtPrice)}</del><span>{discount}% OFF</span></>}</div>
          <p className={`product-stock${product.available ? '' : ' out-of-stock'}`}>{product.available ? 'Available in the verified snapshot' : 'Sold out in the verified snapshot'}</p>
          <p className="product-description">{product.description || 'Product details are limited in this local catalogue preview. Open the original listing for its full description and current product information.'}</p>
          {hasVariants && <fieldset className="variant-fieldset"><legend>Choose size or variant</legend><div className="variant-options">{product.variants.map((variant) => <button key={variant.label} type="button" className={selectedVariant === variant.label ? 'is-selected' : ''} disabled={!variant.available} aria-pressed={selectedVariant === variant.label} onClick={() => setSelectedVariant(variant.label)}>{variant.label}</button>)}</div></fieldset>}
          <div className="product-actions">
            <div className="quantity-picker" aria-label="Quantity"><button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity"><Minus size={14} /></button><output aria-live="polite">{quantity}</output><button type="button" onClick={() => setQuantity((value) => Math.min(20, value + 1))} aria-label="Increase quantity"><Plus size={14} /></button></div>
            <button className="button button-primary" type="button" disabled={!canAdd} onClick={() => add(false)}><ShoppingBag size={16} /> {product.available ? 'Add to bag' : 'Sold out'}</button>
          </div>
          <button className="button product-buy-now" type="button" disabled={!canAdd} onClick={() => add(true)}>Buy now <ArrowRight size={15} /></button>
          <button className={`product-wishlist${isWishlisted(product.slug) ? ' is-active' : ''}`} type="button" aria-pressed={isWishlisted(product.slug)} onClick={() => toggleWishlist(product.slug)}><Heart size={15} fill={isWishlisted(product.slug) ? 'currentColor' : 'none'} /> {isWishlisted(product.slug) ? 'Saved to wishlist' : 'Add to wishlist'}</button>
          {cartMessage && <p className="product-notice" role="status">{cartMessage} This preview does not submit an order.</p>}
          <p className="product-notice">Local preview only: inventory is not live, shipping terms are not connected, and checkout does not place orders.</p>
          <div className="detail-accordion"><details><summary>Product details</summary><p>{product.description || 'The source listing contains the full product description and current details.'}</p></details><details><summary>Shipping & availability</summary><p>Shipping terms and inventory are not synchronized here. Confirm current information on the original product listing before purchasing.</p></details></div>
          <a className="source-link" href={product.sourceUrl} target="_blank" rel="noopener noreferrer">View original listing <ExternalLink size={13} /></a>
        </div>
      </div>
    </section>
    {related.length > 0 && <section className="related-section" aria-labelledby="related-title"><div className="section-heading"><div><p className="eyebrow">SAME DEPARTMENT</p><h2 id="related-title">More to explore.</h2></div><Link className="text-link" href={`/collections/${product.collectionHandle}`}>Browse the collection <ArrowRight size={15} /></Link></div><div className="product-grid">{related.map((item) => <StoreProductCard key={item.slug} product={item} />)}</div></section>}
  </>
}
