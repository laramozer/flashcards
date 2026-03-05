import { useEffect } from 'react'
import { useFlashcards } from './hooks/useFlashcards'
import Header from './components/Header'
import StudyMode from './components/StudyMode'
import AllCards from './components/AllCards'
import CardFormModal from './components/CardFormModal'
import ConfirmDialog from './components/ConfirmDialog'
import ToastContainer from './components/Toast'

export default function App() {
  const {
    cards,
    filteredCards,
    currentCard,
    currentIndex,
    isFlipped,
    view,
    selectedCategories,
    hideMastered,
    isShuffled,
    stats,
    allCategories,
    categoryStats,
    toasts,
    modal,
    confirmDelete,
    categoryDropdownOpen,
    visibleCards,
    hasMore,
    setCategoryDropdownOpen,
    switchView,
    flipCard,
    markKnown,
    resetProgress,
    goNext,
    goPrev,
    toggleCategory,
    clearCategories,
    toggleHideMastered,
    toggleShuffle,
    createCard,
    updateCard,
    deleteCard,
    openCreateModal,
    openEditModal,
    closeModal,
    openConfirmDelete,
    closeConfirmDelete,
    removeToast,
    handleKeyDown,
    loadMore,
  } = useFlashcards()

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  return (
    <div className="min-h-screen bg-[#f0ebe3]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <Header view={view} onSwitchView={switchView} />

        <main className="mt-2">
          {view === 'study' ? (
            <StudyMode
              filteredCards={filteredCards}
              currentCard={currentCard}
              currentIndex={currentIndex}
              isFlipped={isFlipped}
              stats={stats}
              allCategories={allCategories}
              categoryStats={categoryStats}
              selectedCategories={selectedCategories}
              hideMastered={hideMastered}
              isShuffled={isShuffled}
              categoryDropdownOpen={categoryDropdownOpen}
              onFlip={flipCard}
              onMarkKnown={markKnown}
              onResetProgress={resetProgress}
              onNext={goNext}
              onPrev={goPrev}
              onToggleCategory={toggleCategory}
              onClearCategories={clearCategories}
              onToggleHideMastered={toggleHideMastered}
              onToggleShuffle={toggleShuffle}
              onToggleCategoryDropdown={setCategoryDropdownOpen}
            />
          ) : (
            <AllCards
              cards={cards}
              visibleCards={visibleCards}
              hasMore={hasMore}
              onLoadMore={loadMore}
              onAdd={openCreateModal}
              onEdit={openEditModal}
              onDelete={openConfirmDelete}
            />
          )}
        </main>
      </div>

      {/* Modals */}
      <CardFormModal
        isOpen={modal.open}
        mode={modal.mode}
        card={modal.card}
        onClose={closeModal}
        onCreate={createCard}
        onUpdate={updateCard}
      />

      <ConfirmDialog
        isOpen={confirmDelete.open}
        onConfirm={() => deleteCard(confirmDelete.cardId)}
        onCancel={closeConfirmDelete}
      />

      {/* Toasts */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  )
}
