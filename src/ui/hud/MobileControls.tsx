import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { COPY } from '../../game/data/copy.vi'
import { useActiveSave, useSession } from '../../game/session'
import { isUnlocked } from '../../game/world'
import { clearTouchMove, setTouchMove } from '../../lib/touchInput'
import { mapRotatedDelta } from '../../lib/landscapeLock'
import { NotebookIcon } from '../common/NotebookIcon'

const MAX_RADIUS = 42

export function MobileControls({ onInteract, onZoom }: {
  onInteract: () => void
  onZoom: (step: number) => void
}) {
  const panelOpen = useSession((session) => session.panel !== null)
  const frameloop = useSession((session) => session.frameloop)
  const nearbyZone = useSession((session) => session.nearbyZone)
  const nearbyGarden = useSession((session) => session.nearbyGarden)
  const nearbyFactory = useSession((session) => session.nearbyFactory)
  const save = useActiveSave()

  const [knob, setKnob] = useState({ x: 0, y: 0, active: false })
  const padRef = useRef<HTMLDivElement>(null)
  const pointerIdRef = useRef<number | null>(null)
  const originRef = useRef({ x: 0, y: 0 })

  const hasAction =
    nearbyGarden !== null
    || nearbyFactory !== null
    || (nearbyZone !== null && isUnlocked(save, nearbyZone))

  useEffect(() => {
    if (panelOpen || frameloop !== 'always') {
      pointerIdRef.current = null
      clearTouchMove()
      setKnob({ x: 0, y: 0, active: false })
    }
  }, [panelOpen, frameloop])

  useEffect(() => () => clearTouchMove(), [])

  if (panelOpen || frameloop !== 'always') return null

  function updateStick(clientX: number, clientY: number) {
    const { dx, dy } = mapRotatedDelta(clientX - originRef.current.x, clientY - originRef.current.y)
    const dist = Math.hypot(dx, dy)
    const clamped = Math.min(dist, MAX_RADIUS)
    const angle = Math.atan2(dy, dx)
    const nx = dist > 2 ? Math.cos(angle) * clamped : 0
    const ny = dist > 2 ? Math.sin(angle) * clamped : 0
    setKnob({ x: nx, y: ny, active: true })
    // Screen +Y is down, while forward movement is +moveZ.
    const moveX = nx / MAX_RADIUS
    const moveZ = -ny / MAX_RADIUS
    const run = clamped >= MAX_RADIUS * 0.78
    setTouchMove(moveX, moveZ, run)
  }

  function onPadDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (pointerIdRef.current !== null) return
    event.preventDefault()
    event.stopPropagation()
    const rect = padRef.current?.getBoundingClientRect()
    originRef.current = rect
      ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
      : { x: event.clientX, y: event.clientY }
    pointerIdRef.current = event.pointerId
    event.currentTarget.setPointerCapture(event.pointerId)
    updateStick(event.clientX, event.clientY)
  }

  function onPadMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (pointerIdRef.current !== event.pointerId) return
    event.preventDefault()
    updateStick(event.clientX, event.clientY)
  }

  function releaseStick(event: ReactPointerEvent<HTMLDivElement>) {
    if (pointerIdRef.current !== event.pointerId) return
    pointerIdRef.current = null
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    clearTouchMove()
    setKnob({ x: 0, y: 0, active: false })
  }

  return (
    <div className="mobile-controls" aria-label={COPY['mobile.controls']}>
      <div
        ref={padRef}
        className="mobile-joystick"
        data-active={knob.active}
        role="application"
        aria-label={COPY['mobile.joystick']}
        onPointerDown={onPadDown}
        onPointerMove={onPadMove}
        onPointerUp={releaseStick}
        onPointerCancel={releaseStick}
      >
        <span className="mobile-joystick-ring" aria-hidden="true" />
        <span
          className="mobile-joystick-knob"
          aria-hidden="true"
          style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }}
        />
      </div>

      <div className="mobile-action-cluster">
        <div className="mobile-zoom-stack">
          <button
            type="button"
            className="mobile-zoom-btn"
            aria-label={COPY['mobile.zoomIn']}
            onClick={() => onZoom(-1)}
          >
            +
          </button>
          <button
            type="button"
            className="mobile-zoom-btn"
            aria-label={COPY['mobile.zoomOut']}
            onClick={() => onZoom(1)}
          >
            −
          </button>
        </div>
        <button
          type="button"
          className="mobile-interact-btn"
          data-ready={hasAction}
          onClick={onInteract}
        >
          <NotebookIcon name="star" />
          <span>{COPY['mobile.interact']}</span>
        </button>
      </div>
    </div>
  )
}
