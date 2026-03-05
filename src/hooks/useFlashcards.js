import { useState, useCallback, useMemo } from 'react'
import initialData from '../data/data.json'

const STORAGE_KEY = 'flashcards_data'
const CARDS_PER_PAGE = 12

function loadCards() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) return JSON.parse(stored)
  } catch {}
  return initialData
}

function saveCards(cards) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards))
  } catch {}
}

export function useFlashcards() {
  const [cards, setCards] = useState(loadCards)
  const [view, setView] = useState('study') // 'study' | 'all'
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [selectedCategories, setSelectedCategories] = useState([])
  const [hideMastered, setHideMastered] = useState(false)
  const [isShuffled, setIsShuffled] = useState(false)
  const [shuffleOrder, setShuffleOrder] = useState([])
  const [page, setPage] = useState(1)
  const [toasts, setToasts] = useState([])
  const [modal, setModal] = useState({ open: false, mode: 'create', card: null })
  const [confirmDelete, setConfirmDelete] = useState({ open: false, cardId: null })
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false)

  // --- Derived: all categories with counts ---
  const categoryStats = useMemo(() => {
    const map = {}
    cards.forEach((c) => {
      map[c.category] = (map[c.category] || 0) + 1
    })
    return map
  }, [cards])

  const allCategories = useMemo(() => Object.keys(categoryStats).sort(), [categoryStats])

  // --- Filtered cards for study mode ---
  const filteredCards = useMemo(() => {
    let result = cards

    if (selectedCategories.length > 0) {
      result = result.filter((c) => selectedCategories.includes(c.category))
    }

    if (hideMastered) {
      result = result.filter((c) => c.mastery < 5)
    }

    if (isShuffled && shuffleOrder.length > 0) {
      const idOrder = shuffleOrder.filter((id) => result.some((c) => c.id === id))
      const remaining = result.filter((c) => !idOrder.includes(c.id))
      const orderedResult = [
        ...idOrder.map((id) => result.find((c) => c.id === id)).filter(Boolean),
        ...remaining,
      ]
      return orderedResult
    }

    return result
  }, [cards, selectedCategories, hideMastered, isShuffled, shuffleOrder])

  const currentCard = filteredCards[currentIndex] || null

  // --- Study statistics ---
  const stats = useMemo(() => {
    const filtered = selectedCategories.length > 0
      ? cards.filter((c) => selectedCategories.includes(c.category))
      : cards

    return {
      total: filtered.length,
      mastered: filtered.filter((c) => c.mastery === 5).length,
      inProgress: filtered.filter((c) => c.mastery > 0 && c.mastery < 5).length,
      notStarted: filtered.filter((c) => c.mastery === 0).length,
    }
  }, [cards, selectedCategories])

  // --- Toast helpers ---
  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3500)
  }, [])

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  // --- Card mutations ---
  const updateCards = useCallback((newCards) => {
    setCards(newCards)
    saveCards(newCards)
  }, [])

  const createCard = useCallback(
    (data) => {
      const newCard = { ...data, id: String(Date.now()), mastery: 0 }
      const updated = [...cards, newCard]
      updateCards(updated)
      addToast('Flashcard criado com sucesso!')
    },
    [cards, updateCards, addToast]
  )

  const updateCard = useCallback(
    (id, data) => {
      const updated = cards.map((c) => (c.id === id ? { ...c, ...data } : c))
      updateCards(updated)
      addToast('Flashcard atualizado com sucesso!')
    },
    [cards, updateCards, addToast]
  )

  const deleteCard = useCallback(
    (id) => {
      const updated = cards.filter((c) => c.id !== id)
      updateCards(updated)
      addToast('Flashcard excluído.', 'error')
      if (currentIndex >= updated.length && currentIndex > 0) {
        setCurrentIndex(updated.length - 1)
      }
      setConfirmDelete({ open: false, cardId: null })
    },
    [cards, updateCards, addToast, currentIndex]
  )

  // --- Study actions ---
  const markKnown = useCallback(() => {
    if (!currentCard) return
    const newMastery = Math.min(currentCard.mastery + 1, 5)
    updateCard(currentCard.id, { mastery: newMastery })
    setIsFlipped(false)
    setTimeout(() => {
      setCurrentIndex((i) => Math.min(i + 1, filteredCards.length - 1))
    }, 200)
  }, [currentCard, updateCard, filteredCards.length])

  const resetProgress = useCallback(() => {
    if (!currentCard) return
    updateCard(currentCard.id, { mastery: 0 })
  }, [currentCard, updateCard])

  const goNext = useCallback(() => {
    setIsFlipped(false)
    setTimeout(() => {
      setCurrentIndex((i) => (i + 1) % filteredCards.length)
    }, 150)
  }, [filteredCards.length])

  const goPrev = useCallback(() => {
    setIsFlipped(false)
    setTimeout(() => {
      setCurrentIndex((i) => (i - 1 + filteredCards.length) % filteredCards.length)
    }, 150)
  }, [filteredCards.length])

  const flipCard = useCallback(() => {
    setIsFlipped((f) => !f)
  }, [])

  // --- Shuffle ---
  const toggleShuffle = useCallback(() => {
    if (!isShuffled) {
      const ids = [...cards].map((c) => c.id)
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[ids[i], ids[j]] = [ids[j], ids[i]]
      }
      setShuffleOrder(ids)
      setCurrentIndex(0)
      setIsFlipped(false)
    } else {
      setShuffleOrder([])
      setCurrentIndex(0)
      setIsFlipped(false)
    }
    setIsShuffled((s) => !s)
  }, [isShuffled, cards])

  // --- Filters ---
  const toggleCategory = useCallback((cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    )
    setCurrentIndex(0)
    setIsFlipped(false)
  }, [])

  const clearCategories = useCallback(() => {
    setSelectedCategories([])
    setCurrentIndex(0)
    setIsFlipped(false)
  }, [])

  const toggleHideMastered = useCallback(() => {
    setHideMastered((h) => !h)
    setCurrentIndex(0)
    setIsFlipped(false)
  }, [])

  // --- View switch ---
  const switchView = useCallback((v) => {
    setView(v)
    setIsFlipped(false)
    setCurrentIndex(0)
    setPage(1)
  }, [])

  // --- Modal helpers ---
  const openCreateModal = useCallback(() => {
    setModal({ open: true, mode: 'create', card: null })
  }, [])

  const openEditModal = useCallback((card) => {
    setModal({ open: true, mode: 'edit', card })
  }, [])

  const closeModal = useCallback(() => {
    setModal({ open: false, mode: 'create', card: null })
  }, [])

  const openConfirmDelete = useCallback((cardId) => {
    setConfirmDelete({ open: true, cardId })
  }, [])

  const closeConfirmDelete = useCallback(() => {
    setConfirmDelete({ open: false, cardId: null })
  }, [])

  // --- Keyboard navigation ---
  const handleKeyDown = useCallback(
    (e) => {
      if (modal.open || confirmDelete.open) return
      if (view !== 'study') return

      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          e.preventDefault()
          goNext()
          break
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault()
          goPrev()
          break
        case ' ':
        case 'Enter':
          e.preventDefault()
          flipCard()
          break
        default:
          break
      }
    },
    [view, modal.open, confirmDelete.open, goNext, goPrev, flipCard]
  )

  // --- Load more ---
  const visibleCards = useMemo(() => cards.slice(0, page * CARDS_PER_PAGE), [cards, page])
  const hasMore = cards.length > page * CARDS_PER_PAGE

  const loadMore = useCallback(() => {
    setPage((p) => p + 1)
  }, [])

  return {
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
    // actions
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
  }
}
