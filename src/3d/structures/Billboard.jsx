import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function Billboard({ position = [5, 0, 8] }) {
  const scanRef = useRef()
  const t = useRef(0)

  useFrame((_, delta) => {
    t.current += delta
    if (scanRef.current) {
      // Scanline sweep animation
      scanRef.current.position.y = 1.0 + ((t.current * 0.8) % 2.5)
      scanRef.current.material.opacity = 0.15 + Math.sin(t.current * 2) * 0.05
    }
  })

  return (
    <group position={position}>
      {/* Post left */}
      <mesh position={[-1.4, 1.5, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.12, 3, 6]} />
        <meshLambertMaterial color="#4a5a6a" />
      </mesh>
      {/* Post right */}
      <mesh position={[1.4, 1.5, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.12, 3, 6]} />
        <meshLambertMaterial color="#4a5a6a" />
      </mesh>

      {/* Billboard board */}
      <mesh position={[0, 2.9, 0]} castShadow>
        <boxGeometry args={[3.2, 2.0, 0.12]} />
        <meshLambertMaterial color="#1a2a3a" />
      </mesh>

      {/* Screen surface */}
      <mesh position={[0, 2.9, 0.07]}>
        <boxGeometry args={[3.0, 1.8, 0.01]} />
        <meshStandardMaterial color="#001020" emissive="#ff8800" emissiveIntensity={0.15} />
      </mesh>

      {/* Animated scanline */}
      <mesh ref={scanRef} position={[0, 1.5, 0.08]}>
        <boxGeometry args={[3.0, 0.08, 0.01]} />
        <meshBasicMaterial color="#ffbb00" transparent opacity={0.15} />
      </mesh>

      {/* Border frame neon */}
      <mesh position={[0, 2.9, 0.09]}>
        <boxGeometry args={[3.1, 1.9, 0.01]} />
        <meshStandardMaterial color="#000" emissive="#ffb800" emissiveIntensity={0.4} wireframe />
      </mesh>

      {/* Billboard lights at top */}
      <pointLight position={[-1.2, 4.05, 0.3]} color="#ffb800" intensity={0.8} distance={4} decay={2} />
      <pointLight position={[1.2, 4.05, 0.3]} color="#ffb800" intensity={0.8} distance={4} decay={2} />

      {/* Light bar at top */}
      <mesh position={[0, 4.05, 0.1]}>
        <boxGeometry args={[3.0, 0.12, 0.1]} />
        <meshStandardMaterial color="#fff" emissive="#ffdd88" emissiveIntensity={0.9} />
      </mesh>

      {/* Ground spotlight */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <circleGeometry args={[1.5, 16]} />
        <meshBasicMaterial color="#442200" transparent opacity={0.3} />
      </mesh>

      {/* Poster content — decorative strips */}
      {[-0.6, 0, 0.6].map((y, i) => (
        <mesh key={i} position={[0, 2.9 + y * 0.5, 0.08]}>
          <boxGeometry args={[2.4, 0.06, 0.01]} />
          <meshStandardMaterial color="#000" emissive="#ffaa00" emissiveIntensity={0.5} />
        </mesh>
      ))}

      {/* "RESUME" letters simulation (boxes) */}
      <mesh position={[0, 3.4, 0.08]}>
        <boxGeometry args={[2.0, 0.3, 0.01]} />
        <meshStandardMaterial color="#000" emissive="#ffcc44" emissiveIntensity={0.7} />
      </mesh>
      <mesh position={[0, 3.0, 0.08]}>
        <boxGeometry args={[2.4, 0.12, 0.01]} />
        <meshStandardMaterial color="#000" emissive="#ff8800" emissiveIntensity={0.5} />
      </mesh>
    </group>
  )
}
