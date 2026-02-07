import { useMemo, useState } from 'react'
import { ToastContext } from './toastContext.js'

export default function ToastProvider({ children }) {
  const [list, setList] = useState([])
  const push = (text) => {
    const id = Date.now() + Math.random()
    setList((arr) => [...arr, { id, text }])
    setTimeout(() => {
      setList((arr) => arr.filter((t) => t.id !== id))
    }, 2500)
  }
  const value = useMemo(() => ({ push }), [])
  return (
    <ToastContext.Provider value={value}>
      {children}
      <div style={{ position: 'fixed', right: 16, bottom: 16, display: 'grid', gap: 8, zIndex: 100 }}>
        {list.map((t) => (
          <div key={t.id} style={{ background: '#111827', color: '#fff', padding: '10px 12px', borderRadius: 8, boxShadow: '0 6px 18px rgba(0,0,0,0.15)' }}>
            {t.text}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
