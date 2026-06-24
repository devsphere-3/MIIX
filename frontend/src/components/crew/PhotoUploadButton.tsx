import { useRef } from 'react'

interface Props {
  onImageSelected: (dataUrl: string) => void
}

export function PhotoUploadButton({ onImageSelected }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      onImageSelected(reader.result as string)
    }
    reader.readAsDataURL(file)
    // reset so same file can be picked again
    e.target.value = ''
  }

  return (
    <div className="flex items-center gap-1">
      {/* Camera (on mobile, opens camera; on desktop, opens file picker in capture mode) */}
      <button
        type="button"
        title="Ambil Foto dengan Kamera"
        onClick={() => cameraInputRef.current?.click()}
        className="w-7 h-7 bg-ocean-400/10 border border-ocean-400/20 rounded-lg flex items-center justify-center hover:bg-ocean-400/20 hover:border-ocean-400/40 transition-all text-ocean-400 text-[10px]"
      >
        <i className="fa-solid fa-camera" />
      </button>

      {/* Gallery */}
      <button
        type="button"
        title="Pilih dari Galeri"
        onClick={() => fileInputRef.current?.click()}
        className="w-7 h-7 bg-amber-400/10 border border-amber-400/20 rounded-lg flex items-center justify-center hover:bg-amber-400/20 hover:border-amber-400/40 transition-all text-amber-400 text-[10px]"
      >
        <i className="fa-solid fa-images" />
      </button>

      {/* Hidden: gallery file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
      />

      {/* Hidden: camera capture input */}
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleFile}
      />
    </div>
  )
}
