'use client'

import { createContext, ReactNode, useContext, useMemo, useState } from 'react'
import type { StoreProduct } from '@/lib/store-data'

export type CartLine = {
  key: string
  product: StoreProduct
  variant: string | null
  quantity: number
}

type StoreContextValue = {
  lines: CartLine[]
  count: number
  subtotal: number
  cartOpen: boolean
  wishlisted: string[]
  addToCart: (product: StoreProduct, variant?: string | null, quantity?: number) => void
  setQuantity: (key: string, quantity: number) => void
  removeFromCart: (key: string) => void
  openCart: () => void
  closeCart: () => void
  toggleWishlist: (slug: string) => void
  isWishlisted: (slug: string) => boolean
}

const StoreContext = createContext<StoreContextValue | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([])
  const [wishlisted, setWishlisted] = useState<string[]>([])
  const [cartOpen, setCartOpen] = useState(false)

  const addToCart = (product: StoreProduct, variant: string | null = null, quantity = 1) => {
    const key = `${product.slug}:${variant ?? 'default'}`
    setLines((current) => {
      const existing = current.find((line) => line.key === key)
      if (existing) return current.map((line) => line.key === key ? { ...line, quantity: line.quantity + quantity } : line)
      return [...current, { key, product, variant, quantity }]
    })
  }

  const setQuantity = (key: string, quantity: number) => {
    setLines((current) => quantity < 1
      ? current.filter((line) => line.key !== key)
      : current.map((line) => line.key === key ? { ...line, quantity: Math.min(quantity, 20) } : line))
  }

  const removeFromCart = (key: string) => setLines((current) => current.filter((line) => line.key !== key))
  const toggleWishlist = (slug: string) => setWishlisted((current) => current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug])
  const count = lines.reduce((total, line) => total + line.quantity, 0)
  const subtotal = lines.reduce((total, line) => total + line.product.price * line.quantity, 0)
  const value = useMemo(() => ({
    lines,
    count,
    subtotal,
    cartOpen,
    wishlisted,
    addToCart,
    setQuantity,
    removeFromCart,
    openCart: () => setCartOpen(true),
    closeCart: () => setCartOpen(false),
    toggleWishlist,
    isWishlisted: (slug: string) => wishlisted.includes(slug),
  }), [lines, count, subtotal, cartOpen, wishlisted])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const value = useContext(StoreContext)
  if (!value) throw new Error('useStore must be used inside StoreProvider')
  return value
}
