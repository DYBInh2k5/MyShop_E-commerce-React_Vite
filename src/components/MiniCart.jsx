import { Link } from 'react-router-dom'
import { useCart } from '../store/cartContext.js'
import { formatVND } from '../utils/currency.js'
import { useState } from 'react'

export default function MiniCart() {
  const cart = useCart()
  const [open, setOpen] = useState(false)
  const entries = Object.values(cart.items)
  const qty = entries.reduce((n, { qty }) => n + qty, 0)
  return (
    <div style={{ position: 'relative' }}>
      <button onClick={() => setOpen((v) => !v)} style={{ padding: '8px 12px' }}>
        Giỏ hàng ({qty})
      </button>
      {open && (
        <div
          style={{
            position: 'absolute',
            right: 0,
            top: 'calc(100% + 8px)',
            width: 320,
            background: '#fff',
            border: '1px solid #e5e7eb',
            borderRadius: 8,
            boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
            padding: 12,
            zIndex: 50,
          }}
        >
          {entries.length === 0 ? (
            <div>Giỏ hàng trống</div>
          ) : (
            <div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, maxHeight: 220, overflow: 'auto' }}>
                {entries.map(({ item, qty }) => (
                  <li key={item.id} style={{ display: 'flex', gap: 8, padding: '8px 0' }}>
                    <img src={item.image} alt={item.name} style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: 6 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                        {item.name}
                      </div>
                      <div style={{ color: '#374151' }}>
                        {formatVND(item.price)} × {qty}
                      </div>
                    </div>
                    <div style={{ fontWeight: 600 }}>{formatVND(item.price * qty)}</div>
                  </li>
                ))}
              </ul>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                <div style={{ fontWeight: 700 }}>Tổng: {formatVND(cart.total)}</div>
                <Link to="/cart" onClick={() => setOpen(false)} style={{ textDecoration: 'none' }}>
                  Xem giỏ
                </Link>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
