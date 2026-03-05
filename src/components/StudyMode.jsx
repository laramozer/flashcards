import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'
import FilterBar from './FilterBar'
import FlashCard from './FlashCard'
import StudyStats from './StudyStats'

export default function StudyMode({
  filteredCards,
  currentCard,
  currentIndex,
  isFlipped,
  stats,
  allCategories,
  categoryStats,
  selectedCategories,
  hideMastered,
  isShuffled,
  categoryDropdownOpen,
  onFlip,
  onMarkKnown,
  onResetProgress,
  onNext,
  onPrev,
  onToggleCategory,
  onClearCategories,
  onToggleHideMastered,
  onToggleShuffle,
  onToggleCategoryDropdown,
}) {
  const total = filteredCards.length
  const displayIndex = total > 0 ? currentIndex + 1 : 0

  return (
    <div className="flex gap-6 flex-col lg:flex-row items-start">
      {/* Left Panel */}
      <div className="flex-1 flex flex-col gap-4">
        {/* Filter bar */}
        <div className="bg-white border border-gray-900 rounded-2xl px-4 py-3 shadow-sm">
          <FilterBar
            allCategories={allCategories}
            categoryStats={categoryStats}
            selectedCategories={selectedCategories}
            hideMastered={hideMastered}
            isShuffled={isShuffled}
            onToggleCategory={onToggleCategory}
            onClearCategories={onClearCategories}
            onToggleHideMastered={onToggleHideMastered}
            onToggleShuffle={onToggleShuffle}
            categoryDropdownOpen={categoryDropdownOpen}
            onToggleCategoryDropdown={onToggleCategoryDropdown}
          />
        </div>

        {/* Card */}
        <div className="bg-white border border-gray-900 rounded-2xl overflow-hidden shadow-sm">
          <div className="p-5 relative">
            <FlashCard card={currentCard} isFlipped={isFlipped} onFlip={onFlip} />
          </div>

          {/* Action buttons */}
          <div className="px-5 pb-4 flex items-center gap-3">
            <button
              onClick={onMarkKnown}
              disabled={!currentCard}
              className="flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-gray-900 font-semibold px-5 py-2.5 rounded-full transition-all text-sm shadow-sm disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                <path d="M8 12l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Eu Sei Isso
            </button>
            <button
              onClick={onResetProgress}
              disabled={!currentCard}
              className="flex items-center gap-2 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold px-5 py-2.5 rounded-full transition-all text-sm disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2"
            >
              <RotateCcw size={14} />
              Reiniciar Progresso
            </button>
          </div>

          {/* Navigation */}
          <div className="border-t border-gray-100 px-5 py-3 flex items-center justify-between">
            <button
              onClick={onPrev}
              disabled={total === 0}
              className="flex items-center gap-1.5 px-4 py-2 border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              aria-label="Cartão anterior"
            >
              <ChevronLeft size={16} />
              Anterior
            </button>

            <span className="text-sm text-gray-500 font-medium">
              Cartão {displayIndex} de {total}
            </span>

            <button
              onClick={onNext}
              disabled={total === 0}
              className="flex items-center gap-1.5 px-4 py-2 border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              aria-label="Próximo cartão"
            >
              Próximo
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Right Panel - Stats */}
      <div className="w-full lg:w-72 xl:w-80 flex-shrink-0 self-stretch">
        <StudyStats stats={stats} />
      </div>
    </div>
  )
}
