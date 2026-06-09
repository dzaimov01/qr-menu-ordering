import { AnimatePresence, motion } from 'framer-motion'
import { X, Plus, Minus } from 'lucide-react'
import { menu } from '../data'

export default function CartSheet({ open, cart, total, onClose, onAdd, onSub, onPlace }) {
  const lines = menu.filter((m) => cart[m.id])
  const service = total * 0.125

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-40 bg-ink/40" />
          <motion.div
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            className="fixed inset-x-0 bottom-0 z-50 mx-auto max-h-[85vh] max-w-md overflow-hidden rounded-t-3xl bg-cream"
          >
            <div className="flex items-center justify-between px-5 py-4">
              <div>
                <h2 className="text-lg font-extrabold">Your order</h2>
                <p className="text-sm text-stone">Table 12</p>
              </div>
              <button onClick={onClose} className="rounded-full bg-surface p-2 text-stone" aria-label="Close"><X className="h-5 w-5" /></button>
            </div>

            <div className="max-h-[44vh] overflow-y-auto px-5">
              <div className="divide-y divide-line">
                {lines.map((m) => (
                  <div key={m.id} className="flex items-center gap-3 py-3">
                    <img src={m.img} alt="" className="h-14 w-14 rounded-lg object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-bold">{m.name}</p>
                      <p className="text-sm text-stone">£{m.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center gap-2.5 rounded-full bg-tomato/10 px-1 py-1">
                      <button onClick={() => onSub(m.id)} className="flex h-7 w-7 items-center justify-center rounded-full bg-surface text-tomato" aria-label="Remove one"><Minus className="h-4 w-4" /></button>
                      <span className="w-4 text-center font-extrabold text-tomato">{cart[m.id]}</span>
                      <button onClick={() => onAdd(m.id)} className="flex h-7 w-7 items-center justify-center rounded-full bg-tomato text-white" aria-label="Add one"><Plus className="h-4 w-4" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-line bg-surface px-5 py-4">
              <div className="space-y-1 text-sm">
                <div className="flex justify-between text-stone"><span>Subtotal</span><span>£{total.toFixed(2)}</span></div>
                <div className="flex justify-between text-stone"><span>Service (12.5%)</span><span>£{service.toFixed(2)}</span></div>
                <div className="flex justify-between pt-1 text-lg font-extrabold"><span>Total</span><span>£{(total + service).toFixed(2)}</span></div>
              </div>
              <button onClick={onPlace} className="mt-4 w-full rounded-2xl bg-tomato py-4 font-extrabold text-white active:scale-[0.99]">
                Send to kitchen · £{(total + service).toFixed(2)}
              </button>
              <p className="mt-2 text-center text-xs text-faint">Pay at the table when you're done</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
