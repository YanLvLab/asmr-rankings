import { useRef } from 'react'

export default function Dial({ label, value, step, press, disabled, angle = 0 }: {
  label: string; value: string; step: (direction: number) => void; press?: () => void
  disabled?: boolean; angle?: number
}) {
  const start = useRef<number | null>(null)
  const dragged = useRef(false)
  return <div className="dial-unit">
    <span>{label}</span>
    <div className="dial-buttons">
      <button disabled={disabled} aria-label={label + ' −'} onClick={() => step(-1)}>‹</button>
      <button className="dial" disabled={disabled} aria-label={label + ': ' + value}
        onPointerDown={(event) => { start.current = event.clientX; dragged.current = false; event.currentTarget.setPointerCapture(event.pointerId) }}
        onPointerMove={(event) => {
          if (start.current === null) return
          const delta = event.clientX - start.current
          if (Math.abs(delta) < 22) return
          dragged.current = true
          start.current = event.clientX
          step(Math.sign(delta))
        }}
        onPointerCancel={() => { start.current = null }}
        onPointerUp={() => { start.current = null }}
        onClick={() => { if (!dragged.current) (press ?? (() => step(1)))(); dragged.current = false }}
        onKeyDown={(event) => {
          const direction = ['ArrowRight', 'ArrowDown'].includes(event.key) ? 1 : ['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 0
          if (direction) { event.preventDefault(); step(direction) }
        }}><span style={{ transform: `rotate(${angle}deg)` }} /></button>
      <button disabled={disabled} aria-label={label + ' +'} onClick={() => step(1)}>›</button>
    </div>
  </div>
}
