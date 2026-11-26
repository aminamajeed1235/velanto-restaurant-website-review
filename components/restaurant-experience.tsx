'use client'

import Image from 'next/image'
import { createContext, FormEvent, ReactNode, useContext, useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ChefHat, Clock3, MapPin, MessageCircle, Minus, Plus, Send, ShoppingBag, ShoppingCart, Sparkles, X } from 'lucide-react'
import { chatbotResponses, demoMenu, menuCategories, MenuCategory, MenuProduct, restaurantConfig } from '@/lib/restaurant-config'

type CartLine = { id: string; quantity: number; addOns: string[] }
type ChatMessage = { id: number; text: string; from: 'guest' | 'assistant'; time: string }
type CartContextValue = { lines: CartLine[]; count: number; subtotal: number; add: (id: string, addOns?: string[]) => void; change: (id: string, delta: number) => void; remove: (id: string) => void; openCart: () => void; isCartOpen: boolean; closeCart: () => void }
const CartContext = createContext<CartContextValue | null>(null)
const money = (amount: number) => `Rs. ${new Intl.NumberFormat('en-PK').format(amount)}`
const productById = (id: string) => demoMenu.find((product) => product.id === id)!
const addOnPrice = (id: string, addOnId: string) => productById(id).addOns?.find((addOn) => addOn.id === addOnId)?.price ?? 0

export function RestaurantProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const add = (id: string, addOns: string[] = []) => setLines((current) => {
    const key = [...addOns].sort().join(',')
    const found = current.find((line) => line.id === id && [...line.addOns].sort().join(',') === key)
    if (found) return current.map((line) => line === found ? { ...line, quantity: line.quantity + 1 } : line)
    return [...current, { id, quantity: 1, addOns }]
  })
  const change = (id: string, delta: number) => setLines((current) => current.flatMap((line, index) => {
    if (index !== Number(id)) return [line]
    const quantity = line.quantity + delta
    return quantity > 0 ? [{ ...line, quantity }] : []
  }))
  const remove = (key: string) => setLines((current) => current.filter((_, index) => index !== Number(key)))
  const count = lines.reduce((sum, line) => sum + line.quantity, 0)
  const subtotal = lines.reduce((sum, line) => sum + line.quantity * (productById(line.id).price + line.addOns.reduce((extra, addOn) => extra + addOnPrice(line.id, addOn), 0)), 0)
  const value = useMemo(() => ({ lines, count, subtotal, add, change, remove, openCart: () => setIsCartOpen(true), isCartOpen, closeCart: () => setIsCartOpen(false) }), [lines, count, subtotal, isCartOpen])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useRestaurantCart() {
  const value = useContext(CartContext)
  if (!value) throw new Error('useRestaurantCart must be used inside RestaurantProvider')
  return value
}

function ProductRow({ product, onDetail }: { product: MenuProduct; onDetail: (product: MenuProduct) => void }) {
  const { add } = useRestaurantCart()
  return <article className="menu-product">
    <button className="menu-product-photo" onClick={() => onDetail(product)} aria-label={`View ${product.name} details`}>
      <Image src={product.image} alt={product.name} fill sizes="(max-width: 700px) 35vw, 180px" />
      <span className={`availability${product.available ? '' : ' unavailable'}`}>{product.available ? 'Available · demo' : 'Currently unavailable'}</span>
    </button>
    <div className="menu-product-copy">
      <button className="menu-product-name" onClick={() => onDetail(product)}>{product.name}<ArrowDown size={13} /></button>
      <p>{product.description}</p>
      <div className="menu-product-bottom"><strong>{money(product.price)}</strong><button className="add-button" disabled={!product.available} onClick={() => add(product.id)}>{product.available ? <><Plus size={14} /> Add</> : 'Unavailable'}</button></div>
    </div>
  </article>
}

