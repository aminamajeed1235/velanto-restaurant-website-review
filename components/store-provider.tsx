'use client'

import type { ReactNode } from 'react'
import { StoreProvider as StoreStateProvider } from '@/components/store-context'

export function StoreProvider({ children }: { children: ReactNode }) {
  return <StoreStateProvider>{children}</StoreStateProvider>
}
