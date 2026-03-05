import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function Cabin({ position = [-8, 0, -6] }) {
  const smokeRef = useRef()
  const t = useRef(0)

  useFrame((_, delta) => {
    t.current += delta
    if (smokeRef.current) {
      smokeRef.current.position.y = 5.2 + Math.sin(t.current * 0.8) * 0.3
      smokeRef.current.material.opacity = 0.3 + Math.sin(t.current * 1.5) * 0.1
    }
  })

  return (
    <group position={position}>
      {/* Foundation */}
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <boxGeometry args={[4.5, 0.2, 4]} />
        <meshLambertMaterial color="#5a4a3a" />
      </mesh>

      {/* Main walls */}
      <mesh position={[0, 1.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[4, 2.2, 3.5]} />
        <meshLambertMaterial color="#7a5a3a" />
      </mesh>

      {/* Roof (triangular prism) */}
      <mesh position={[0, 2.6, 0]} castShadow>
        <cylinderGeometry args={[0, 2.8, 1.5, 4]} />
        <meshLambertMaterial color="#3a2a1a" />
      </mesh>

      {/* Door */}
      <mesh position={[0, 0.7, 1.76]} castShadow>
        <boxGeometry args={[0.8, 1.4, 0.05]} />
        <meshLambertMaterial color="#4a3020" />
      </mesh>

      {/* Door handle */}
      <mesh position={[0.28, 0.7, 1.82]}>
        <sphereGeometry args={[0.06, 6, 6]} />
        <meshLambertMaterial color="#c89a40" />
      </mesh>

      {/* Windows */}
      <mesh position={[-1.4, 1.3, 1.76]}>
        <boxGeometry args={[0.7, 0.6, 0.05]} />
        <meshLambertMaterial color="#80c0ff" transparent opacity={0.6} />
      </mesh>
      <mesh position={[1.4, 1.3, 1.76]}>
        <boxGeometry args={[0.7, 0.6, 0.05]} />
        <meshLambertMaterial color="#80c0ff" transparent opacity={0.6} />
      </mesh>
      {/* Window glow */}
      <pointLight position={[0, 1.3, 1.6]} color="#ffdd88" intensity={0.6} distance={3} decay={2} />

      {/* Chimney */}
      <mesh position={[1.2, 3.0, -0.5]} castShadow>
        <boxGeometry args={[0.4, 1.5, 0.4]} />
        <meshLambertMaterial color="#6a4a3a" />
      </mesh>

      {/* Smoke */}
      <mesh ref={smokeRef} position={[1.2, 4.8, -0.5]}>
        <sphereGeometry args={[0.25, 6, 6]} />
        <meshLambertMaterial color="#888888" transparent opacity={0.3} />
      </mesh>

      {/* Porch step */}
      <mesh position={[0, 0.08, 2.1]} receiveShadow>
        <boxGeometry args={[1.4, 0.16, 0.5]} />
        <meshLambertMaterial color="#8a7060" />
      </mesh>

      {/* Lantern on porch */}
      <mesh position={[0.9, 1.4, 1.9]}>
        <boxGeometry args={[0.15, 0.22, 0.15]} />
        <meshLambertMaterial color="#c89a40" />
      </mesh>
      <pointLight position={[0.9, 1.3, 1.9]} color="#ffaa44" intensity={0.8} distance={2.5} decay={2} />

      {/* Zone label plaque */}
      <mesh position={[0, 0.4, 2.0]} rotation={[0.3, 0, 0]}>
        <boxGeometry args={[1.5, 0.35, 0.05]} />
        <meshLambertMaterial color="#2a1a0a" />
      </mesh>
    </group>
  )
}
