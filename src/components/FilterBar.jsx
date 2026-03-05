import { Shuffle } from 'lucide-react'
import CategoryFilter from './CategoryFilter'

export default function FilterBar({
  allCategories,
  categoryStats,
  selectedCategories,
  hideMastered,
  isShuffled,
  onToggleCategory,
  onClearCategories,
  onToggleHideMastered,
  onToggleShuffle,
  categoryDropdownOpen,
  onToggleCategoryDropdown,
}) {
  return (
    <div className="flex items-center gap-3 flex-wrap">
      <CategoryFilter
        allCategories={allCategories}
        categoryStats={categoryStats}
        selectedCategories={selectedCategories}
        onToggle={onToggleCategory}
        onClear={onClearCategories}
        isOpen={categoryDropdownOpen}
        onToggleOpen={onToggleCategoryDropdown}
      />

      <label className="flex items-center gap-2 cursor-pointer group select-none">
        <input
          type="checkbox"
          checked={hideMastered}
          onChange={onToggleHideMastered}
          className="w-4 h-4 rounded border-gray-300 accent-amber-400 cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-400"
        />
        <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">
          Ocultar Dominados
        </span>
      </label>

      <button
        onClick={onToggleShuffle}
        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 shadow-sm ${
          isShuffled
            ? 'bg-amber-400 border-amber-400 text-gray-900'
            : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
        }`}
        aria-pressed={isShuffled}
      >
        <Shuffle size={15} />
        <span>Embaralhar</span>
      </button>
    </div>
  )
}
