import { useEffect, useMemo, useReducer } from 'react'
import { CartContext } from './cartContext.js'

function safeParse(s) {
  try {
    return JSON.parse(s)
  } catch {
    return null
  }
}
function cartReducer(state, action) {
  switch (action.type) {
    case 'add': {
      const existing = state.items[action.item.id]
      const qty = (existing?.qty || 0) + 1
      const nextItems = { ...state.items, [action.item.id]: { item: action.item, qty } }
      return { ...state, items: nextItems }
    }
    case 'remove': {
      const nextItems = { ...state.items }
      delete nextItems[action.id]
      return { ...state, items: nextItems }
    }
    case 'decrement': {
      const existing = state.items[action.id]
      if (!existing) return state
      const qty = existing.qty - 1
      const nextItems = { ...state.items }
      if (qty <= 0) {
        delete nextItems[action.id]
      } else {
        nextItems[action.id] = { ...existing, qty }
      }
      return { ...state, items: nextItems }
    }
    case 'clear':
      return { items: {} }
    default:
      return state
  }
}

export default function CartProvider({ children }) {
  const [state, dispatch] = useReducer(
    cartReducer,
    undefined,
    () => {
      const raw = localStorage.getItem('cart')
      const parsed = raw ? safeParse(raw) : null
      if (parsed && typeof parsed === 'object' && parsed.items) {
        return { items: parsed.items }
      }
      return { items: {} }
    }
  )

  const total = useMemo(() => {
    return Object.values(state.items).reduce((sum, { item, qty }) => sum + item.price * qty, 0)
  }, [state.items])

  const value = useMemo(
    () => ({
      items: state.items,
      total,
      add: (item) => dispatch({ type: 'add', item }),
      remove: (id) => dispatch({ type: 'remove', id }),
      decrement: (id) => dispatch({ type: 'decrement', id }),
      clear: () => dispatch({ type: 'clear' }),
    }),
    [state.items, total],
  )

  useEffect(() => {
    const payload = JSON.stringify({ items: state.items })
    localStorage.setItem('cart', payload)
  }, [state.items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
