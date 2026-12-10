'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Mail, MessageCircle, Phone, Search } from 'lucide-react'
import { useMemo } from 'react'
import { collections } from '@/lib/collections'
import { discountPercent, formatPrice } from '@/lib/store-utils'
import type { StoreProduct } from '@/lib/store-data'
import { StoreProductCard } from '@/components/store-product-card'

const tagLabels: Record<string, string> = {
  'formal-wear': 'Formal Wear',
  'women-accessories': 'Women Accessories',
  footwear: 'Footwear',
  fragrances: 'Fragrances',
  cosmetics: 'Cosmetics',
  toys: 'Toys',
  electronics: 'Electronics',
  tools: 'Tools',
}

function SearchResults({ products, query }: { products: StoreProduct[]; query: string }) {
  const matches = products.filter((product) => `${product.title} ${product.subcategory} ${product.category}`.toLowerCase().includes(query.trim().toLowerCase()))
  return <section className="search-results-page">
    <p className="eyebrow">CATALOGUE SEARCH</p>
    <h1>Results for “{query}”</h1>
    <p>{matches.length} verified listings in this local snapshot.</p>
    {matches.length ? <div className="product-grid">{matches.map((product) => <StoreProductCard key={product.slug} product={product} />)}</div> : <div className="empty-results"><Search size={24} /><h3>No matching finds yet.</h3><p>Try another product name or browse the full catalogue snapshot.</p><Link className="button button-primary" href="/collections/all">Browse all finds</Link></div>}
  </section>
}

