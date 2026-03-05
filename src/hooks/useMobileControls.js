import { useEffect, useRef } from 'react'

export function useMobileJoystick(containerRef) {
  const state = useRef({ x: 0, y: 0, active: false, touchId: null, startX: 0, startY: 0 })

  useEffect(() => {
    const el = containerRef?.current
    if (!el) return

    const onStart = (e) => {
      e.preventDefault()
      const t = e.changedTouches[0]
      const rect = el.getBoundingClientRect()
      state.current = {
        active: true,
        touchId: t.identifier,
        startX: rect.left + rect.width / 2,
        startY: rect.top + rect.height / 2,
        x: 0,
        y: 0,
      }
    }
    const onMove = (e) => {
      if (!state.current.active) return
      const t = [...e.changedTouches].find(t => t.identifier === state.current.touchId)
      if (!t) return
      const dx = (t.clientX - state.current.startX) / 40
      const dy = (t.clientY - state.current.startY) / 40
      const mag = Math.sqrt(dx * dx + dy * dy)
      const norm = mag > 1 ? 1 / mag : 1
      state.current.x = dx * norm
      state.current.y = dy * norm
    }
    const onEnd = (e) => {
      const t = [...e.changedTouches].find(t => t.identifier === state.current.touchId)
      if (!t) return
      state.current.active = false
      state.current.x = 0
      state.current.y = 0
    }

    el.addEventListener('touchstart', onStart, { passive: false })
    window.addEventListener('touchmove', onMove, { passive: true })
    window.addEventListener('touchend', onEnd)
    return () => {
      el.removeEventListener('touchstart', onStart)
      window.removeEventListener('touchmove', onMove)
      window.removeEventListener('touchend', onEnd)
    }
  }, [containerRef])

  return state
}
