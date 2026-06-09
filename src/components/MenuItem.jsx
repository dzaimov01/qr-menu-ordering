import { AnimatePresence, motion } from 'framer-motion'
import { Plus, Minus, Leaf } from 'lucide-react'

export default function MenuItem({ item, qty, onAdd, onSub }) {
  return (
    <div className="flex gap-3 rounded-2xl border border-line bg-surface p-3">
      <img src={item.img} alt={item.name} loading="lazy" className="h-24 w-24 shrink-0 rounded-xl object-cover" />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start gap-2">
          <h3 className="font-extrabold leading-tight">{item.name}</h3>
          {item.veg && <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />}
          {item.popular && <span className="rounded-full bg-tomato/10 px-2 py-0.5 text-[10px] font-bold uppercase text-tomato">Popular</span>}
        </div>
        <p className="mt-0.5 line-clamp-2 text-sm text-stone">{item.desc}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="font-extrabold">£{item.price.toFixed(2)}</span>
          {qty === 0 ? (
            <button onClick={onAdd} className="flex items-center gap-1 rounded-full bg-tomato px-3.5 py-1.5 text-sm font-bold text-white active:scale-95">
              <Plus className="h-4 w-4" /> Add
            </button>
          ) : (
            <div className="flex items-center gap-3 rounded-full bg-tomato/10 px-1 py-1">
              <button onClick={onSub} className="flex h-7 w-7 items-center justify-center rounded-full bg-surface text-tomato active:scale-90" aria-label="Remove one"><Minus className="h-4 w-4" /></button>
              <AnimatePresence mode="popLayout">
                <motion.span key={qty} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-4 text-center font-extrabold text-tomato">{qty}</motion.span>
              </AnimatePresence>
              <button onClick={onAdd} className="flex h-7 w-7 items-center justify-center rounded-full bg-tomato text-white active:scale-90" aria-label="Add one"><Plus className="h-4 w-4" /></button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
