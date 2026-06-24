import { useRef, useEffect, useState, useCallback } from 'react'

type Tool = 'pen' | 'circle' | 'arrow' | 'rect' | 'eraser'
type Color = '#EF4444' | '#F59E0B' | '#34D399' | '#38BDF8' | '#ffffff'

interface Point {
  x: number
  y: number
}

interface Props {
  imageSrc: string
  onSave: (annotatedDataUrl: string) => void
  onCancel: () => void
}

export function PhotoAnnotationEditor({ imageSrc, onSave, onCancel }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const overlayCanvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [tool, setTool] = useState<Tool>('pen')
  const [color, setColor] = useState<Color>('#EF4444')
  const [lineWidth, setLineWidth] = useState(3)
  const [isDrawing, setIsDrawing] = useState(false)
  const [startPoint, setStartPoint] = useState<Point | null>(null)
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)

  // Load image onto base canvas
  useEffect(() => {
    const canvas = canvasRef.current
    const overlay = overlayCanvasRef.current
    if (!canvas || !overlay) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      // Fit image within max 800x600 while maintaining aspect ratio
      const maxW = Math.min(800, window.innerWidth - 48)
      const maxH = Math.min(600, window.innerHeight - 200)
      const ratio = Math.min(maxW / img.width, maxH / img.height)
      const w = Math.round(img.width * ratio)
      const h = Math.round(img.height * ratio)

      canvas.width = w
      canvas.height = h
      overlay.width = w
      overlay.height = h

      ctx.drawImage(img, 0, 0, w, h)
      const snapshot = canvas.toDataURL()
      setHistory([snapshot])
      setHistoryIndex(0)
    }
    img.src = imageSrc
  }, [imageSrc])

  const getPos = useCallback((e: React.MouseEvent | React.TouchEvent): Point => {
    const canvas = overlayCanvasRef.current
    if (!canvas) return { x: 0, y: 0 }
    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height

    if ('touches' in e) {
      const touch = e.touches[0] || e.changedTouches[0]
      return {
        x: (touch.clientX - rect.left) * scaleX,
        y: (touch.clientY - rect.top) * scaleY,
      }
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    }
  }, [])

  const saveSnapshot = useCallback(() => {
    const base = canvasRef.current
    const overlay = overlayCanvasRef.current
    if (!base || !overlay) return

    const baseCtx = base.getContext('2d')
    if (!baseCtx) return

    // Merge overlay onto base
    baseCtx.drawImage(overlay, 0, 0)

    // Clear overlay
    const overCtx = overlay.getContext('2d')
    if (overCtx) overCtx.clearRect(0, 0, overlay.width, overlay.height)

    const snapshot = base.toDataURL()
    setHistory((prev) => {
      const newHist = prev.slice(0, historyIndex + 1)
      newHist.push(snapshot)
      return newHist
    })
    setHistoryIndex((prev) => prev + 1)
  }, [historyIndex])

  const handleUndo = useCallback(() => {
    if (historyIndex <= 0) return
    const newIndex = historyIndex - 1
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = new Image()
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, 0, 0)
    }
    img.src = history[newIndex]
    setHistoryIndex(newIndex)
  }, [historyIndex, history])

  const handlePointerDown = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      e.preventDefault()
      const pos = getPos(e)
      setIsDrawing(true)
      setStartPoint(pos)

      if (tool === 'pen' || tool === 'eraser') {
        const overlay = overlayCanvasRef.current
        if (!overlay) return
        const ctx = overlay.getContext('2d')
        if (!ctx) return
        ctx.beginPath()
        ctx.moveTo(pos.x, pos.y)
      }
    },
    [tool, getPos]
  )

  const handlePointerMove = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      e.preventDefault()
      if (!isDrawing) return
      const pos = getPos(e)
      const overlay = overlayCanvasRef.current
      if (!overlay) return
      const ctx = overlay.getContext('2d')
      if (!ctx) return

      if (tool === 'pen') {
        ctx.globalCompositeOperation = 'source-over'
        ctx.strokeStyle = color
        ctx.lineWidth = lineWidth
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        ctx.lineTo(pos.x, pos.y)
        ctx.stroke()
      } else if (tool === 'eraser') {
        ctx.globalCompositeOperation = 'destination-out'
        ctx.lineWidth = lineWidth * 4
        ctx.lineCap = 'round'
        ctx.lineTo(pos.x, pos.y)
        ctx.stroke()
      } else if (startPoint) {
        // Shape preview — redraw from scratch each move
        ctx.clearRect(0, 0, overlay.width, overlay.height)
        ctx.globalCompositeOperation = 'source-over'
        ctx.strokeStyle = color
        ctx.lineWidth = lineWidth
        ctx.lineCap = 'round'

        if (tool === 'circle') {
          const rx = Math.abs(pos.x - startPoint.x) / 2
          const ry = Math.abs(pos.y - startPoint.y) / 2
          const cx = startPoint.x + (pos.x - startPoint.x) / 2
          const cy = startPoint.y + (pos.y - startPoint.y) / 2
          ctx.beginPath()
          ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2)
          ctx.stroke()
        } else if (tool === 'rect') {
          ctx.beginPath()
          ctx.strokeRect(startPoint.x, startPoint.y, pos.x - startPoint.x, pos.y - startPoint.y)
        } else if (tool === 'arrow') {
          drawArrow(ctx, startPoint, pos)
        }
      }
    },
    [isDrawing, tool, color, lineWidth, startPoint, getPos]
  )

  const handlePointerUp = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      e.preventDefault()
      if (!isDrawing) return
      setIsDrawing(false)
      setStartPoint(null)
      saveSnapshot()
    },
    [isDrawing, saveSnapshot]
  )

  function drawArrow(ctx: CanvasRenderingContext2D, from: Point, to: Point) {
    const headLen = 16
    const angle = Math.atan2(to.y - from.y, to.x - from.x)
    ctx.beginPath()
    ctx.moveTo(from.x, from.y)
    ctx.lineTo(to.x, to.y)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(to.x, to.y)
    ctx.lineTo(to.x - headLen * Math.cos(angle - Math.PI / 6), to.y - headLen * Math.sin(angle - Math.PI / 6))
    ctx.moveTo(to.x, to.y)
    ctx.lineTo(to.x - headLen * Math.cos(angle + Math.PI / 6), to.y - headLen * Math.sin(angle + Math.PI / 6))
    ctx.stroke()
  }

  const handleSave = () => {
    const base = canvasRef.current
    const overlay = overlayCanvasRef.current
    if (!base || !overlay) return

    // Create final merged canvas
    const final = document.createElement('canvas')
    final.width = base.width
    final.height = base.height
    const ctx = final.getContext('2d')
    if (!ctx) return
    ctx.drawImage(base, 0, 0)
    ctx.drawImage(overlay, 0, 0)
    onSave(final.toDataURL('image/jpeg', 0.92))
  }

  const tools: { id: Tool; icon: string; label: string }[] = [
    { id: 'pen', icon: 'fa-pen', label: 'Pen' },
    { id: 'circle', icon: 'fa-circle', label: 'Circle' },
    { id: 'rect', icon: 'fa-square', label: 'Rectangle' },
    { id: 'arrow', icon: 'fa-arrow-right', label: 'Arrow' },
    { id: 'eraser', icon: 'fa-eraser', label: 'Eraser' },
  ]

  const colors: Color[] = ['#EF4444', '#F59E0B', '#34D399', '#38BDF8', '#ffffff']

  return (
    <div className="fixed inset-0 bg-black/80 z-[60] flex items-center justify-center p-3" onClick={onCancel}>
      <div
        className="bg-navy-800 border border-navy-700 rounded-2xl flex flex-col max-h-[95vh] w-full max-w-4xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-navy-700 shrink-0">
          <div className="flex items-center gap-2">
            <i className="fa-solid fa-pen-to-square text-sea-400 text-sm" />
            <span className="text-sm font-semibold text-slate-100">Photo Annotation Editor</span>
          </div>
          <button type="button" onClick={onCancel} className="text-slate-500 hover:text-slate-300 transition-colors">
            <i className="fa-solid fa-xmark text-lg" />
          </button>
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-3 px-5 py-3 border-b border-navy-700 bg-navy-900/50 shrink-0 flex-wrap">
          {/* Tools */}
          <div className="flex items-center gap-1 bg-navy-900 border border-navy-700 rounded-xl p-1">
            {tools.map((t) => (
              <button
                key={t.id}
                type="button"
                title={t.label}
                onClick={() => setTool(t.id)}
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all text-xs ${
                  tool === t.id
                    ? 'bg-sea-400/20 text-sea-400 border border-sea-400/30'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                <i className={`fa-solid ${t.icon}`} />
              </button>
            ))}
          </div>

          {/* Colors */}
          <div className="flex items-center gap-1.5">
            {colors.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className={`w-6 h-6 rounded-full border-2 transition-all ${
                  color === c ? 'border-white scale-110' : 'border-transparent hover:scale-105'
                }`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>

          {/* Line width */}
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-[10px] text-slate-500">Size</span>
            <input
              type="range"
              min={1}
              max={12}
              value={lineWidth}
              onChange={(e) => setLineWidth(Number(e.target.value))}
              className="w-20 accent-sea-400"
            />
            <span className="text-[10px] text-slate-400 w-4">{lineWidth}</span>
          </div>

          {/* Undo */}
          <button
            type="button"
            onClick={handleUndo}
            disabled={historyIndex <= 0}
            className="px-3 py-1.5 bg-navy-900 border border-navy-700 rounded-lg text-xs text-slate-400 hover:text-slate-300 disabled:opacity-30 transition-all"
          >
            <i className="fa-solid fa-rotate-left mr-1" />Undo
          </button>
        </div>

        {/* Canvas Area */}
        <div
          ref={containerRef}
          className="flex-1 overflow-auto bg-navy-950 flex items-center justify-center p-4 min-h-0"
        >
          <div className="relative inline-block">
            <canvas ref={canvasRef} className="block max-w-full rounded-lg" />
            <canvas
              ref={overlayCanvasRef}
              className={`absolute inset-0 rounded-lg ${
                tool === 'eraser' ? 'cursor-cell' : 'cursor-crosshair'
              }`}
              onMouseDown={handlePointerDown}
              onMouseMove={handlePointerMove}
              onMouseUp={handlePointerUp}
              onMouseLeave={handlePointerUp}
              onTouchStart={handlePointerDown}
              onTouchMove={handlePointerMove}
              onTouchEnd={handlePointerUp}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center gap-3 px-5 py-3.5 border-t border-navy-700 shrink-0">
          <span className="text-[10px] text-slate-600 flex-1">
            <i className="fa-solid fa-circle-info mr-1 text-sea-400/50" />
            Tandai area penting lalu klik Save untuk menyimpan foto anotasi
          </span>
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-navy-900 border border-navy-700 rounded-xl text-xs text-slate-400 hover:text-slate-300 transition-all"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 bg-sea-500/20 border border-sea-500/30 rounded-xl text-xs text-sea-400 hover:bg-sea-500/30 transition-all inline-flex items-center gap-2"
          >
            <i className="fa-solid fa-check" />
            Simpan Foto
          </button>
        </div>
      </div>
    </div>
  )
}
