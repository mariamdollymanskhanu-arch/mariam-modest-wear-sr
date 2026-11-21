'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  SEED_PRODUCTS,
  type CartItem,
  type Order,
  type OrderStatus,
  type PaymentStatus,
  type Product,
} from '@/lib/data'

export type Customer = { name: string; phone: string; email?: string }

type StoreState = {
  products: Product[]
  cart: CartItem[]
  orders: Order[]
  customer: Customer | null
  adminSignedIn: boolean
}

type StoreContextValue = StoreState & {
  hydrated: boolean
  addToCart: (item: CartItem) => void
  updateCartQuantity: (index: number, quantity: number) => void
  removeFromCart: (index: number) => void
  clearCart: () => void
  placeOrder: (order: Omit<Order, 'id' | 'createdAt' | 'status' | 'paymentStatus'>) => Order
  updateOrderStatus: (id: string, status: OrderStatus) => void
  updatePaymentStatus: (id: string, status: PaymentStatus) => void
  upsertProduct: (product: Product) => void
  deleteProduct: (id: string) => void
  signIn: (customer: Customer) => void
  signOut: () => void
  setAdminSignedIn: (value: boolean) => void
}

const STORAGE_KEY = 'mmw-store-v1'

const initialState: StoreState = {
  products: SEED_PRODUCTS,
  cart: [],
  orders: [],
  customer: null,
  adminSignedIn: false,
}

const StoreContext = createContext<StoreContextValue | null>(null)

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StoreState>(initialState)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) setState({ ...initialState, ...JSON.parse(raw) })
    } catch {
      // Corrupted storage falls back to the seed catalogue.
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state, hydrated])

  const addToCart = useCallback((item: CartItem) => {
    setState((s) => {
      const product = s.products.find((p) => p.id === item.productId)
      if (!product) return s
      const index = s.cart.findIndex(
        (c) => c.productId === item.productId && c.size === item.size && c.colour === item.colour,
      )
      const cart = [...s.cart]
      if (index >= 0) {
        cart[index] = {
          ...cart[index],
          quantity: Math.min(product.stock, cart[index].quantity + item.quantity),
        }
      } else {
        cart.push({ ...item, quantity: Math.min(product.stock, item.quantity) })
      }
      return { ...s, cart }
    })
  }, [])

  const updateCartQuantity = useCallback((index: number, quantity: number) => {
    setState((s) => {
      const item = s.cart[index]
      const product = s.products.find((p) => p.id === item?.productId)
      if (!item || !product) return s
      const cart = [...s.cart]
      cart[index] = { ...item, quantity: Math.max(1, Math.min(product.stock, quantity)) }
      return { ...s, cart }
    })
  }, [])

  const removeFromCart = useCallback((index: number) => {
    setState((s) => ({ ...s, cart: s.cart.filter((_, i) => i !== index) }))
  }, [])

  const clearCart = useCallback(() => setState((s) => ({ ...s, cart: [] })), [])

  const placeOrder: StoreContextValue['placeOrder'] = useCallback((input) => {
    const order: Order = {
      ...input,
      id: `MMW-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      status: 'Pending',
      paymentStatus: 'Pending',
    }
    setState((s) => ({
      ...s,
      orders: [order, ...s.orders],
      cart: [],
      products: s.products.map((p) => {
        const qty = order.items
          .filter((i) => i.productId === p.id)
          .reduce((sum, i) => sum + i.quantity, 0)
        return qty ? { ...p, stock: Math.max(0, p.stock - qty) } : p
      }),
    }))
    return order
  }, [])

  const updateOrderStatus = useCallback((id: string, status: OrderStatus) => {
    setState((s) => ({
      ...s,
      orders: s.orders.map((o) => (o.id === id ? { ...o, status } : o)),
    }))
  }, [])

  const updatePaymentStatus = useCallback((id: string, paymentStatus: PaymentStatus) => {
    setState((s) => ({
      ...s,
      orders: s.orders.map((o) => (o.id === id ? { ...o, paymentStatus } : o)),
    }))
  }, [])

  const upsertProduct = useCallback((product: Product) => {
    setState((s) => {
      const exists = s.products.some((p) => p.id === product.id)
      return {
        ...s,
        products: exists
          ? s.products.map((p) => (p.id === product.id ? product : p))
          : [product, ...s.products],
      }
    })
  }, [])

  const deleteProduct = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      products: s.products.filter((p) => p.id !== id),
      cart: s.cart.filter((c) => c.productId !== id),
    }))
  }, [])

  const signIn = useCallback((customer: Customer) => setState((s) => ({ ...s, customer })), [])
  const signOut = useCallback(() => setState((s) => ({ ...s, customer: null })), [])
  const setAdminSignedIn = useCallback(
    (adminSignedIn: boolean) => setState((s) => ({ ...s, adminSignedIn })),
    [],
  )

  const value = useMemo<StoreContextValue>(
    () => ({
      ...state,
      hydrated,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      placeOrder,
      updateOrderStatus,
      updatePaymentStatus,
      upsertProduct,
      deleteProduct,
      signIn,
      signOut,
      setAdminSignedIn,
    }),
    [
      state,
      hydrated,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      placeOrder,
      updateOrderStatus,
      updatePaymentStatus,
      upsertProduct,
      deleteProduct,
      signIn,
      signOut,
      setAdminSignedIn,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}

export function useCartTotals() {
  const { cart, products } = useStore()
  return useMemo(() => {
    const lines = cart
      .map((item, index) => {
        const product = products.find((p) => p.id === item.productId)
        return product ? { item, index, product, lineTotal: product.price * item.quantity } : null
      })
      .filter((l): l is NonNullable<typeof l> => l !== null)
    const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0)
    const count = lines.reduce((sum, l) => sum + l.item.quantity, 0)
    return { lines, subtotal, count }
  }, [cart, products])
}
