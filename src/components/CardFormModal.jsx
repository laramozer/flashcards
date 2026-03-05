import { useState, useEffect, useRef } from 'react'
import { X } from 'lucide-react'

const CATEGORIES = [
  'Web Development',
  'JavaScript',
  'CSS',
  'React',
  'TypeScript',
  'Computer Science',
  'Tools & Version Control',
  'Other',
]

export default function CardFormModal({ isOpen, mode, card, onClose, onCreate, onUpdate }) {
  const [form, setForm] = useState({ question: '', answer: '', category: '' })
  const [errors, setErrors] = useState({})
  const firstInputRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      if (mode === 'edit' && card) {
        setForm({ question: card.question, answer: card.answer, category: card.category })
      } else {
        setForm({ question: '', answer: '', category: '' })
      }
      setErrors({})
      setTimeout(() => firstInputRef.current?.focus(), 50)
    }
  }, [isOpen, mode, card])

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  function validate() {
    const errs = {}
    if (!form.question.trim()) errs.question = 'A pergunta é obrigatória.'
    if (!form.answer.trim()) errs.answer = 'A resposta é obrigatória.'
    if (!form.category) errs.category = 'Selecione uma categoria.'
    return errs
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    if (mode === 'edit') {
      onUpdate(card.id, { question: form.question.trim(), answer: form.answer.trim(), category: form.category })
    } else {
      onCreate({ question: form.question.trim(), answer: form.answer.trim(), category: form.category })
    }
    onClose()
  }

  function handleChange(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-auto overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <h2 id="modal-title" className="text-lg font-bold text-gray-900">
            {mode === 'edit' ? 'Editar Flashcard' : 'Criar Novo Flashcard'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate>
          <div className="px-6 py-5 flex flex-col gap-4">
            {/* Question */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="question" className="text-sm font-semibold text-gray-700">
                Pergunta <span className="text-red-500">*</span>
              </label>
              <textarea
                id="question"
                ref={firstInputRef}
                value={form.question}
                onChange={(e) => handleChange('question', e.target.value)}
                rows={3}
                placeholder="Digite a pergunta..."
                className={`w-full px-4 py-3 border rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-amber-400 transition-colors ${
                  errors.question ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                }`}
              />
              {errors.question && (
                <p className="text-xs text-red-500 flex items-center gap-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                  </svg>
                  {errors.question}
                </p>
              )}
            </div>

            {/* Answer */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="answer" className="text-sm font-semibold text-gray-700">
                Resposta <span className="text-red-500">*</span>
              </label>
              <textarea
                id="answer"
                value={form.answer}
                onChange={(e) => handleChange('answer', e.target.value)}
                rows={3}
                placeholder="Digite a resposta..."
                className={`w-full px-4 py-3 border rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-amber-400 transition-colors ${
                  errors.answer ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                }`}
              />
              {errors.answer && (
                <p className="text-xs text-red-500 flex items-center gap-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                  </svg>
                  {errors.answer}
                </p>
              )}
            </div>

            {/* Category */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="category" className="text-sm font-semibold text-gray-700">
                Categoria <span className="text-red-500">*</span>
              </label>
              <select
                id="category"
                value={form.category}
                onChange={(e) => handleChange('category', e.target.value)}
                className={`w-full px-4 py-3 border rounded-xl text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-amber-400 transition-colors bg-white ${
                  errors.category ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <option value="">Selecione uma categoria...</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.category && (
                <p className="text-xs text-red-500 flex items-center gap-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                  </svg>
                  {errors.category}
                </p>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 pb-5 flex gap-3 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-amber-400 hover:bg-amber-500 rounded-full text-sm font-semibold text-gray-900 transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2"
            >
              {mode === 'edit' ? 'Salvar Alterações' : 'Criar Cartão'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
