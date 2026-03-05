import { useEffect, useRef } from 'react'

/**
 * Tracks keyboard state for player movement.
 * Returns a ref object with live key state.
 */
export function usePlayerControls() {
  const keys = useRef({
    forward: false,
    backward: false,
    left: false,
    right: false,
    run: false,
  })

  useEffect(() => {
    const handleDown = (e) => {
      // Don't capture keys when typing in input fields
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return
      switch (e.code) {
        case 'KeyW': case 'ArrowUp':    keys.current.forward  = true; break
        case 'KeyS': case 'ArrowDown':  keys.current.backward = true; break
        case 'KeyA': case 'ArrowLeft':  keys.current.left     = true; break
        case 'KeyD': case 'ArrowRight': keys.current.right    = true; break
        case 'ShiftLeft': case 'ShiftRight': keys.current.run = true; break
      }
    }
    const handleUp = (e) => {
      switch (e.code) {
        case 'KeyW': case 'ArrowUp':    keys.current.forward  = false; break
        case 'KeyS': case 'ArrowDown':  keys.current.backward = false; break
        case 'KeyA': case 'ArrowLeft':  keys.current.left     = false; break
        case 'KeyD': case 'ArrowRight': keys.current.right    = false; break
        case 'ShiftLeft': case 'ShiftRight': keys.current.run = false; break
      }
    }
    window.addEventListener('keydown', handleDown)
    window.addEventListener('keyup', handleUp)
    return () => {
      window.removeEventListener('keydown', handleDown)
      window.removeEventListener('keyup', handleUp)
    }
  }, [])

  return keys
}

/**
 * Camera yaw (horizontal rotation) controlled by mouse drag.
 */
export function useCameraYaw() {
  const yaw = useRef(0)
  const dragging = useRef(false)
  const lastX = useRef(0)

  useEffect(() => {
    const onDown = (e) => {
      // Only rotate on right-click or middle-click drag, OR if no panel is open
      if (e.button === 0 || e.button === 2) {
        dragging.current = true
        lastX.current = e.clientX
      }
    }
    const onMove = (e) => {
      if (!dragging.current) return
      const delta = e.clientX - lastX.current
      yaw.current -= delta * 0.008
      lastX.current = e.clientX
    }
    const onUp = () => { dragging.current = false }

    // Touch support
    const onTouchStart = (e) => {
      dragging.current = true
      lastX.current = e.touches[0].clientX
    }
    const onTouchMove = (e) => {
      if (!dragging.current) return
      const delta = e.touches[0].clientX - lastX.current
      yaw.current -= delta * 0.01
      lastX.current = e.touches[0].clientX
    }
    const onTouchEnd = () => { dragging.current = false }

    window.addEventListener('mousedown', onDown)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('touchend', onTouchEnd)
    return () => {
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onTouchEnd)
    }
  }, [])

  return yaw
}
