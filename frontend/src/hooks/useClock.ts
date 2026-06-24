import { useEffect, useState } from 'react'

export function useClock() {
  const [time, setTime] = useState(() => formatTime())

  useEffect(() => {
    const interval = setInterval(() => setTime(formatTime()), 60_000)
    return () => clearInterval(interval)
  }, [])

  return time
}

function formatTime() {
  const now = new Date()
  const formatted = now.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
  return `${formatted} WIB`
}
