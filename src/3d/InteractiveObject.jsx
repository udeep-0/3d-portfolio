import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html, Billboard as DreiBoard } from '@react-three/drei'
import * as THREE from 'three'

/**
 * InteractiveObject — wraps any 3D content with an interaction zone.
 * Shows a floating label when the player is nearby.
 *
 * Props:
 *   position   — [x, y, z]
 *   label      — string shown above object
 *   icon       — emoji or short string
 *   color      — hex accent color
 *   isNear     — boolean (player proximity detected externally)
 *   children   — 3D mesh content
 */
export default function InteractiveObject({
  position = [0, 0, 0],
  label = 'Interact',
  icon = '🔷',
  color = '#00f5ff',
  isNear = false,
  children,
}) {
  const glowRef = useRef()
  const ringRef = useRef()
  const t = useRef(0)

  useFrame((_, delta) => {
    t.current += delta
    if (glowRef.current) {
      glowRef.current.intensity = isNear
        ? 1.5 + Math.sin(t.current * 3) * 0.5
        : 0.3 + Math.sin(t.current * 1.5) * 0.1
    }
    if (ringRef.current) {
      ringRef.current.rotation.y += delta * (isNear ? 1.5 : 0.5)
      const s = isNear ? 1 + Math.sin(t.current * 4) * 0.05 : 1
      ringRef.current.scale.setScalar(s)
    }
  })

  return (
    <group position={position}>
      {/* Point light glow */}
      <pointLight ref={glowRef} color={color} intensity={0.3} distance={6} decay={2} />

      {/* Floating ring indicator */}
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <ringGeometry args={[1.1, 1.3, 32]} />
        <meshBasicMaterial color={color} transparent opacity={isNear ? 0.6 : 0.2} side={THREE.DoubleSide} />
      </mesh>

      {/* Actual 3D object */}
      {children}

      {/* Floating label */}
      {isNear && (
        <DreiBoard follow lockX={false} lockY={false} lockZ={false}>
          <Html
            center
            distanceFactor={8}
            style={{ pointerEvents: 'none', userSelect: 'none' }}
          >
            <div style={{
              fontFamily: 'Orbitron, monospace',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.1em',
              color,
              textShadow: `0 0 12px ${color}aa`,
              background: 'rgba(5, 13, 26, 0.85)',
              border: `1px solid ${color}66`,
              borderRadius: '4px',
              padding: '4px 10px',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}>
              <span>{icon}</span>
              <span>{label}</span>
              <span style={{ opacity: 0.6, fontSize: '9px' }}>[E]</span>
            </div>
          </Html>
        </DreiBoard>
      )}
    </group>
  )
}
