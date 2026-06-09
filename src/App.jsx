import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingBag } from 'lucide-react'
import Header from './components/Header'
import CategoryTabs from './components/CategoryTabs'
import MenuItem from './components/MenuItem'
import CartSheet from './components/CartSheet'
import OrderStatus from './components/OrderStatus'
import { categories, menu } from './data'

export default function App() {
  const [cart, setCart] = useState({})
  const [cat, setCat] = useState(categories[0])
  const [cartOpen, setCartOpen] = useState(false)
  const [view, setView] = useState('menu')
  const [step, setStep] = useState(0)
  const timer = useRef(null)

  const setQty = (id, delta) =>
    setCart((c) => {
      const q = (c[id] || 0) + delta
      const next = { ...c }
      if (q <= 0) delete next[id]
      else next[id] = q
      return next
    })

  const count = Object.values(cart).reduce((a, b) => a + b, 0)
  const total = menu.reduce((s, m) => s + (cart[m.id] || 0) * m.price, 0)

  const placeOrder = () => {
    setCartOpen(false)
    setView('status')
    setStep(0)
  }

  useEffect(() => {
    if (view !== 'status') return
    timer.current = setInterval(() => setStep((s) => (s >= 3 ? (clearInterval(timer.current), s) : s + 1)), 2600)
    return () => clearInterval(timer.current)
  }, [view])

  const reset = () => { setCart({}); setView('menu'); setStep(0); setCat(categories[0]) }

  if (view === 'status') {
    return <OrderStatus step={step} total={total} count={count} onDone={reset} />
  }

  const items = menu.filter((m) => m.cat === cat)

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-cream shadow-xl">
      <Header />
      <CategoryTabs categories={categories} active={cat} onSelect={setCat} />

      <main className="flex-1 px-4 pb-32 pt-4">
        <h2 className="mb-3 px-1 text-lg font-extrabold">{cat}</h2>
        <div className="space-y-3">
          {items.map((m) => (
            <MenuItem key={m.id} item={m} qty={cart[m.id] || 0} onAdd={() => setQty(m.id, 1)} onSub={() => setQty(m.id, -1)} />
          ))}
        </div>
      </main>

      <AnimatePresence>
        {count > 0 && (
          <motion.div
            initial={{ y: 80 }} animate={{ y: 0 }} exit={{ y: 80 }}
            className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-md p-4"
          >
            <button
              onClick={() => setCartOpen(true)}
              className="flex w-full items-center justify-between rounded-2xl bg-tomato px-5 py-4 text-white shadow-lg shadow-tomato/30"
            >
              <span className="flex items-center gap-2.5 font-bold">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/25 text-sm">{count}</span>
                View order
              </span>
              <span className="font-extrabold">£{total.toFixed(2)}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <CartSheet
        open={cartOpen}
        cart={cart}
        total={total}
        onClose={() => setCartOpen(false)}
        onAdd={(id) => setQty(id, 1)}
        onSub={(id) => setQty(id, -1)}
        onPlace={placeOrder}
      />
    </div>
  )
}
