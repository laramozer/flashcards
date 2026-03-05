import { useEffect, useState } from 'react'
import { CheckCircle, Trash2, AlertCircle, X } from 'lucide-react'

function ToastItem({ toast, onRemove }) {
  const [leaving, setLeaving] = useState(false)

  function handleClose() {
    setLeaving(true)
    setTimeout(() => onRemove(toast.id), 280)
  }

  useEffect(() => {
    const t = setTimeout(() => {
      setLeaving(true)
      setTimeout(() => onRemove(toast.id), 280)
    }, 3200)
    return () => clearTimeout(t)
  }, [toast.id, onRemove])

  const icons = {
    success: <CheckCircle size={18} className="text-teal-500 flex-shrink-0" />,
    error: <Trash2 size={18} className="text-red-500 flex-shrink-0" />,
    warning: <AlertCircle size={18} className="text-amber-500 flex-shrink-0" />,
  }

  const borders = {
    success: 'border-l-teal-400',
    error: 'border-l-red-400',
    warning: 'border-l-amber-400',
  }

  return (
    <div
      role="alert"
      aria-live="polite"
      className={`flex items-center gap-3 bg-white border border-gray-200 border-l-4 ${borders[toast.type] || borders.success} rounded-xl px-4 py-3 shadow-lg min-w-[260px] max-w-sm transition-all duration-280 ${
        leaving ? 'opacity-0 translate-x-4' : 'opacity-100 translate-x-0 animate-slide-in'
      }`}
    >
      {icons[toast.type] || icons.success}
      <span className="text-sm font-medium text-gray-800 flex-1">{toast.message}</span>
      <button
        onClick={handleClose}
        className="p-1 text-gray-400 hover:text-gray-600 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        aria-label="Dismiss notification"
      >
        <X size={14} />
      </button>
    </div>
  )
}

export default function ToastContainer({ toasts, onRemove }) {
  if (!toasts.length) return null

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="fixed top-5 right-5 z-[100] flex flex-col gap-2"
    >
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} onRemove={onRemove} />
      ))}
    </div>
  )
}
