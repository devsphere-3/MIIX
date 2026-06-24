import { useEffect } from 'react'

interface ToastProps {
  message: string
  onClose: () => void
}

export function Toast({ message, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 2200)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[300]">
      <div className="bg-zinc-800 text-white px-5 py-3.5 rounded-3xl border border-zinc-700 flex items-center shadow-lg gap-3">
        <i className="fa-solid fa-check-circle text-emerald-400" />
        <span>{message}</span>
      </div>
    </div>
  )
}
