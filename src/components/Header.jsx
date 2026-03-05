export default function Header({ view, onSwitchView }) {
  return (
    <header className="flex items-center justify-between px-6 py-4">
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 bg-amber-400 rounded-full flex items-center justify-center shadow-sm">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M4 6h16M4 10h16M4 14h10" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="18" cy="17" r="4" fill="#1a1a1a"/>
            <path d="M17 17l1 1 2-2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <span className="font-bold text-lg text-gray-900 tracking-tight">Flashcard</span>
      </div>

      <div className="flex items-center bg-white rounded-full px-1 py-1 shadow-sm border border-gray-200">
        <button
          onClick={() => onSwitchView('study')}
          className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none ${
            view === 'study'
              ? 'bg-amber-400 text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Modo Estudo
        </button>
        <button
          onClick={() => onSwitchView('all')}
          className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none ${
            view === 'all'
              ? 'bg-amber-400 text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Todos os Cartões
        </button>
      </div>
    </header>
  )
}
