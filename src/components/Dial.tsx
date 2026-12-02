import { useEffect, useRef } from 'react'

const detent = 24

export default function Dial({ label, value, step, press, disabled, angle = 0 }: {
  label: string; value: string; step: (direction: number) => void; press?: () => void
  disabled?: boolean; angle?: number
}) {
  const knob = useRef<HTMLButtonElement>(null)
  const gesture = useRef<{ x: number; y: number; previous: number; remainder: number; angular: boolean } | undefined>(undefined)
  const dragged = useRef(false)
  const nextWheelStep = useRef(0)
  useEffect(() => {
    const button = knob.current
    if (!button || disabled) return
    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey || !event.deltaY) return
      event.preventDefault()
      if (performance.now() < nextWheelStep.current) return
      nextWheelStep.current = performance.now() + 90
      step(Math.sign(event.deltaY))
    }
    button.addEventListener('wheel', wheel, { passive: false })
    return () => button.removeEventListener('wheel', wheel)
  }, [step, disabled])

  return <div className="dial-unit">
    <span>{label}</span>
    <div className="dial-buttons">
      <button disabled={disabled} aria-label={label + ' −'} onClick={() => step(-1)}>‹</button>
      <button ref={knob} className="dial" disabled={disabled} aria-label={label + ': ' + value}
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return
          const rect = event.currentTarget.getBoundingClientRect()
          const x = rect.left + rect.width / 2
          const y = rect.top + rect.height / 2
          const angular = Math.hypot(event.clientX - x, event.clientY - y) > rect.width * .23
          const previous = angular ? Math.atan2(event.clientY - y, event.clientX - x) * 180 / Math.PI : event.clientX
          gesture.current = { x, y, angular, previous, remainder: 0 }
          dragged.current = false
          event.currentTarget.setPointerCapture(event.pointerId)
        }}
        onPointerMove={(event) => {
          const drag = gesture.current
          if (!drag || !event.isPrimary) return
          const position = drag.angular ? Math.atan2(event.clientY - drag.y, event.clientX - drag.x) * 180 / Math.PI : event.clientX
          const delta = position - drag.previous
          drag.previous = position
          drag.remainder += drag.angular ? (delta + 540) % 360 - 180 : delta
          if (Math.abs(drag.remainder) < detent) return
          const direction = Math.sign(drag.remainder)
          drag.remainder %= detent
          dragged.current = true
          step(direction)
        }}
        onLostPointerCapture={() => { gesture.current = undefined }}
        onPointerCancel={() => { gesture.current = undefined }}
        onClick={(event) => {
          if (event.detail === 0 || !dragged.current) press?.()
          dragged.current = false
        }}
        onKeyDown={(event) => {
          const direction = ['ArrowRight', 'ArrowDown'].includes(event.key) ? 1 : ['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 0
          if (direction) { event.preventDefault(); step(direction) }
        }}><span style={{ transform: `rotate(${angle}deg)` }} /></button>
      <button disabled={disabled} aria-label={label + ' +'} onClick={() => step(1)}>›</button>
    </div>
  </div>
}
