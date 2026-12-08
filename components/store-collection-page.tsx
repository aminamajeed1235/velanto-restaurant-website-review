'use client'

import Image from 'next/image'
import { Filter, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { StoreCollection, StoreProduct } from '@/lib/store-data'
import { StoreProductCard } from '@/components/store-product-card'

const tagLabels: Record<string, string> = {
  'baby-suits': 'Baby Suits',
  'baba-suits': 'Baba Suits',
  'gift-sets': 'Gift Sets',
  rompers: 'Rompers',
  'newborn-t-shirts': 'Newborn T-shirts',
  'baby-shoes': 'Baby Shoes',
  'baby-booties': 'Booties',
  'baby-accessories': 'Baby Accessories',
  'baby-bags': 'Baby Bags',
  feeding: 'Feeding Accessories',
  blankets: 'Blankets & Wraps',
  footwear: 'Footwear',
  sneakers: 'Sneakers',
  formal: 'Formal Wear',
  pants: 'Trousers',
  'boys-apparel': 'Boys Apparel',
  toys: 'Toys',
  'kitchen-tools': 'Kitchen Tools',
  'cleaning-accessories': 'Cleaning Accessories',
  'coffee-mugs': 'Coffee Mugs',
  bedsheets: 'Bedsheets',
  fragrances: 'Fragrances',
  cosmetics: 'Cosmetics',
  accessories: 'Accessories',
  electronics: 'Electronics',
  tools: 'Tools',
}

export function StoreCollectionPage({ collection, products, initialTag }: { collection: StoreCollection; products: StoreProduct[]; initialTag: string }) {
  const [sort, setSort] = useState('featured')
  const [availableOnly, setAvailableOnly] = useState(false)
  const [maxPrice, setMaxPrice] = useState(Math.max(...products.map((product) => product.price), 0))
  const [variantFilter, setVariantFilter] = useState('')
  const [tagFilter, setTagFilter] = useState(initialTag)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const maxAvailablePrice = Math.max(...products.map((product) => product.price), 0)
  const subcategoryTags = [...new Set(products.flatMap((product) => product.tags))]
    .filter((tag) => tagLabels[tag] && !['baby', 'men', 'kids', 'home', 'women'].includes(tag))
  const sizeOptions = [...new Set(products.flatMap((product) => product.variants.filter((variant) => variant.available).map((variant) => variant.label)).filter((label) => label !== 'Default Title'))]
  const subcategoryTiles = subcategoryTags.map((tag) => {
    const label = tagLabels[tag]?.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    const exact = products.find((product) => product.tags.includes(tag) && product.subcategory.toLowerCase().replace(/[^a-z0-9]+/g, '-') === label)
    const fallback = tag === 'baby-booties'
      ? products.find((product) => product.title.toLowerCase().includes('booties'))
      : products.find((product) => product.tags.includes(tag))
    return { tag, product: exact ?? fallback }
  }).filter((item): item is { tag: string; product: StoreProduct } => Boolean(item.product))

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesAvailable = !availableOnly || product.available
      const matchesPrice = product.price <= maxPrice
      const matchesVariant = !variantFilter || product.variants.some((variant) => variant.label === variantFilter && variant.available)
      const matchesTag = !tagFilter || product.tags.includes(tagFilter)
      return matchesAvailable && matchesPrice && matchesVariant && matchesTag
    })
    if (sort === 'price-low') filtered.sort((a, b) => a.price - b.price)
    if (sort === 'price-high') filtered.sort((a, b) => b.price - a.price)
    if (sort === 'name') filtered.sort((a, b) => a.title.localeCompare(b.title))
    if (sort === 'featured') filtered.sort((a, b) => Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title))
    return filtered
  }, [products, availableOnly, maxPrice, maxAvailablePrice, variantFilter, tagFilter, sort])

  const clearFilters = () => {
    setAvailableOnly(false)
    setMaxPrice(maxAvailablePrice)
    setVariantFilter('')
    setTagFilter('')
  }

  return <>
    <section className="collection-hero">
      <div className="collection-hero-inner"><div className="collection-hero-copy"><p className="eyebrow">THE CUT PRICE · COLLECTION</p><h1>{collection.title}</h1><p>{collection.description}</p></div><div className="collection-hero-aside">{products[0] && <div className="collection-hero-image"><Image src={products[0].imageUrl} alt="" fill priority loading="eager" sizes="(max-width: 640px) 100vw, 28vw" unoptimized /></div>}<span>{products.length} verified listings in this preview</span></div></div>
    </section>
    {subcategoryTiles.length > 0 && <section className="collection-subcategories" aria-label={`${collection.title} subcategories`}>
      <div className="subcategory-heading"><h2>Shop by kind</h2><button type="button" className={!tagFilter ? 'is-active' : ''} onClick={() => setTagFilter('')}>All in {collection.title}</button></div>
      <div className="subcategory-grid">{subcategoryTiles.map(({ tag, product }) => <button type="button" className={`subcategory-tile${tagFilter === tag ? ' is-active' : ''}`} key={tag} onClick={() => setTagFilter((current) => current === tag ? '' : tag)} aria-pressed={tagFilter === tag}><span className="subcategory-tile-image"><Image src={product.imageUrl} alt="" fill sizes="(max-width: 640px) 40vw, 18vw" unoptimized /></span><span>{tagLabels[tag]}</span></button>)}</div>
    </section>}
    <section className={`collection-layout${products.length === 0 ? ' is-empty' : ''}`} aria-label={`${collection.title} products`}>
      {products.length > 0 && <button className={`filter-overlay${filtersOpen ? ' is-open' : ''}`} type="button" aria-label="Close filters" onClick={() => setFiltersOpen(false)} tabIndex={filtersOpen ? 0 : -1} />}
      {products.length > 0 && <aside className={`filter-panel${filtersOpen ? ' is-open' : ''}`} aria-label="Product filters" aria-modal={filtersOpen} role={filtersOpen ? 'dialog' : undefined}>
        <div className="filter-panel-heading"><h2>Refine finds</h2><button className="filter-close" type="button" aria-label="Close filters" onClick={() => setFiltersOpen(false)}><X size={17} /></button></div>
        <fieldset className="filter-group"><legend>Price ceiling</legend><div className="filter-price"><span>Rs. 0</span><output>{`Rs. ${new Intl.NumberFormat('en-PK').format(maxPrice)}`}</output></div><label className="sr-only" htmlFor="max-price">Maximum price</label><input id="max-price" type="range" min="0" max={maxAvailablePrice || 1000} step="1" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} /></fieldset>
        <fieldset className="filter-group"><legend>Availability</legend><label><input type="checkbox" checked={availableOnly} onChange={(event) => setAvailableOnly(event.target.checked)} /> Available now</label></fieldset>
        {sizeOptions.length > 0 && <fieldset className="filter-group"><legend>Size / variant</legend><label className="sr-only" htmlFor="variant-filter">Filter by size or variant</label><select id="variant-filter" value={variantFilter} onChange={(event) => setVariantFilter(event.target.value)}><option value="">All available options</option>{sizeOptions.map((option) => <option key={option} value={option}>{option}</option>)}</select></fieldset>}
        {(availableOnly || variantFilter || tagFilter || maxPrice < maxAvailablePrice) && <button className="clear-filters" type="button" onClick={clearFilters}>Clear filters</button>}
        <button className="button button-primary full-width mobile-apply-filters" type="button" onClick={() => setFiltersOpen(false)}>Show {visibleProducts.length} finds</button>
      </aside>}
      <div className="collection-products">
        {products.length > 0 && <div className="collection-toolbar"><p className="collection-count">Showing {visibleProducts.length} of {products.length} verified listings</p><div className="collection-controls"><button className="filter-toggle" type="button" aria-expanded={filtersOpen} onClick={() => setFiltersOpen(true)}><Filter size={14} /> Filters</button><label className="sr-only" htmlFor="sort-products">Sort products</label><select id="sort-products" value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name: A–Z</option></select></div></div>}
        {visibleProducts.length > 0 ? <div className="product-grid">{visibleProducts.map((product, index) => <StoreProductCard key={product.slug} product={product} priority={index < 3} />)}</div> : products.length === 0 ? <div className="empty-results"><h3>This department is not in the local snapshot yet.</h3><p>The original store has more listings than this preview includes.</p><a className="button button-primary" href={`https://thecutprice.com/collections/${collection.sourceHandle}`} target="_blank" rel="noopener noreferrer">Browse related listings on The Cut Price</a></div> : <div className="empty-results"><h3>No listings match these filters.</h3><p>Try a different size, a higher price ceiling or clear your filters.</p><button className="button button-primary" type="button" onClick={clearFilters}>Reset filters</button></div>}
      </div>
    </section>
    <p className="preview-note">Catalog data is a local snapshot of public listings, not live inventory. Verify availability and details on the original listing before purchasing.</p>
  </>
}
