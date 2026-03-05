function SparkleIcon({ className }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l2.09 6.26L20 10l-5.91 1.74L12 18l-2.09-6.26L4 10l5.91-1.74L12 2z"/>
    </svg>
  )
}

function DiamondIcon({ className }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l10 10-10 10L2 12 12 2z"/>
    </svg>
  )
}

function MasteryBar({ mastery }) {
  const MAX = 5
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="w-24 h-1.5 bg-white/30 rounded-full overflow-hidden">
        <div
          className="h-full bg-white rounded-full progress-bar-fill"
          style={{ width: `${(mastery / MAX) * 100}%` }}
        />
      </div>
      <span className="text-white/80 text-xs font-medium">
        {mastery}/{MAX}
      </span>
    </div>
  )
}

export default function FlashCard({ card, isFlipped, onFlip }) {
  if (!card) {
    return (
      <div className="w-full h-64 bg-gray-100 rounded-2xl flex items-center justify-center border-2 border-dashed border-gray-300">
        <p className="text-gray-400 font-medium">Nenhum cartão disponível</p>
      </div>
    )
  }

  return (
    <div
      className="card-flip-container w-full cursor-pointer select-none"
      style={{ height: '280px' }}
      onClick={onFlip}
      role="button"
      tabIndex={0}
      aria-label={isFlipped ? `Resposta: ${card.answer}` : `Pergunta: ${card.question}. Clique para revelar a resposta.`}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onFlip() } }}
    >
      <div className={`card-flip-inner h-full ${isFlipped ? 'flipped' : ''}`}>
        {/* Front - Question */}
        <div className="card-face h-full bg-gradient-to-br from-pink-400 via-pink-500 to-fuchsia-500 p-6 flex flex-col items-center justify-between shadow-lg">
          {/* Decorative sparkles */}
          <div className="absolute top-5 right-6 text-yellow-300 opacity-70">
            <DiamondIcon />
          </div>
          <div className="absolute bottom-12 left-5 text-yellow-200 opacity-60">
            <SparkleIcon className="w-5 h-5" />
          </div>

          <div className="flex flex-col items-center gap-1 w-full">
            <span className="bg-white/30 text-white text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
              {card.category}
            </span>
          </div>

          <div className="flex-1 flex items-center justify-center px-4 text-center">
            <h3 className="text-white font-bold text-2xl leading-tight">
              {card.question}
            </h3>
          </div>

          <div className="flex flex-col items-center gap-1">
            <p className="text-white/70 text-xs">Clique para revelar a resposta</p>
            <MasteryBar mastery={card.mastery} />
          </div>
        </div>

        {/* Back - Answer */}
        <div className="card-face card-back-face h-full bg-gradient-to-br from-fuchsia-500 via-pink-500 to-pink-400 p-6 flex flex-col items-center justify-between shadow-lg">
          <div className="absolute top-5 right-6 text-yellow-300 opacity-70">
            <SparkleIcon className="w-5 h-5" />
          </div>
          <div className="absolute bottom-12 left-5 text-yellow-200 opacity-60">
            <DiamondIcon />
          </div>

          <div className="flex flex-col items-center gap-1 w-full">
            <span className="bg-white/30 text-white text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
              Resposta
            </span>
          </div>

          <div className="flex-1 flex items-center justify-center px-4 text-center">
            <p className="text-white font-semibold text-lg leading-relaxed">
              {card.answer}
            </p>
          </div>

          <div className="flex flex-col items-center gap-1">
            <p className="text-white/70 text-xs">Clique para ver a pergunta</p>
            <MasteryBar mastery={card.mastery} />
          </div>
        </div>
      </div>
    </div>
  )
}
