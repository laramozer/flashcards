import { useEffect, useRef } from 'react'
import { ChevronDown, Check } from 'lucide-react'

export default function CategoryFilter({
  allCategories,
  categoryStats,
  selectedCategories,
  onToggle,
  onClear,
  isOpen,
  onToggleOpen,
}) {
  const ref = useRef(null)

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        onToggleOpen(false)
      }
    }
    if (isOpen) document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [isOpen, onToggleOpen])

  const label =
    selectedCategories.length === 0
      ? 'Todas as Categorias'
      : selectedCategories.length === 1
      ? selectedCategories[0]
      : `${selectedCategories.length} Categorias`

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => onToggleOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 shadow-sm"
      >
        <span>{label}</span>
        <ChevronDown size={16} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full mt-2 w-64 bg-white border border-gray-200 rounded-2xl shadow-xl z-50 overflow-hidden py-1">
          <button
            onClick={() => { onClear(); onToggleOpen(false) }}
            className="w-full flex items-center justify-between px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <span className="font-medium">Todas as Categorias</span>
            <span className="text-xs text-gray-400 bg-gray-100 rounded-full px-2 py-0.5">
              {Object.values(categoryStats).reduce((a, b) => a + b, 0)}
            </span>
          </button>
          <div className="border-t border-gray-100 my-1" />
          {allCategories.map((cat) => {
            const isSelected = selectedCategories.includes(cat)
            return (
              <button
                key={cat}
                onClick={() => onToggle(cat)}
                role="option"
                aria-selected={isSelected}
                className="w-full flex items-center justify-between px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <div className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${isSelected ? 'bg-amber-400 border-amber-400' : 'border-gray-300'}`}>
                    {isSelected && <Check size={10} strokeWidth={3} className="text-gray-900" />}
                  </div>
                  <span className={isSelected ? 'font-semibold text-gray-900' : ''}>{cat}</span>
                </div>
                <span className="text-xs text-gray-400 bg-gray-100 rounded-full px-2 py-0.5">
                  {categoryStats[cat] || 0}
                </span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
