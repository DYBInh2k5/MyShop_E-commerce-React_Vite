import { useParams } from 'react-router-dom'
import { products } from '../data/products.js'
import { useCart } from '../store/cartContext.js'
import { formatVND } from '../utils/currency.js'
import { useState } from 'react'
import { useToast } from '../ui/toastContext.js'




export default function ProductDetail() {
  const { id } = useParams()
  const cart = useCart()
  const [qty, setQty] = useState(1)
  const toast = useToast()
  const product = products.find((p) => p.id === id)
  if (!product) return <div style={{ padding: 16 }}>Không tìm thấy sản phẩm.</div>
  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: 16, display: 'grid', gap: 24, gridTemplateColumns: '1fr 1fr' }}>
      <img src={product.image} alt={product.name} style={{ width: '100%', height: 380, objectFit: 'cover', borderRadius: 8 }} />
      <div>
        <h2 style={{ margin: 0 }}>{product.name}</h2>
        <div style={{ marginTop: 8, fontSize: 20, color: '#2563eb' }}>{formatVND(product.price)}</div>
        <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span>Số lượng</span>
          <input
            type="number"
            min={1}
            value={qty}
            onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
            style={{ width: 80, padding: '8px 10px', borderRadius: 6, border: '1px solid #e5e7eb' }}
          />
        </div>
        <button
          onClick={() => {
            for (let i = 0; i < qty; i++) cart.add(product)
            toast.push('Đã thêm vào giỏ')
          }}
          style={{ marginTop: 16, padding: '12px 16px', borderRadius: 6, border: 'none', background: '#111827', color: '#fff', cursor: 'pointer' }}
        >
          Thêm vào giỏ
        </button>
      </div>
    </div>
  )
}
