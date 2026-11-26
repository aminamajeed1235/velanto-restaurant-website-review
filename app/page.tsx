'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowDown, ArrowRight, ArrowUpRight, Menu as MenuIcon, ShoppingBag, X } from 'lucide-react'
import { RestaurantExperience, RestaurantProvider, useRestaurantCart } from '@/components/restaurant-experience'

const navItems = [
  ['Menu', '#menu'],
  ['The table', '#about'],
  ['Find us', '#visit'],
]

export default function Home() {
  return <RestaurantProvider><RestaurantSite /></RestaurantProvider>
}

function RestaurantSite() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { count, subtotal, openCart } = useRestaurantCart()

  return (
    <main>
      <section className="hero" id="home">
        <Image className="hero-image" src="/velanto-hero.png" alt="A richly seared double smash burger in warm, cinematic light" fill priority sizes="100vw" />
        <div className="hero-shade" />
        <header className="site-header">
          <a className="wordmark" href="#home" aria-label="Velanto by RAR home">VELANTO <span>BY RAR</span></a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <button className="header-order cart-header-button" onClick={openCart} aria-label={`Open shopping bag, ${count} items`}>Your bag <span className="cart-count">{count}</span><ShoppingBag size={15} /></button>
          <div className="mobile-header-actions"><button className="mobile-cart-trigger" onClick={openCart} aria-label={`Open shopping bag, ${count} items`}><ShoppingBag size={19} /><span>{count}</span></button><button className="mobile-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <MenuIcon />}</button></div>
        </header>
        {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}<ArrowRight size={17} /></a>)}</nav>}
        <div className="hero-copy">
          <p className="eyebrow light">DHA MULTAN <span>—</span> PAKISTAN</p>
          <h1>Made to<br />make you<br /><em>crave.</em></h1>
          <p className="hero-note">Bold flavours. Slow-cooked goodness.<br />A better kind of burger experience.</p>
          <a className="button button-light" href="#menu">Explore the menu <ArrowRight size={16} /></a>
        </div>
        <div className="hero-bottom"><span>01 / FOOD, WITH FEELING</span><a href="#intro" aria-label="Scroll to discover"><ArrowDown size={17} /></a><span>MULTAN · 30°11′N</span></div>
      </section>

      <section className="intro section-pad" id="intro">
        <div className="intro-top"><p className="eyebrow">A DIFFERENT KIND OF CRAVING</p><p className="intro-index">EST. AT THE TABLE<br />DHA · MULTAN</p></div>
        <div className="intro-grid">
          <h2>Good food<br />needs no <em>introduction.</em></h2>
          <div className="intro-aside"><span className="rule" /><p>A place for beef smash burgers and slow-cooked cuts. Made for the first bite, the long lunch, and whatever comes after.</p><a className="text-link" href="#menu">Take a look around <ArrowRight size={15} /></a></div>
        </div>
      </section>

      <section className="food-story" id="about">
        <div className="food-photo"><Image src="/velanto-brisket.png" alt="Slow-cooked brisket, richly browned and tender" fill sizes="(max-width: 760px) 100vw, 57vw" /></div>
        <div className="food-copy"><p className="eyebrow light">SLOW COOKED. NEVER RUSHED.</p><h2>The good<br />things take<br /><em>their time.</em></h2><p>From beef smash burgers to slow-cooked meat, the focus is on food with presence. Nothing more needs to be said.</p><a className="text-link light-link" href="#visit">Come by <ArrowRight size={15} /></a><span className="food-serial">02 — THE CRAFT OF CRAVING</span></div>
      </section>

      <RestaurantExperience />

      <section className="visit-section" id="visit">
        <div className="visit-title"><p className="eyebrow light">MAKE AN EVENING OF IT</p><h2>Come find<br /><em>your table.</em></h2></div>
        <div className="visit-info"><div><p className="eyebrow light">VELANTO BY RAR</p><p>Outlet #7 &amp; 8, One Destination<br />Sector C, DHA, Multan 60000<br />Pakistan</p></div><div className="visit-actions"><span className="provisional">The exact map pin has not been verified, so directions are not available yet. Please confirm the address before visiting.</span></div></div>
      </section>

      <footer className="site-footer"><a className="wordmark" href="#home">VELANTO <span>BY RAR</span></a><p>Outlet #7 &amp; 8, One Destination · DHA, Multan</p><a href="#home" className="back-top">Back to top <ArrowUpRight size={14} /></a><small>Independent website concept · © 2026</small></footer>
      <button className="mobile-menu-cta" onClick={openCart}><ShoppingBag size={16} /> View bag <span>{count} items</span><strong>Rs. {new Intl.NumberFormat('en-PK').format(subtotal)}</strong></button>
    </main>
  )
}
