'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Menu, Search, ShoppingBag, X } from 'lucide-react'
import { collections } from '@/lib/collections'
import type { StoreProduct } from '@/lib/store-data'
import { useStore } from '@/components/store-context'

export function StoreHeader({ products }: { products: StoreProduct[] }) {
  const router = useRouter()
  const { count, openCart } = useStore()
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const suggestions = query.trim().length > 1
    ? products.filter((product) => product.title.toLowerCase().includes(query.toLowerCase())).slice(0, 5)
    : []

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = query.trim()
    setSearchOpen(false)
    setMenuOpen(false)
    router.push(value ? `/?q=${encodeURIComponent(value)}` : '/')
  }

  return (
    <>
      <div className="announcement-bar"><span>THE CUT PRICE</span><a href="https://wa.me/923201931990" target="_blank" rel="noopener noreferrer">WhatsApp orders · +92 320 1931990</a><Link href="/collections/all">Explore all finds <span aria-hidden="true">↗</span></Link></div>
      <header className="store-header">
        <div className="header-main">
          <Link className="store-wordmark" href="/" aria-label="The Cut Price home"><Image className="store-logo" src="/the-cut-price-logo.png" alt="The Cut Price" width={80} height={80} priority /></Link>
          <form className={`header-search${searchOpen ? ' is-open' : ''}`} role="search" onSubmit={submitSearch}>
            <label className="sr-only" htmlFor="store-search">Search products</label>
            <Search size={17} aria-hidden="true" />
            <input id="store-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && (event.nativeEvent.isComposing || event.keyCode === 229)) event.preventDefault() }} placeholder="Search products, departments…" autoComplete="off" />
            <button className="search-submit" type="submit">Search</button>
            {suggestions.length > 0 && <div className="search-suggestions" role="listbox" aria-label="Product suggestions">
              {suggestions.map((product) => <Link role="option" aria-selected="false" key={product.slug} href={`/products/${product.slug}`} onClick={() => { setQuery(''); setSearchOpen(false) }}><span>{product.title}</span><small>{product.subcategory}</small></Link>)}
              <button type="submit" className="search-all">See all results for “{query}”</button>
            </div>}
          </form>
          <div className="header-actions">
            <button className="icon-button search-toggle" type="button" aria-label={searchOpen ? 'Close search' : 'Open search'} aria-expanded={searchOpen} onClick={() => setSearchOpen((open) => !open)}>{searchOpen ? <X size={20} /> : <Search size={20} />}</button>
            <button className="bag-trigger" type="button" onClick={openCart} aria-label={`Open shopping bag, ${count} items`}><ShoppingBag size={19} /><span>Bag</span><b>{count}</b></button>
            <button className="icon-button mobile-menu-trigger" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
          </div>
        </div>
        <nav className={`department-nav${menuOpen ? ' is-open' : ''}`} aria-label="Shop departments">
          <Link href="/collections/new-arrivals" onClick={() => setMenuOpen(false)}>New Arrivals</Link>
          <Link href="/collections/mens-fashion" onClick={() => setMenuOpen(false)}>Men</Link>
          <Link href="/collections/kids-girls" onClick={() => setMenuOpen(false)}>Kids</Link>
          <Link href="/collections/newborn-baby" onClick={() => setMenuOpen(false)}>New Born</Link>
          <details className="department-menu">
            <summary>More departments <span aria-hidden="true">⌄</span></summary>
            <div className="department-mega-panel">
              {collections.filter((collection) => !['new-arrivals', 'mens-fashion', 'kids-girls', 'newborn-baby'].includes(collection.slug)).map((collection) => <Link key={collection.slug} href={`/collections/${collection.slug}`} onClick={() => setMenuOpen(false)}>{collection.title}<span aria-hidden="true">↗</span></Link>)}
              <Link href="/collections/all" onClick={() => setMenuOpen(false)}>All catalog finds <span aria-hidden="true">↗</span></Link>
            </div>
          </details>
        </nav>
      </header>
      {searchOpen && <div className="mobile-search-surface"><form role="search" onSubmit={submitSearch}><label className="sr-only" htmlFor="mobile-store-search">Search products</label><Search size={18} /><input id="mobile-store-search" value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && (event.nativeEvent.isComposing || event.keyCode === 229)) event.preventDefault() }} placeholder="Search the catalogue" autoComplete="off" /><button type="submit">Search</button></form>{suggestions.map((product) => <Link key={product.slug} href={`/products/${product.slug}`} onClick={() => setSearchOpen(false)}>{product.title}<small>{product.subcategory}</small></Link>)}</div>}
    </>
  )
}