function ProductDialog({ product, onClose }: { product: MenuProduct | null; onClose: () => void }) {
  const { add, openCart } = useRestaurantCart()
  const [selected, setSelected] = useState<string[]>([])
  if (!product) return null
  const addToCart = () => { add(product.id, selected); setSelected([]); onClose(); openCart() }
  return <div className="order-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <section className="product-dialog" role="dialog" aria-modal="true" aria-labelledby="product-dialog-title">
      <button className="dialog-close" onClick={onClose} aria-label="Close product details"><X size={19} /></button>
      <div className="product-dialog-image"><Image src={product.image} alt={product.name} fill sizes="(max-width: 700px) 90vw, 500px" /></div>
      <div className="product-dialog-copy"><p className="eyebrow">{product.category.toUpperCase()} · DEMO ITEM</p><h3 id="product-dialog-title">{product.name}</h3><p>{product.description}</p>
        {product.addOns?.length ? <fieldset className="addon-fieldset"><legend>Make it yours <span>OPTIONAL</span></legend>{product.addOns.map((addOn) => <label key={addOn.id}><span><input type="checkbox" checked={selected.includes(addOn.id)} onChange={() => setSelected((current) => current.includes(addOn.id) ? current.filter((id) => id !== addOn.id) : [...current, addOn.id])} />{addOn.label}</span><strong>+ {money(addOn.price)}</strong></label>)}</fieldset> : null}
        <div className="dialog-action"><strong>{money(product.price + selected.reduce((total, id) => total + addOnPrice(product.id, id), 0))}</strong><button className="button button-burgundy" disabled={!product.available} onClick={addToCart}><ShoppingBag size={16} /> Add to order</button></div>
      </div>
    </section>
  </div>
}