export function StoreHomePage({ products, query }: { products: StoreProduct[]; query: string }) {
  const primaryCollections = collections.filter((collection) => collection.primary)
  const otherCollections = collections.filter((collection) => !collection.primary)
  const deals = [...products].filter((product) => product.available && discountPercent(product) > 0).sort((a, b) => discountPercent(b) - discountPercent(a)).slice(0, 4)
  const heroProduct = products.find((product) => product.slug === 'olive-green-knit-slip-on-sneakers-for-men-mjs267') ?? products[0]
  const babyProducts = products.filter((product) => product.collectionHandle === 'newborn-baby').slice(0, 3)
  const homeProducts = products.filter((product) => product.collectionHandle === 'home-essentials').slice(0, 2)
  const categoryImages = useMemo(() => new Map(primaryCollections.map((collection) => {
    const collectionProducts = collection.slug === 'new-arrivals'
      ? products
      : collection.slug === 'beauty-personal-care'
        ? products.filter((item) => ['fragrances', 'cosmetics'].includes(item.category) || ['fragrances', 'cosmetics'].includes(item.collectionHandle))
        : collection.slug === 'birthday-party'
          ? products.filter((item) => item.category === 'toys' || item.collectionHandle === collection.slug)
          : products.filter((item) => item.collectionHandle === collection.slug || item.category === collection.slug)
    const product = collectionProducts.find((item) => item.featured && item.imageUrl) ?? collectionProducts.find((item) => item.imageUrl)
    return [collection.slug, product?.imageUrl] as const
  })), [primaryCollections, products])

  if (query.trim()) return <SearchResults products={products} query={query} />

  return <>
    <section className="home-hero" aria-labelledby="home-title">
      <div className="hero-frame">
        <div className="hero-copy">
          <p className="eyebrow">THE CUT PRICE · PAKISTAN</p>
          <h1 id="home-title" className="font-serif">Good finds.<br /><span>Better prices.</span></h1>
          <p>Men, women, kids, newborn, home and everyday essentials — all in one place.</p>
          <Link className="button button-primary" href="/collections/all">Shop the catalogue <ArrowRight size={15} /></Link>
        </div>
        <div className="hero-image-stage">
          {heroProduct && <Image src={heroProduct.imageUrl} alt={heroProduct.title} fill priority loading="eager" sizes="(max-width: 640px) 100vw, 52vw" unoptimized />}
          {heroProduct && <Link className="hero-product-note" href={`/products/${heroProduct.slug}`}>
            <span>Featured find</span><strong>{heroProduct.title}</strong><b>{formatPrice(heroProduct.price)}</b>
          </Link>}
        </div>
      </div>
      <div className="hero-bottom-line"><span>Baby · Fashion · Kids · Home</span><span>Verified product snapshot · not live inventory</span></div>
    </section>

    <section className="home-section" aria-labelledby="departments-title">
      <div className="section-heading"><div><p className="eyebrow">SHOP BY DEPARTMENT</p><h2 id="departments-title">Explore every department.</h2></div><p>Browse the same major departments featured on The Cut Price store.</p></div>
      <div className="department-grid">
        {primaryCollections.map((collection) => {
          const imageUrl = categoryImages.get(collection.slug)
          return <Link className={`department-tile${imageUrl ? '' : ' is-text-only'}`} href={`/collections/${collection.slug}`} key={collection.slug}>
            {imageUrl && <Image src={imageUrl} alt="" fill sizes="(max-width: 640px) 46vw, (max-width: 900px) 30vw, 18vw" unoptimized />}
            <span className="department-tile-copy"><span>{collection.title}</span><ArrowUpRight size={19} /></span>
          </Link>
        })}
      </div>
    </section>

    <section className="sale-band" aria-labelledby="marked-down-title">
      <div className="section-heading"><div><p className="eyebrow">REAL PRICE COMPARISONS</p><h2 id="marked-down-title">Marked down.</h2></div><Link className="text-link" href="/collections/all">Browse all finds <ArrowRight size={15} /></Link></div>
      <div className="product-grid">{deals.map((product, index) => <StoreProductCard key={product.slug} product={product} priority={index < 2} />)}</div>
    </section>

    <section className="editorial-feature" aria-label="Featured departments">
      {babyProducts[0] && <article className="editorial-card">
        <div className="editorial-copy"><p className="eyebrow">NEWBORN & BABY</p><h3>Small things.<br />Big firsts.</h3><p>Browse verified baby suits, baba suits, rompers, booties and other early essentials.</p><Link className="button button-outline" href="/collections/newborn-baby">Explore baby <ArrowRight size={14} /></Link></div>
        <Link className="editorial-image" href={`/products/${babyProducts[0].slug}`} aria-label={`View ${babyProducts[0].title}`}><Image src={babyProducts[0].imageUrl} alt={babyProducts[0].title} fill sizes="(max-width: 640px) 40vw, 24vw" unoptimized /></Link>
      </article>}
      {homeProducts[0] && <article className="editorial-card">
        <div className="editorial-copy"><p className="eyebrow">HOME ESSENTIALS</p><h3>Useful little<br />upgrades.</h3><p>Kitchen tools, bedroom basics and everyday helpers from the source catalogue.</p><Link className="button button-outline" href="/collections/home-essentials">Shop for home <ArrowRight size={14} /></Link></div>
        <Link className="editorial-image" href={`/products/${homeProducts[0].slug}`} aria-label={`View ${homeProducts[0].title}`}><Image src={homeProducts[0].imageUrl} alt={homeProducts[0].title} fill sizes="(max-width: 640px) 40vw, 24vw" unoptimized /></Link>
      </article>}
    </section>

    <section className="home-section" aria-labelledby="more-departments-title">
      <div className="section-heading"><div><p className="eyebrow">MORE TO EXPLORE</p><h2 id="more-departments-title">The rest of the store.</h2></div><p>Formalwear, fragrances, tools and more — represented here by verified listings from the original catalogue.</p></div>
      <div className="more-departments">{otherCollections.map((collection) => <Link className="department-pill" href={`/collections/${collection.slug}`} key={collection.slug}>{tagLabels[collection.slug] ?? collection.title}<ArrowUpRight size={13} /></Link>)}</div>
    </section>

    <section className="home-section" aria-labelledby="catalogue-title">
      <div className="section-heading"><div><p className="eyebrow">A CURATED SNAPSHOT</p><h2 id="catalogue-title">A little more to browse.</h2></div><Link className="text-link" href="/collections/all">See all {products.length} listings <ArrowRight size={15} /></Link></div>
      <div className="product-grid">{products.slice(0, 8).map((product, index) => <StoreProductCard key={product.slug} product={product} priority={index < 2} />)}</div>
    </section>

    <section className="contact-band" aria-labelledby="contact-title">
      <div className="contact-intro"><p className="eyebrow">CONTACT THE CUT PRICE</p><h2 id="contact-title">Need a hand?</h2><p>The team aims to respond to email within 24 hours.</p></div>
      <div className="contact-details">
        <a href="mailto:info@thecutprice.com"><Mail size={18} aria-hidden="true" /><span><small>Email</small><strong>info@thecutprice.com</strong></span></a>
        <a href="tel:+923362418969"><Phone size={18} aria-hidden="true" /><span><small>Call · 10 AM–5 PM</small><strong>+92 336 2418969</strong></span></a>
        <a href="https://wa.me/923201931990" target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /><span><small>WhatsApp orders</small><strong>+92 320 1931990</strong></span></a>
      </div>
    </section>
  </>
}
