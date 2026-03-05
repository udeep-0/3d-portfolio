import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function PhoneBooth({ position = [10, 0, 3] }) {
  const ringRef = useRef()
  const t = useRef(0)
  const ringing = useRef(false)
  const nextRing = useRef(2)

  useFrame((_, delta) => {
    t.current += delta
    if (t.current > nextRing.current) {
      ringing.current = true
      nextRing.current = t.current + 3 + Math.random() * 2
    }
    if (ringing.current && ringRef.current) {
      // Shake animation
      ringRef.current.rotation.z = Math.sin(t.current * 30) * 0.05
      if (t.current > nextRing.current - 2.5) {
        ringing.current = false
        ringRef.current.rotation.z = 0
      }
    }
  })

  return (
    <group position={position} ref={ringRef}>
      {/* Base */}
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <boxGeometry args={[1.5, 0.2, 1.5]} />
        <meshLambertMaterial color="#1a3a1a" />
      </mesh>

      {/* Main booth body */}
      <mesh position={[0, 1.3, 0]} castShadow>
        <boxGeometry args={[1.3, 2.4, 1.3]} />
        <meshLambertMaterial color="#1a6a1a" />
      </mesh>

      {/* Glass panels (front, sides) */}
      <mesh position={[0, 1.1, 0.66]}>
        <boxGeometry args={[1.0, 1.6, 0.04]} />
        <meshLambertMaterial color="#aaddaa" transparent opacity={0.3} />
      </mesh>
      <mesh position={[0.66, 1.1, 0]}>
        <boxGeometry args={[0.04, 1.6, 1.0]} />
        <meshLambertMaterial color="#aaddaa" transparent opacity={0.3} />
      </mesh>
      <mesh position={[-0.66, 1.1, 0]}>
        <boxGeometry args={[0.04, 1.6, 1.0]} />
        <meshLambertMaterial color="#aaddaa" transparent opacity={0.3} />
      </mesh>

      {/* Roof */}
      <mesh position={[0, 2.6, 0]} castShadow>
        <boxGeometry args={[1.5, 0.2, 1.5]} />
        <meshLambertMaterial color="#0a4a0a" />
      </mesh>

      {/* Phone handset */}
      <mesh position={[-0.25, 1.4, 0.6]} rotation={[0.3, 0, -0.3]}>
        <capsuleGeometry args={[0.05, 0.25, 4, 8]} />
        <meshLambertMaterial color="#111" />
      </mesh>

      {/* Coin slot box */}
      <mesh position={[0.15, 1.6, 0.63]}>
        <boxGeometry args={[0.25, 0.18, 0.04]} />
        <meshLambertMaterial color="#333" />
      </mesh>

      {/* Number pad */}
      <mesh position={[0.05, 1.2, 0.64]}>
        <boxGeometry args={[0.3, 0.3, 0.03]} />
        <meshLambertMaterial color="#222" />
      </mesh>

      {/* Interior light */}
      <pointLight position={[0, 2.0, 0]} color="#88ffaa" intensity={0.7} distance={2.5} decay={2} />

      {/* Top beacon light */}
      <mesh position={[0, 2.8, 0]}>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshStandardMaterial color="#ff4466" emissive="#ff2244" emissiveIntensity={1} />
      </mesh>
      <pointLight position={[0, 2.9, 0]} color="#ff4466" intensity={0.8} distance={4} decay={2} />
    </group>
  )
}