function CheckoutForm({ onBack }: { onBack: () => void }) {
  const { lines, subtotal } = useRestaurantCart()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [orderType, setOrderType] = useState<'Pickup' | 'Delivery'>('Pickup')
  const [address, setAddress] = useState('')
  const [notes, setNotes] = useState('')
  const [review, setReview] = useState(false)
  const items = lines.map((line) => {
    const product = productById(line.id)
    const extras = line.addOns.reduce((sum, id) => sum + addOnPrice(line.id, id), 0)
    const addOnNames = line.addOns.map((id) => product.addOns?.find((addOn) => addOn.id === id)?.label).filter(Boolean)
    return { ...line, product, extras, addOnNames, lineTotal: (product.price + extras) * line.quantity }
  })
  const deliveryFee = orderType === 'Delivery' ? restaurantConfig.delivery.fee : 0
  const orderTotal = subtotal + (deliveryFee ?? 0)
  const message = `Hello! I would like to place an order from ${restaurantConfig.name}.\n\nCustomer Name: ${name}\nPhone: ${phone}\nOrder Type: ${orderType}${orderType === 'Delivery' ? `\nAddress: ${address}` : ''}\n\nORDER DETAILS:\n\n${items.map((item) => `${item.product.name}${item.addOnNames.length ? ` (${item.addOnNames.join(', ')})` : ''} × ${item.quantity} — ${money(item.lineTotal)}`).join('\n')}\n\nSubtotal: ${money(subtotal)}${orderType === 'Delivery' ? `\nDelivery Fee: ${deliveryFee === null ? 'To be confirmed' : money(deliveryFee)}` : ''}\nOrder Total${orderType === 'Delivery' && deliveryFee === null ? ' (before delivery fee confirmation)' : ''}: ${money(orderTotal)}\n\nSpecial Instructions:\n${notes || 'None'}\n\nPlease confirm my order. Thank you!`
  const submitDetails = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setReview(true) }
  const sendOrder = () => { if (restaurantConfig.whatsappEnabled) window.open(`https://wa.me/${restaurantConfig.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer') }
  return <div className="checkout-flow">
    <button className="back-link" onClick={review ? () => setReview(false) : onBack}><ArrowLeft size={15} /> {review ? 'Edit details' : 'Back to bag'}</button>
    <p className="eyebrow">{review ? 'LOOK IT OVER ONCE' : 'JUST A FEW DETAILS'}</p>
    <h3>{review ? 'Review your order.' : 'Where should it go?'}</h3>
    {!review ? <form className="checkout-form" onSubmit={submitDetails}>
      <label>Your name<input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required /></label>
      <label>Phone number<input value={phone} onChange={(event) => setPhone(event.target.value)} inputMode="tel" autoComplete="tel" required /></label>
      <fieldset className="order-type"><legend>How would you like it?</legend><label><input type="radio" name="order-type" checked={orderType === 'Pickup'} onChange={() => setOrderType('Pickup')} /> Pickup</label><label><input type="radio" name="order-type" checked={orderType === 'Delivery'} onChange={() => setOrderType('Delivery')} disabled={!restaurantConfig.delivery.enabled} /> Delivery</label></fieldset>
      {orderType === 'Delivery' && <label>Delivery address<textarea value={address} onChange={(event) => setAddress(event.target.value)} required rows={2} /></label>}
      <label>Notes for the kitchen <span className="optional-label">OPTIONAL</span><textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={2} placeholder="Anything we should know?" /></label>
      <button className="button button-burgundy full-button" type="submit">Review order <ArrowRight size={15} /></button>
    </form> : <div className="order-review">
      <div className="review-contact"><b>{name}</b><span>{phone} · {orderType}</span>{orderType === 'Delivery' && <span>{address}</span>}</div>
      <div className="review-lines">{items.map((item) => <div key={`${item.id}-${item.addOns.join()}`}><span>{item.product.name}{item.addOnNames.length ? ` · ${item.addOnNames.join(', ')}` : ''} × {item.quantity}</span><b>{money(item.lineTotal)}</b></div>)}</div>
      <div className="review-subtotal"><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
      {orderType === 'Delivery' && <div className="review-subtotal"><span>Delivery fee</span><strong>{deliveryFee === null ? 'To be confirmed' : money(deliveryFee)}</strong></div>}
      <div className="review-subtotal order-total"><strong>{orderType === 'Delivery' && deliveryFee === null ? 'Order total so far' : 'Order total'}</strong><strong>{money(orderTotal)}</strong></div>
      {orderType === 'Delivery' && deliveryFee === null && <p className="delivery-note">The restaurant will confirm any delivery fee before accepting the order.</p>}
      <p className="review-notes"><b>Special instructions</b><br />{notes || 'None'}</p>
      <button className="button button-burgundy full-button" disabled={!restaurantConfig.whatsappEnabled} onClick={sendOrder}><MessageCircle size={16} /> {restaurantConfig.whatsappEnabled ? 'Continue to WhatsApp' : 'WhatsApp ordering awaits confirmation'}</button>
      <p className="handoff-note">{restaurantConfig.whatsappEnabled ? 'WhatsApp will open with a prepared message. Review it there and press Send. The restaurant must confirm your order.' : 'This demo does not send orders. The WhatsApp number is awaiting restaurant confirmation.'}</p>
      <pre className="message-preview">{message}</pre>
    </div>}
    <p className="demo-banner">DEMO ORDER FLOW · NO ORDER IS SENT OR ACCEPTED</p>
  </div>
}

function CartDrawer() {
  const { lines, subtotal, change, remove, isCartOpen, closeCart } = useRestaurantCart()
  const [checkout, setCheckout] = useState(false)
  if (!isCartOpen) return null
  const beginCheckout = () => setCheckout(true)
  const close = () => { closeCart(); setCheckout(false) }
  return <div className="order-overlay cart-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) close() }}>
    <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
      <div className="cart-drawer-heading"><div><p className="eyebrow">A LITTLE SOMETHING GOOD</p><h2 id="cart-title">{checkout ? 'Your order' : 'Your bag'}<span>{lines.reduce((sum, line) => sum + line.quantity, 0).toString().padStart(2, '0')}</span></h2></div><button className="dialog-close" onClick={close} aria-label="Close cart"><X size={19} /></button></div>
      {!checkout ? <>
        {lines.length ? <div className="cart-line-list">{lines.map((line, index) => { const product = productById(line.id); const extra = line.addOns.reduce((sum, id) => sum + addOnPrice(line.id, id), 0); return <article className="cart-line" key={`${line.id}-${index}`}>
          <div className="cart-line-image"><Image src={product.image} alt="" fill sizes="74px" /></div><div className="cart-line-main"><h3>{product.name}</h3>{line.addOns.map((id) => <span className="cart-addon" key={id}>+ {product.addOns?.find((item) => item.id === id)?.label}</span>)}<strong>{money((product.price + extra) * line.quantity)}</strong><div className="quantity-control"><button onClick={() => change(String(index), -1)} aria-label={`Decrease ${product.name} quantity`}><Minus size={13} /></button><span>{line.quantity}</span><button onClick={() => change(String(index), 1)} aria-label={`Increase ${product.name} quantity`}><Plus size={13} /></button></div><button className="remove-line" onClick={() => remove(String(index))}>Remove</button></div>
        </article> })}</div> : <div className="empty-cart"><ShoppingBag size={31} /><h3>A little room for something good.</h3><p>Your bag is waiting for its first bite.</p><button className="text-link" onClick={close}>Explore the menu <ArrowRight size={15} /></button></div>}
        {lines.length > 0 && <div className="cart-summary"><div><span>Subtotal</span><strong>{money(subtotal)}</strong></div><div className="cart-order-total"><span>Order total</span><strong>{money(subtotal)}</strong></div><p>No delivery fee is included; any fee must be confirmed by the restaurant.</p><button className="button button-burgundy full-button" onClick={beginCheckout}>Continue to checkout <ArrowRight size={16} /></button><p className="cart-demo-warning">Demonstration cart only · no order is sent</p></div>}
      </> : <CheckoutForm onBack={() => setCheckout(false)} />}
    </aside>
  </div>
}

function WhatsAppMark() {
  return <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.14 6.44 2.14 11.9c0 1.75.46 3.46 1.33 4.97L2 22l5.26-1.38a9.89 9.89 0 0 0 4.78 1.22h.01c5.46 0 9.9-4.44 9.9-9.9a9.87 9.87 0 0 0-2.9-7.02A9.84 9.84 0 0 0 12.04 2zm.01 18.18h-.01c-1.5 0-2.98-.4-4.27-1.17l-.31-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.4c0-4.56 3.71-8.27 8.28-8.27 2.21 0 4.29.86 5.85 2.43a8.22 8.22 0 0 1 2.42 5.85c0 4.56-3.71 8.27-8.27 8.27zm4.54-6.2c-.25-.13-1.48-.73-1.71-.81-.23-.09-.4-.13-.57.13-.17.25-.65.81-.8.98-.15.17-.3.19-.55.06-.25-.13-1.06-.39-2.01-1.24-.74-.65-1.24-1.46-1.39-1.71-.15-.26-.02-.39.11-.52.11-.11.25-.3.38-.45.13-.15.17-.25.25-.42.09-.17.05-.32-.02-.45-.06-.13-.57-1.37-.78-1.88-.2-.5-.42-.43-.57-.44-.15 0-.32 0-.49 0-.17 0-.45.06-.68.32-.23.26-.87.85-.87 2.08s.89 2.41 1.02 2.58c.13.17 1.75 2.67 4.23 3.74.59.25 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.48-.61 1.69-1.2.21-.59.21-1.1.15-1.2-.06-.11-.23-.17-.49-.3z" /></svg>
}

export function RestaurantExperience() {
  const [category, setCategory] = useState<MenuCategory>('Burgers')
  const { add, openCart, count } = useRestaurantCart()
  const [detail, setDetail] = useState<MenuProduct | null>(null)
  const visibleProducts = demoMenu.filter((product) => product.category === category)
  const featured = visibleProducts[0]
  const recommended = featured?.recommended?.map((id) => demoMenu.find((item) => item.id === id)).filter((item): item is MenuProduct => Boolean(item)) ?? []
  return <>
    <section className="menu-section section-pad demo-menu" id="menu">
      <div className="menu-heading"><div><p className="eyebrow">A SEAT AT THE TABLE</p><h2>Explore<br /><em>the menu.</em></h2></div><div className="menu-intro-wrap"><p className="menu-intro">A few things for your next craving.<br />Choose a category to find your favourite.</p><button className="desktop-bag-button" onClick={openCart}><ShoppingBag size={17} /> Your bag <span>{count}</span></button></div></div>
      <div className="demo-menu-notice"><Sparkles size={14} /><span>DEMO MENU — Items and prices are illustrative and subject to restaurant confirmation.</span></div>
      <div className="menu-tabs" role="tablist" aria-label="Menu categories">{menuCategories.map((item, index) => <button key={item} id={`tab-${index}`} role="tab" aria-selected={category === item} aria-controls="menu-items" className={category === item ? 'active' : ''} onClick={() => setCategory(item)}><span>0{index + 1}</span>{item}</button>)}</div>
      <div className="menu-product-grid" id="menu-items" role="tabpanel" aria-labelledby={`tab-${menuCategories.indexOf(category)}`}>{visibleProducts.map((product) => <ProductRow key={product.id} product={product} onDetail={setDetail} />)}</div>
      {recommended.length > 0 && <div className="recommendation-strip"><div><p className="eyebrow">A GOOD THING ON THE SIDE</p><h3>Make it a little more.</h3></div>{recommended.map((product) => <div className="recommendation-item" key={product.id}><span>{product.name}</span><b>{money(product.price)}</b><button onClick={() => add(product.id)} aria-label={`Add ${product.name}`}><Plus size={14} /></button></div>)}</div>}
      <p className="menu-legal">DEMO MENU · Illustrative dishes and prices only. Availability and all details must be confirmed by the restaurant before launch.</p>
    </section>
    {detail && <ProductDialog product={detail} onClose={() => setDetail(null)} />}
    <CartDrawer />
    <AssistantChat />
    <div className="floating-order-tools"><button className="whatsapp-launcher" onClick={openCart} aria-label="Open your bag to start a WhatsApp order"><WhatsAppMark /><span>Order</span></button></div>
  </>
}

const quickActions = [
  { label: 'Explore Menu', key: 'menu', icon: ShoppingCart },
  { label: 'Popular Items', key: 'popular', icon: Sparkles },
  { label: 'View Combos', key: 'combos', icon: ChefHat },
  { label: 'How to Order', key: 'order', icon: ArrowRight },
  { label: 'Restaurant Location', key: 'location', icon: MapPin },
  { label: 'Opening Hours', key: 'hours', icon: Clock3 },
  { label: 'Contact Restaurant', key: 'contact', icon: MessageCircle },
] as const

function AssistantChat() {
  const { openCart } = useRestaurantCart()
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([{ id: 1, from: 'assistant', text: 'Hey there! Welcome to VELANTO BY RAR. What would you like to explore today?', time: 'Now' }])
  const [typing, setTyping] = useState(false)
  const respond = (key: string) => {
    if (key === 'menu') document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })
    const response = chatbotResponses[key as keyof typeof chatbotResponses] ?? 'I can help with the menu, demo combos, ordering steps, location, provisional hours or public contact listing. For anything else, please contact the restaurant directly.'
    const action = quickActions.find((item) => item.key === key)
    setMessages((current) => [...current, ...(action ? [{ id: Date.now(), from: 'guest' as const, text: action.label, time: 'Now' }] : [])])
    setTyping(true)
    window.setTimeout(() => { setMessages((current) => [...current, { id: Date.now() + 1, from: 'assistant', text: response, time: new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' }).format(new Date()) }]); setTyping(false) }, 420)
  }
  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = input.trim()
    if (!value) return
    setMessages((current) => [...current, { id: Date.now(), from: 'guest', text: value, time: 'Now' }])
    setInput('')
    const lower = value.toLowerCase()
    const key = lower.includes('menu') || lower.includes('burger') ? 'menu' : lower.includes('popular') ? 'popular' : lower.includes('combo') ? 'combos' : lower.includes('order') ? 'order' : lower.includes('where') || lower.includes('location') || lower.includes('address') ? 'location' : lower.includes('hour') || lower.includes('open') || lower.includes('time') ? 'hours' : lower.includes('phone') || lower.includes('contact') || lower.includes('number') ? 'contact' : 'fallback'
    respond(key)
  }
  const reset = () => { setMessages([{ id: Date.now(), from: 'assistant', text: 'Hey there! Welcome to VELANTO BY RAR. What would you like to explore today?', time: 'Now' }]); setTyping(false) }
  useEffect(() => {
    const openAssistant = () => setIsOpen(true)
    window.addEventListener('velanto-open-assistant', openAssistant)
    return () => window.removeEventListener('velanto-open-assistant', openAssistant)
  }, [])
  return <>
    <button className="assistant-launcher" onClick={() => setIsOpen((value) => !value)} aria-label={isOpen ? 'Close Velanto Assistant' : 'Open Velanto Assistant'} aria-expanded={isOpen}>{isOpen ? <X size={20} /> : <MessageCircle size={20} />}<span className="assistant-dot" /></button>
    {isOpen && <section className="assistant-window" aria-label="Velanto Assistant chat">
      <header className="assistant-header"><span className="assistant-avatar"><ChefHat size={18} /></span><div><strong>VELANTO ASSISTANT</strong><small><span /> Here to help · scripted guide</small></div><button onClick={reset} aria-label="Reset conversation" title="Reset conversation"><ArrowDown size={15} /></button><button onClick={() => setIsOpen(false)} aria-label="Close chat"><X size={17} /></button></header>
      <div className="assistant-messages" aria-live="polite">{messages.map((message) => <div key={message.id} className={`chat-message ${message.from}`}><p>{message.text}</p><time>{message.time}</time></div>)}{typing && <div className="typing-indicator" aria-label="Assistant is typing"><i /><i /><i /></div>}</div>
      <div className="assistant-quick-actions"><p>QUICK QUESTIONS</p><div>{quickActions.map((item) => <button key={item.key} onClick={() => respond(item.key)}>{item.label}</button>)}</div></div>
      <form className="assistant-input" onSubmit={send}><label className="sr-only" htmlFor="assistant-question">Ask about menu, location, hours or ordering</label><input id="assistant-question" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask us something…" /><button aria-label="Send message" disabled={!input.trim()}><Send size={16} /></button></form>
      <button className="assistant-order-cta" onClick={() => { setIsOpen(false); openCart() }}><MessageCircle size={14} /> Review a WhatsApp order <ArrowRight size={13} /></button>
      <p className="assistant-disclaimer">Scripted demo · Not connected to restaurant systems. Live WhatsApp is awaiting confirmation.</p>
    </section>}
  </>
}
