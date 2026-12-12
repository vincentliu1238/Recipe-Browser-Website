import { useCallback, useRef, useState } from 'react'
import { ToastContext } from './toastContext'

const tones = {
  success: 'bg-leaf text-white',
  error: 'bg-berry text-white',
}

// Short confirmation messages ("Added to your shopping list") that fade after a few seconds.
// Screen readers announce them through the live region.
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const nextId = useRef(1)

  const dismiss = useCallback((id) => setToasts((list) => list.filter((t) => t.id !== id)), [])

  const showToast = useCallback(
    (message, tone = 'success') => {
      const id = nextId.current++
      // The same message twice in a row (e.g. a double tap) shows once
      setToasts((list) =>
        list.some((t) => t.message === message && t.tone === tone)
          ? list
          : [...list.slice(-2), { id, message, tone }],
      )
      setTimeout(() => dismiss(id), 4500)
    },
    [dismiss],
  )

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex flex-col items-center gap-2 px-4"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`toast pointer-events-auto flex max-w-md items-center gap-3 rounded-2xl px-4 py-3 font-bold shadow-lg ${tones[toast.tone]}`}
          >
            <svg aria-hidden="true" className="size-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d={toast.tone === 'error' ? 'M12 7v6m0 4h.01' : 'M7 12l3 3 7-7'} />
            </svg>
            <span>{toast.message}</span>
            <button
              type="button"
              onClick={() => dismiss(toast.id)}
              aria-label="Dismiss message"
              className="size-8 shrink-0 cursor-pointer rounded-full text-xl leading-none hover:bg-white/20"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
