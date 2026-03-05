import { Pencil, Trash2 } from 'lucide-react'

const CATEGORY_COLORS = {
  'Web Development': 'bg-blue-100 text-blue-700',
  JavaScript: 'bg-yellow-100 text-yellow-700',
  CSS: 'bg-purple-100 text-purple-700',
  React: 'bg-cyan-100 text-cyan-700',
  TypeScript: 'bg-indigo-100 text-indigo-700',
  'Computer Science': 'bg-green-100 text-green-700',
  'Tools & Version Control': 'bg-orange-100 text-orange-700',
}

function MasteryDots({ mastery }) {
  return (
    <div className="flex items-center gap-1" aria-label={`Mastery: ${mastery} of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className={`w-2 h-2 rounded-full transition-colors ${
            i < mastery ? 'bg-amber-400' : 'bg-gray-200'
          }`}
        />
      ))}
    </div>
  )
}

export default function CardGridItem({ card, onEdit, onDelete }) {
  const colorClass = CATEGORY_COLORS[card.category] || 'bg-gray-100 text-gray-700'
  const masteryLabel =
    card.mastery === 5 ? 'Dominado' : card.mastery === 0 ? 'Não Iniciado' : 'Em Progresso'

  return (
    <article className="bg-white border border-gray-900 rounded-2xl p-5 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow group">
      <div className="flex items-start justify-between gap-2">
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${colorClass} flex-shrink-0`}>
          {card.category}
        </span>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(card)}
            aria-label={`Edit card: ${card.question}`}
            className="p-1.5 rounded-lg text-gray-400 hover:text-blue-500 hover:bg-blue-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={() => onDelete(card.id)}
            aria-label={`Delete card: ${card.question}`}
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className="flex-1">
        <p className="font-semibold text-gray-900 text-sm leading-snug line-clamp-3">
          {card.question}
        </p>
      </div>

      <div className="pt-1 border-t border-gray-100">
        <p className="text-xs text-gray-400 line-clamp-2 mb-2">{card.answer}</p>
        <div className="flex items-center justify-between">
          <MasteryDots mastery={card.mastery} />
          <span className={`text-xs font-medium ${
            card.mastery === 5 ? 'text-teal-600' :
            card.mastery === 0 ? 'text-gray-400' :
            'text-amber-600'
          }`}>
            {masteryLabel}
          </span>
        </div>
      </div>
    </article>
  )
}
