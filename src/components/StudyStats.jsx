function StatItem({ label, value, color, icon }) {
  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-900">
      <div>
        <p className="text-sm text-gray-500 font-medium mb-1">{label}</p>
        <p className="text-3xl font-bold text-gray-900">{value}</p>
      </div>
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${color}`}>
        {icon}
      </div>
    </div>
  )
}

export default function StudyStats({ stats }) {
  return (
    <aside className="bg-white rounded-2xl border border-gray-900 p-5 shadow-sm h-full flex flex-col">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Estatísticas de Estudo</h2>
      <div className="flex flex-col gap-3 flex-1 justify-between">
        <StatItem
          label="Total de Cartões"
          value={stats.total}
          color="bg-indigo-200"
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="5" width="18" height="14" rx="2" fill="#4f46e5" opacity="0.3"/>
              <rect x="3" y="3" width="18" height="14" rx="2" fill="#4f46e5" opacity="0.5"/>
              <rect x="3" y="7" width="18" height="14" rx="2" fill="#4f46e5"/>
            </svg>
          }
        />
        <StatItem
          label="Dominado"
          value={stats.mastered}
          color="bg-teal-200"
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="#0f766e" strokeWidth="2"/>
              <path d="M12 3v9l5 3" stroke="#0f766e" strokeWidth="2" strokeLinecap="round"/>
              <circle cx="12" cy="12" r="4" fill="#0f766e"/>
            </svg>
          }
        />
        <StatItem
          label="Em Progresso"
          value={stats.inProgress}
          color="bg-rose-200"
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" stroke="#be185d" strokeWidth="2" strokeLinejoin="round"/>
              <path d="M7 7h0M17 7h0M7 17h0M17 17h0" stroke="#be185d" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          }
        />
        <StatItem
          label="Não Iniciado"
          value={stats.notStarted}
          color="bg-purple-200"
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <rect x="4" y="4" width="7" height="7" rx="1" fill="#7c3aed" opacity="0.4"/>
              <rect x="13" y="4" width="7" height="7" rx="1" fill="#7c3aed" opacity="0.6"/>
              <rect x="4" y="13" width="7" height="7" rx="1" fill="#7c3aed" opacity="0.8"/>
              <rect x="13" y="13" width="7" height="7" rx="1" fill="#7c3aed"/>
            </svg>
          }
        />
      </div>
    </aside>
  )
}
