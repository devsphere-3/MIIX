import { useState } from 'react'

interface AppImageProps {
  src: string
  alt: string
  className?: string
  rounded?: 'none' | 'xl' | '2xl' | '3xl' | 'full'
  objectFit?: 'cover' | 'contain'
}

const roundedClasses = {
  none: 'rounded-none',
  xl: 'rounded-xl',
  '2xl': 'rounded-2xl',
  '3xl': 'rounded-3xl',
  full: 'rounded-full',
}

export function AppImage({
  src,
  alt,
  className = '',
  rounded = 'none',
  objectFit = 'cover',
}: AppImageProps) {
  const [error, setError] = useState(false)

  if (error) {
    return (
      <div
        className={`${roundedClasses[rounded]} bg-zinc-800 flex items-center justify-center ${className}`}
      >
        <div className="text-center text-zinc-500">
          <i className="fa-solid fa-image text-3xl mb-2" />
          <div className="text-xs">{alt}</div>
        </div>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setError(true)}
      className={`${roundedClasses[rounded]} ${objectFit === 'cover' ? 'object-cover' : 'object-contain'} ${className}`}
    />
  )
}