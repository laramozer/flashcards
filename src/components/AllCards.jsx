import { Plus } from 'lucide-react'
import CardGridItem from './CardGridItem'

export default function AllCards({ cards, visibleCards, hasMore, onLoadMore, onAdd, onEdit, onDelete }) {
  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Todos os Flashcards</h2>
          <p className="text-sm text-gray-500 mt-0.5">{cards.length} cartões no total</p>
        </div>
        <button
          onClick={onAdd}
          className="flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-gray-900 font-semibold px-4 py-2.5 rounded-full transition-all text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2"
        >
          <Plus size={16} strokeWidth={2.5} />
          Novo Cartão
        </button>
      </div>

      {/* Grid */}
      {visibleCards.length === 0 ? (
        <div className="bg-white border-2 border-dashed border-gray-200 rounded-2xl py-20 flex flex-col items-center gap-3">
          <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round"/>
              <rect x="9" y="3" width="6" height="4" rx="1" stroke="#9ca3af" strokeWidth="2"/>
            </svg>
          </div>
          <p className="text-gray-500 font-medium">Nenhum flashcard ainda</p>
          <p className="text-gray-400 text-sm">Crie seu primeiro cartão para começar</p>
          <button
            onClick={onAdd}
            className="mt-2 flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-gray-900 font-semibold px-4 py-2 rounded-full transition-all text-sm"
          >
            <Plus size={16} />
            Criar Cartão
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {visibleCards.map((card) => (
            <CardGridItem
              key={card.id}
              card={card}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}

      {/* Load more */}
      {hasMore && (
        <div className="flex justify-center pt-2">
          <button
            onClick={onLoadMore}
            className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium text-sm rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            Carregar mais cartões
          </button>
        </div>
      )}
    </div>
  )
}
