'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Mail, Search } from 'lucide-react'
import { FormEvent, useMemo, useState } from 'react'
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
  const [email, setEmail] = useState('')
  const [newsletterMessage, setNewsletterMessage] = useState('')
  const primaryCollections = collections.filter((collection) => collection.primary)
  const otherCollections = collections.filter((collection) => !collection.primary)
  const deals = [...products].filter((product) => product.available && discountPercent(product) > 0).sort((a, b) => discountPercent(b) - discountPercent(a)).slice(0, 4)
  const heroProduct = products.find((product) => product.slug === 'olive-green-knit-slip-on-sneakers-for-men-mjs267') ?? products[0]
  const babyProducts = products.filter((product) => product.collectionHandle === 'newborn-baby').slice(0, 3)
  const homeProducts = products.filter((product) => product.collectionHandle === 'home-essentials').slice(0, 2)
  const categoryImages = useMemo(() => new Map(primaryCollections.map((collection) => [collection.slug, products.find((product) => product.collectionHandle === collection.slug)?.imageUrl])), [primaryCollections, products])

  const handleNewsletter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setNewsletterMessage('Newsletter sign-up is not connected in this preview; your address was not saved.')
    setEmail('')
  }

  if (query.trim()) return <SearchResults products={products} query={query} />

  return <>
    <section className="home-hero" aria-labelledby="home-title">
      <div className="hero-frame">
        <div className="hero-copy">
          <p className="eyebrow">A LITTLE OF EVERYTHING</p>
          <h1 id="home-title" className="font-serif">Everyday finds.<br /><span>Cut prices.</span></h1>
          <p>Newborn essentials, family fashion, home helpers and more — all in one place.</p>
          <Link className="button button-primary" href="/collections/all">Shop the catalogue <ArrowRight size={15} /></Link>
        </div>
        <div className="hero-image-stage">
          {heroProduct && <Image src={heroProduct.imageUrl} alt={heroProduct.title} fill priority loading="eager" sizes="(max-width: 640px) 100vw, 52vw" unoptimized />}
          <span className="hero-marker">FIND<br />YOUR<br />FAVOURITE</span>
          {heroProduct && <Link className="hero-product-note" href={`/products/${heroProduct.slug}`}>
            <span>Featured find</span><strong>{heroProduct.title}</strong><b>{formatPrice(heroProduct.price)}</b>
          </Link>}
        </div>
      </div>
      <div className="hero-bottom-line"><span>Baby · Fashion · Kids · Home</span><span>Verified product snapshot · not live inventory</span></div>
    </section>

    <section className="home-section" aria-labelledby="departments-title">
      <div className="section-heading"><div><p className="eyebrow">SHOP BY DEPARTMENT</p><h2 id="departments-title">Find your corner.</h2></div><p>One store, many kinds of good finds. Start with what you came for.</p></div>
      <div className="department-grid">
        {primaryCollections.map((collection, index) => <Link className="department-tile" href={`/collections/${collection.slug}`} key={collection.slug}>
          {categoryImages.get(collection.slug) && <Image src={categoryImages.get(collection.slug)!} alt="" fill sizes="(max-width: 640px) 46vw, 24vw" unoptimized />}
          <span className="tile-index">0{index + 1}</span><span className="department-tile-copy"><span>{collection.title}</span><ArrowUpRight size={19} /></span>
        </Link>)}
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

    <section className="newsletter-band" aria-labelledby="newsletter-title">
      <div><p className="eyebrow">GOOD FINDS, IN YOUR INBOX</p><h2 id="newsletter-title">Keep an eye out.</h2><p>Newsletter delivery is not connected in this prototype. Submitting will not save your address.</p></div>
      <form className="newsletter-form" onSubmit={handleNewsletter}><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Your email address" required autoComplete="email" /><button type="submit">Join the list <Mail size={14} /></button></form>
      {newsletterMessage && <p className="newsletter-status" role="status">{newsletterMessage}</p>}
    </section>
  </>
}
