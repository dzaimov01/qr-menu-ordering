import { QrCode, MapPin } from 'lucide-react'

export default function Header() {
  return (
    <header className="relative overflow-hidden">
      <div className="h-32 bg-tomato">
        <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop" alt="" className="h-full w-full object-cover opacity-30" />
      </div>
      <div className="relative -mt-10 px-4">
        <div className="rounded-2xl border border-line bg-surface p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-extrabold tracking-tight">The Oak Table</h1>
              <p className="flex items-center gap-1 text-sm text-stone"><MapPin className="h-3.5 w-3.5" /> Bristol · open until 11pm</p>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-tomato/10 px-3 py-1.5 text-sm font-bold text-tomato">
              <QrCode className="h-4 w-4" /> Table 12
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
