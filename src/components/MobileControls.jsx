import { useRef } from 'react'
import useStore from '../store/useStore'

export default function MobileControls() {
  const isMobile = useStore(s => s.isMobile)
  const setMobileMove = useStore(s => s.setMobileMove)
  const joystickRef = useRef()
  const knobRef = useRef()
  const touchRef = useRef(null)
  const activePanel = useStore(s => s.activePanel)

  if (!isMobile || activePanel) return null

  const SIZE = 80
  const KNOB = 28
  const MAX_DIST = SIZE / 2 - KNOB / 2

  const handleTouchStart = (e) => {
    e.preventDefault()
    const t = e.changedTouches[0]
    touchRef.current = t.identifier
  }

  const handleTouchMove = (e) => {
    e.preventDefault()
    if (touchRef.current === null) return
    const t = [...e.touches].find(t => t.identifier === touchRef.current)
    if (!t || !joystickRef.current) return
    const rect = joystickRef.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = t.clientX - cx
    const dy = t.clientY - cy
    const dist = Math.hypot(dx, dy)
    const norm = dist > MAX_DIST ? MAX_DIST / dist : 1
    const nx = dx * norm
    const ny = dy * norm
    if (knobRef.current) {
      knobRef.current.style.transform = `translate(${nx}px, ${ny}px)`
    }
    setMobileMove(dx / MAX_DIST, dy / MAX_DIST)
  }

  const handleTouchEnd = (e) => {
    const touches = [...e.touches]
    if (!touches.find(t => t.identifier === touchRef.current)) {
      touchRef.current = null
      if (knobRef.current) knobRef.current.style.transform = 'translate(0,0)'
      setMobileMove(0, 0)
    }
  }

  return (
    <>
      {/* Virtual joystick */}
      <div
        ref={joystickRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="fixed bottom-8 left-8 z-30 rounded-full flex items-center justify-center select-none"
        style={{
          width: SIZE,
          height: SIZE,
          background: 'rgba(0,245,255,0.08)',
          border: '2px solid #00f5ff44',
          touchAction: 'none',
        }}
      >
        <div
          ref={knobRef}
          className="rounded-full"
          style={{
            width: KNOB,
            height: KNOB,
            background: 'rgba(0,245,255,0.5)',
            border: '1px solid #00f5ff',
            transition: 'transform 0.05s',
          }}
        />
      </div>

      {/* Interact button */}
      <InteractButton />
    </>
  )
}

function InteractButton() {
  const setPanel = useStore(s => s.setActivePanel)
  const nearbyZone = useStore(s => s.nearbyZone)

  const handleTap = () => {
    if (nearbyZone) setPanel(nearbyZone.id)
  }

  return (
    <div
      onTouchEnd={handleTap}
      className="fixed bottom-8 right-40 z-30 rounded-full flex items-center justify-center select-none"
      style={{
        width: 56,
        height: 56,
        background: nearbyZone ? 'rgba(0,245,255,0.2)' : 'rgba(0,245,255,0.06)',
        border: `2px solid ${nearbyZone ? '#00f5ff' : '#00f5ff33'}`,
        touchAction: 'none',
        transition: 'all 0.2s',
      }}
    >
      <span className="font-mono text-xs font-bold" style={{ color: nearbyZone ? '#00f5ff' : '#2a5a8a' }}>
        E
      </span>
    </div>
  )
}
