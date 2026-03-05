import { useRef, useCallback } from 'react'
import * as THREE from 'three'

/**
 * Detects which interactive zone the player is near.
 * Returns a function to check proximity each frame.
 */
export function useInteraction() {
  const zones = useRef([])

  const registerZone = useCallback((id, position, radius, onEnter) => {
    zones.current = zones.current.filter(z => z.id !== id)
    zones.current.push({ id, position: new THREE.Vector3(...position), radius, onEnter })
  }, [])

  const checkProximity = useCallback((playerPos) => {
    const pv = new THREE.Vector3(playerPos.x, 0, playerPos.z)
    for (const zone of zones.current) {
      const zv = new THREE.Vector3(zone.position.x, 0, zone.position.z)
      if (pv.distanceTo(zv) < zone.radius) return zone
    }
    return null
  }, [])

  return { registerZone, checkProximity }
}
