import { products } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'
import { useMemo, useState } from 'react'

export default function Home() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')
  const [sort, setSort] = useState('default')
  const cats = useMemo(() => {
    const set = new Set(products.map((p) => p.category || 'other'))
    return ['all', ...Array.from(set)]
  }, [])
  const filtered = useMemo(() => {
    return products.filter((p) => {
      const okCat = cat === 'all' ? true : (p.category || 'other') === cat
      const okQ = q ? p.name.toLowerCase().includes(q.toLowerCase()) : true
      return okCat && okQ
    })
  }, [q, cat])
  const sorted = useMemo(() => {
    const arr = [...filtered]
    if (sort === 'price-asc') arr.sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') arr.sort((a, b) => b.price - a.price)
    else if (sort === 'name-asc') arr.sort((a, b) => a.name.localeCompare(b.name))
    else if (sort === 'name-desc') arr.sort((a, b) => b.name.localeCompare(a.name))
    return arr
  }, [filtered, sort])
  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: 16 }}>
      <h2 style={{ marginBottom: 16 }}>Sản phẩm</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 160px 180px', gap: 12, marginBottom: 16 }}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Tìm sản phẩm..."
          style={{ flex: 1, padding: '10px 12px', borderRadius: 8, border: '1px solid #e5e7eb' }}
        />
        <select
          value={cat}
          onChange={(e) => setCat(e.target.value)}
          style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #e5e7eb' }}
        >
          {cats.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #e5e7eb' }}
        >
          <option value="default">Mặc định</option>
          <option value="price-asc">Giá tăng dần</option>
          <option value="price-desc">Giá giảm dần</option>
          <option value="name-asc">Tên A-Z</option>
          <option value="name-desc">Tên Z-A</option>
        </select>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: 16,
        }}
      >
        {sorted.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  )
}
