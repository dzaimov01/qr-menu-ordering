export default function CategoryTabs({ categories, active, onSelect }) {
  return (
    <div className="sticky top-0 z-20 mt-4 border-b border-line bg-cream/90 backdrop-blur">
      <div className="flex gap-2 overflow-x-auto px-4 py-3">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => onSelect(c)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold transition-colors ${
              active === c ? 'bg-tomato text-white' : 'bg-surface text-stone'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}
