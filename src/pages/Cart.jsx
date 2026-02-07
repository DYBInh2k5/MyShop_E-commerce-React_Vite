import { useCart } from '../store/cartContext.js'
import { formatVND } from '../utils/currency.js'
import { createCheckoutUrl } from '../services/shopify.js'

export default function Cart() {
  const cart = useCart()
  const entries = Object.values(cart.items)

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: 16 }}>
      <h2 style={{ marginBottom: 16 }}>Giỏ hàng</h2>
      {entries.length === 0 ? (
        <div>Giỏ hàng trống.</div>
      ) : (
        <div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {entries.map(({ item, qty }) => (
              <li
                key={item.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '8px 0',
                  borderBottom: '1px solid #e5e7eb',
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 8 }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600 }}>{item.name}</div>
                  <div style={{ color: '#374151' }}>
                    {formatVND(item.price)} × {qty}
                  </div>
                </div>
                <div style={{ fontWeight: 600 }}>{formatVND(item.price * qty)}</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={() => cart.decrement(item.id)}>−</button>
                  <button onClick={() => cart.add(item)}>+</button>
                  <button onClick={() => cart.remove(item.id)}>Xóa</button>
                </div>
              </li>
            ))}
          </ul>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}>
            <div style={{ fontSize: 18, fontWeight: 700 }}>Tổng: {formatVND(cart.total)}</div>
            <a
              href={createCheckoutUrl()}
              style={{
                padding: '10px 16px',
                borderRadius: 6,
                background: '#2563eb',
                color: '#fff',
                textDecoration: 'none',
              }}
            >
              Thanh toán
            </a>
          </div>
        </div>
      )}
    </div>
  )
}
