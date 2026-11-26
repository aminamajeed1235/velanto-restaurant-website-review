'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowDown, ArrowRight, ArrowUpRight, Menu as MenuIcon, X } from 'lucide-react'

const navItems = [
  ['Menu', '#menu'],
  ['The table', '#about'],
  ['Find us', '#visit'],
]

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('Burgers')
  const categories = ['Burgers', 'Slow-cooked meats', 'Sides', 'Drinks']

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
          <a className="header-order" href="#menu">Explore menu <ArrowUpRight size={15} /></a>
          <button className="mobile-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <MenuIcon />}</button>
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

      <section className="menu-section section-pad" id="menu">
        <div className="menu-heading"><div><p className="eyebrow">A SEAT AT THE TABLE</p><h2>Explore<br /><em>the menu.</em></h2></div><p className="menu-intro">Good things are on the menu.<br />The full details are coming soon.</p></div>
        <div className="menu-tabs" role="tablist" aria-label="Menu categories">{categories.map((category, index) => <button key={category} role="tab" aria-selected={activeCategory === category} className={activeCategory === category ? 'active' : ''} onClick={() => setActiveCategory(category)}><span>0{index + 1}</span>{category}</button>)}</div>
        <div className="menu-feature" role="tabpanel"><div className="menu-feature-image"><Image src={activeCategory === 'Slow-cooked meats' ? '/velanto-brisket.png' : '/velanto-hero.png'} alt={activeCategory === 'Slow-cooked meats' ? 'Editorial image of slow-cooked beef' : 'Editorial image of a smash burger'} fill sizes="(max-width: 760px) 100vw, 50vw" /></div><div className="menu-feature-copy"><p className="eyebrow">{activeCategory.toUpperCase()}</p><h3>Something<br /><em>worth savouring.</em></h3><p>Menu details and pricing are being confirmed with the restaurant. Check back soon for the complete selection.</p><span className="menu-note">MENU CONTENT TO BE CONFIRMED</span></div></div>
        <p className="disclaimer">Menu categories shown for demonstration. Dishes, availability and prices have not been supplied or verified.</p>
      </section>

      <section className="visit-section" id="visit">
        <div className="visit-title"><p className="eyebrow light">MAKE AN EVENING OF IT</p><h2>Come find<br /><em>your table.</em></h2></div>
        <div className="visit-info"><div><p className="eyebrow light">VELANTO BY RAR</p><p>Outlet #7 &amp; 8, One Destination<br />Sector C, DHA, Multan 60000<br />Pakistan</p></div><div className="visit-actions"><a className="button button-light" href="https://maps.google.com/?q=Outlet+7+8+One+Destination+DHA+Multan" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={15} /></a><p className="provisional">Address and directions are provided for reference; please confirm before visiting.</p></div></div>
      </section>

      <footer className="site-footer"><a className="wordmark" href="#home">VELANTO <span>BY RAR</span></a><p>Outlet #7 &amp; 8, One Destination · DHA, Multan</p><a href="#home" className="back-top">Back to top <ArrowUpRight size={14} /></a><small>Independent website concept · © 2026</small></footer>
      <a className="mobile-menu-cta" href="#menu">Explore menu <ArrowRight size={16} /></a>
    </main>
  )
}
