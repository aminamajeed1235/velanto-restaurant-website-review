'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { formatPrice } from '@/lib/store-utils'
import { useStore } from '@/components/store-context'

export function CartDrawer() {
  const { lines, count, subtotal, cartOpen, closeCart, setQuantity, removeFromCart } = useStore()
  const [checkout, setCheckout] = useState(false)
  const [coupon, setCoupon] = useState('')
  const [couponMessage, setCouponMessage] = useState('')
  const [checkoutMessage, setCheckoutMessage] = useState('')

  useEffect(() => {
    if (!cartOpen) return
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') closeCart() }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [cartOpen, closeCart])

  if (!cartOpen) return null

  const close = () => { closeCart(); setCheckout(false); setCheckoutMessage('') }

  return (
    <div className="cart-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) close() }}>
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-heading">
        <div className="cart-heading">
          <div><p className="eyebrow">THE CUT PRICE · PREVIEW</p><h2 id="cart-heading">{checkout ? 'Checkout' : 'Your bag'} <span>{count.toString().padStart(2, '0')}</span></h2></div>
          <button className="close-button" type="button" onClick={close} aria-label="Close shopping bag"><X size={20} /></button>
        </div>
        {!checkout ? <>
          {lines.length ? <div className="cart-lines">{lines.map((line) => <article className="cart-line" key={line.key}>
            <Link href={`/products/${line.product.slug}`} className="cart-line-image" onClick={close} aria-label={`View ${line.product.title}`}><Image src={line.product.imageUrl} alt="" fill sizes="92px" unoptimized /></Link>
            <div className="cart-line-info"><Link href={`/products/${line.product.slug}`} onClick={close}>{line.product.title}</Link>{line.variant && <small>Size: {line.variant}</small>}<strong>{formatPrice(line.product.price * line.quantity)}</strong>
              <div className="quantity-control"><button type="button" onClick={() => setQuantity(line.key, line.quantity - 1)} aria-label={`Decrease ${line.product.title} quantity`}><Minus size={13} /></button><output aria-label={`Quantity ${line.quantity}`}>{line.quantity}</output><button type="button" onClick={() => setQuantity(line.key, line.quantity + 1)} aria-label={`Increase ${line.product.title} quantity`}><Plus size={13} /></button></div>
              <button className="remove-item" type="button" onClick={() => removeFromCart(line.key)}>Remove</button>
            </div>
          </article>)}</div> : <div className="empty-cart"><ShoppingBag size={30} /><h3>Your bag is still open.</h3><p>Pick out a find to get started.</p><button type="button" className="text-button" onClick={close}>Keep browsing <ArrowRight size={15} /></button></div>}
          {lines.length > 0 && <div className="cart-summary">
            <form className="coupon-row" onSubmit={(event) => { event.preventDefault(); setCouponMessage('Coupon validation is not connected in this preview. No discount was applied.') }}><label className="sr-only" htmlFor="coupon-code">Coupon code</label><input id="coupon-code" value={coupon} onChange={(event) => setCoupon(event.target.value)} placeholder="Coupon code" /><button type="submit" disabled={!coupon.trim()}>Apply</button></form>
            {couponMessage && <p className="form-note" role="status">{couponMessage}</p>}
            <div className="cart-total"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
            <p className="shipping-note">Shipping and taxes are not calculated in this local preview.</p>
            <button className="button button-primary full-width" type="button" onClick={() => { setCheckout(true); setCheckoutMessage('') }}>Continue to checkout <ArrowRight size={16} /></button>
            <p className="preview-disclaimer">Preview checkout only · orders are not sent or saved.</p>
          </div>}
        </> : <div className="checkout-preview">
          <button type="button" className="back-to-bag" onClick={() => setCheckout(false)}><ArrowLeft size={15} /> Back to bag</button>
          <h3>Review your order</h3>
          <p className="preview-disclaimer checkout-alert">This checkout is a prototype. No order, payment, or customer details are transmitted or saved.</p>
          <div className="checkout-summary">{lines.map((line) => <div key={line.key}><span>{line.product.title}{line.variant ? ` · ${line.variant}` : ''} × {line.quantity}</span><strong>{formatPrice(line.product.price * line.quantity)}</strong></div>)}</div>
          <div className="cart-total"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
          <form onSubmit={(event) => { event.preventDefault(); setCheckoutMessage('This local preview does not place orders. Connect checkout and order processing before launch.') }}>
            <label>Name<input name="name" autoComplete="name" required /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required /></label>
            <label>Phone<input name="tel" type="tel" autoComplete="tel" required /></label>
            <label>Delivery address<textarea name="address" autoComplete="street-address" rows={3} required /></label>
            <button className="button button-primary full-width" type="submit">Review details <ArrowRight size={16} /></button>
          </form>
          {checkoutMessage && <p className="form-note" role="status">{checkoutMessage}</p>}
        </div>}
      </aside>
    </div>
  )
}
