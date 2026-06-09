import { motion } from 'framer-motion'
import { Check, ChefHat, CookingPot, Bell, Receipt } from 'lucide-react'

const steps = [
  { icon: Receipt, label: 'Order received', sub: 'Sent to the kitchen' },
  { icon: CookingPot, label: 'Being prepared', sub: 'The chefs are on it' },
  { icon: Bell, label: 'Ready', sub: 'On its way to table 12' },
]

export default function OrderStatus({ step, total, count, onDone }) {
  const service = total * 0.125
  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-cream px-5 py-10 shadow-xl">
      <div className="flex flex-col items-center text-center">
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          className="flex h-20 w-20 items-center justify-center rounded-full bg-tomato text-white"
        >
          <ChefHat className="h-10 w-10" strokeWidth={1.75} />
        </motion.div>
        <h1 className="mt-5 text-2xl font-extrabold">Thanks — order in!</h1>
        <p className="mt-1 text-stone">{count} {count === 1 ? 'item' : 'items'} · £{(total + service).toFixed(2)} · Table 12</p>
      </div>

      <div className="mt-10 space-y-3">
        {steps.map((s, i) => {
          const done = i < step
          const active = i === step
          return (
            <motion.div
              key={s.label}
              animate={{ scale: active ? 1.01 : 1 }}
              className={`flex items-center gap-4 rounded-2xl border p-4 transition-colors ${
                done || active ? 'border-tomato/30 bg-surface' : 'border-line bg-surface/50'
              }`}
            >
              <div className={`flex h-11 w-11 items-center justify-center rounded-full ${done ? 'bg-leaf text-white' : active ? 'bg-tomato text-white' : 'bg-line text-faint'}`}>
                {done ? <Check className="h-5 w-5" strokeWidth={3} /> : <s.icon className="h-5 w-5" />}
              </div>
              <div className="flex-1">
                <p className={`font-extrabold ${done || active ? 'text-ink' : 'text-faint'}`}>{s.label}</p>
                <p className="text-sm text-stone">{s.sub}</p>
              </div>
              {active && <span className="h-2.5 w-2.5 animate-ping rounded-full bg-tomato" />}
            </motion.div>
          )
        })}
      </div>

      {step >= 2 && (
        <motion.button
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          onClick={onDone}
          className="mt-auto w-full rounded-2xl border-2 border-tomato py-4 font-extrabold text-tomato"
        >
          Order again
        </motion.button>
      )}

      <p className="mt-6 text-center text-xs text-faint">
        Tabl — a front-end demo ·{' '}
        <a href="https://seido-blond.vercel.app" className="text-tomato">Built by SEIDO</a>
      </p>
    </div>
  )
}
