import { useCart } from '../store/cartContext.js'
import { Link } from 'react-router-dom'
import { formatVND } from '../utils/currency.js'
import { useToast } from '../ui/toastContext.js'

export default function ProductCard({ product }) {
  const cart = useCart()
  const toast = useToast()
  return (
    <div style={{ border: '1px solid #e5e7eb', borderRadius: 8, overflow: 'hidden' }}>
      <Link to={`/product/${product.id}`} style={{ display: 'block' }}>
        <img
          src={product.image}
          alt={product.name}
          style={{ width: '100%', height: 180, objectFit: 'cover' }}
        />
      </Link>
      <div style={{ padding: 12 }}>
        <Link to={`/product/${product.id}`} style={{ fontWeight: 600, color: '#111827', textDecoration: 'none' }}>
          {product.name}
        </Link>
        <div style={{ color: '#2563eb', marginTop: 4 }}>
          {formatVND(product.price)}
        </div>
        <button
          onClick={() => {
            cart.add(product)
            toast.push('Đã thêm vào giỏ')
          }}
          style={{
            marginTop: 10,
            width: '100%',
            padding: '10px 12px',
            borderRadius: 6,
            border: 'none',
            background: '#111827',
            color: '#fff',
            cursor: 'pointer',
          }}
        >
          Thêm vào giỏ
        </button>
      </div>
    </div>
  )
}
