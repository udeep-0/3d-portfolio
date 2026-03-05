import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function ComputerLab({ position = [9, 0, -7] }) {
  const screenRef = useRef()
  const screen2Ref = useRef()
  const t = useRef(0)

  useFrame((_, delta) => {
    t.current += delta
    const flicker = 0.85 + Math.sin(t.current * 8) * 0.05 + (Math.random() < 0.01 ? 0.4 : 0)
    if (screenRef.current) screenRef.current.material.emissiveIntensity = flicker
    if (screen2Ref.current) screen2Ref.current.material.emissiveIntensity = flicker * 0.9
  })

  return (
    <group position={position}>
      {/* Foundation */}
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <boxGeometry args={[5, 0.2, 4.5]} />
        <meshLambertMaterial color="#303a40" />
      </mesh>

      {/* Walls — glass/metal look */}
      <mesh position={[0, 1.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.5, 2.4, 4]} />
        <meshLambertMaterial color="#2a3440" />
      </mesh>

      {/* Roof (flat with slight overhang) */}
      <mesh position={[0, 2.55, 0]} castShadow>
        <boxGeometry args={[5, 0.2, 4.8]} />
        <meshLambertMaterial color="#1a2530" />
      </mesh>

      {/* Glass front wall */}
      <mesh position={[0, 1.3, 2.05]}>
        <boxGeometry args={[4.5, 2.4, 0.06]} />
        <meshLambertMaterial color="#4080c0" transparent opacity={0.25} />
      </mesh>

      {/* Monitor 1 */}
      <group position={[-1.2, 1.1, 0.8]}>
        <mesh castShadow>
          <boxGeometry args={[1.2, 0.8, 0.08]} />
          <meshLambertMaterial color="#111820" />
        </mesh>
        <mesh ref={screenRef} position={[0, 0, 0.05]}>
          <boxGeometry args={[1.1, 0.7, 0.02]} />
          <meshStandardMaterial
            color="#001833"
            emissive="#00aaff"
            emissiveIntensity={0.85}
          />
        </mesh>
        {/* Monitor stand */}
        <mesh position={[0, -0.55, 0]}>
          <cylinderGeometry args={[0.06, 0.1, 0.5, 6]} />
          <meshLambertMaterial color="#222" />
        </mesh>
      </group>

      {/* Monitor 2 */}
      <group position={[1.2, 1.1, 0.8]}>
        <mesh castShadow>
          <boxGeometry args={[1.2, 0.8, 0.08]} />
          <meshLambertMaterial color="#111820" />
        </mesh>
        <mesh ref={screen2Ref} position={[0, 0, 0.05]}>
          <boxGeometry args={[1.1, 0.7, 0.02]} />
          <meshStandardMaterial
            color="#001833"
            emissive="#00ff9d"
            emissiveIntensity={0.7}
          />
        </mesh>
        <mesh position={[0, -0.55, 0]}>
          <cylinderGeometry args={[0.06, 0.1, 0.5, 6]} />
          <meshLambertMaterial color="#222" />
        </mesh>
      </group>

      {/* Desk */}
      <mesh position={[0, 0.55, 0.8]} castShadow>
        <boxGeometry args={[3.8, 0.08, 1.0]} />
        <meshLambertMaterial color="#3a2a1a" />
      </mesh>
      <mesh position={[-1.85, 0.3, 0.8]}>
        <boxGeometry args={[0.06, 0.5, 0.9]} />
        <meshLambertMaterial color="#3a2a1a" />
      </mesh>
      <mesh position={[1.85, 0.3, 0.8]}>
        <boxGeometry args={[0.06, 0.5, 0.9]} />
        <meshLambertMaterial color="#3a2a1a" />
      </mesh>

      {/* LED strip under desk */}
      <pointLight position={[0, 0.5, 1.0]} color="#00aaff" intensity={0.6} distance={3} decay={2} />

      {/* Door opening */}
      <mesh position={[-1.8, 0.9, 2.05]}>
        <boxGeometry args={[1.0, 1.8, 0.1]} />
        <meshLambertMaterial color="#1a2530" />
      </mesh>

      {/* Ceiling light bar */}
      <mesh position={[0, 2.45, 0]}>
        <boxGeometry args={[3.0, 0.06, 0.2]} />
        <meshStandardMaterial color="#ffffff" emissive="#88ccff" emissiveIntensity={0.6} />
      </mesh>
      <pointLight position={[0, 2.3, 0]} color="#88ccff" intensity={1.2} distance={5} decay={2} />

      {/* Antenna/satellite dish on roof */}
      <mesh position={[1.5, 2.75, -0.5]}>
        <cylinderGeometry args={[0.04, 0.04, 0.5, 4]} />
        <meshLambertMaterial color="#888" />
      </mesh>
      <mesh position={[1.5, 3.05, -0.35]} rotation={[0.4, 0, 0]}>
        <circleGeometry args={[0.2, 8]} />
        <meshLambertMaterial color="#aaa" />
      </mesh>
    </group>
  )
}
