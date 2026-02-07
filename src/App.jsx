import { Link, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home.jsx'
import Cart from './pages/Cart.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import MiniCart from './components/MiniCart.jsx'
import NotFound from './pages/NotFound.jsx'

function Layout({ children }) {
  return (
    <div>
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 16px',
          borderBottom: '1px solid #e5e7eb',
        }}
      >
        <Link to="/" style={{ textDecoration: 'none', fontWeight: 700, fontSize: 18, color: '#111827' }}>
          MyShop
        </Link>
        <nav style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Link to="/" style={{ textDecoration: 'none' }}>Trang chủ</Link>
          <MiniCart />
        </nav>
      </header>
      <main>{children}</main>
      <footer style={{ padding: 16, textAlign: 'center', color: '#6b7280' }}>
        © {new Date().getFullYear()} MyShop
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}
