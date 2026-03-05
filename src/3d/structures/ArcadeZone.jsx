import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function ArcadeMachine({ position, color, screenColor }) {
  const screenRef = useRef()
  const t = useRef(Math.random() * 10)
  useFrame((_, delta) => {
    t.current += delta
    if (screenRef.current) {
      screenRef.current.material.emissiveIntensity = 0.6 + Math.sin(t.current * 5) * 0.2
    }
  })
  return (
    <group position={position}>
      {/* Cabinet body */}
      <mesh castShadow>
        <boxGeometry args={[0.7, 1.6, 0.5]} />
        <meshLambertMaterial color={color} />
      </mesh>
      {/* Screen */}
      <mesh position={[0, 0.35, 0.27]} ref={screenRef}>
        <boxGeometry args={[0.5, 0.38, 0.02]} />
        <meshStandardMaterial color="#001820" emissive={screenColor} emissiveIntensity={0.6} />
      </mesh>
      {/* Control panel */}
      <mesh position={[0, -0.1, 0.28]} rotation={[-0.5, 0, 0]}>
        <boxGeometry args={[0.5, 0.25, 0.04]} />
        <meshLambertMaterial color="#1a1a1a" />
      </mesh>
      {/* Joystick */}
      <mesh position={[-0.1, -0.04, 0.42]}>
        <cylinderGeometry args={[0.025, 0.025, 0.15, 6]} />
        <meshLambertMaterial color="#333" />
      </mesh>
      <mesh position={[-0.1, 0.05, 0.42]}>
        <sphereGeometry args={[0.04, 6, 6]} />
        <meshLambertMaterial color="#cc0000" />
      </mesh>
      {/* Buttons */}
      {[0.08, 0.2, 0.28].map((bx, i) => (
        <mesh key={i} position={[bx, -0.04, 0.44]}>
          <cylinderGeometry args={[0.03, 0.03, 0.04, 8]} />
          <meshLambertMaterial color={['#ff2222', '#22ff22', '#2222ff'][i]} />
        </mesh>
      ))}
      {/* Top marquee */}
      <mesh position={[0, 0.88, 0.1]}>
        <boxGeometry args={[0.65, 0.22, 0.4]} />
        <meshStandardMaterial color="#000" emissive={screenColor} emissiveIntensity={0.4} />
      </mesh>
      <pointLight position={[0, 0.7, 0.3]} color={screenColor} intensity={0.5} distance={2} decay={2} />
    </group>
  )
}

export default function ArcadeZone({ position = [6, 0, -13] }) {
  const neonRef = useRef()
  const t = useRef(0)
  useFrame((_, delta) => {
    t.current += delta
    if (neonRef.current) {
      neonRef.current.material.emissiveIntensity = 0.7 + Math.sin(t.current * 3) * 0.3
    }
  })

  return (
    <group position={position}>
      {/* Floor pad */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <planeGeometry args={[8, 6]} />
        <meshLambertMaterial color="#151520" />
      </mesh>

      {/* Neon border tiles */}
      {[[-3.8, 0, 0], [3.8, 0, 0], [0, 0, -2.8], [0, 0, 2.8]].map(([x, y, z], i) => (
        <mesh key={i} position={[x, 0.08, z]}>
          <boxGeometry args={[i < 2 ? 0.15 : 7.5, 0.08, i < 2 ? 5.5 : 0.15]} />
          <meshStandardMaterial color="#000" emissive="#b14aed" emissiveIntensity={0.8} />
        </mesh>
      ))}

      {/* 3 arcade machines */}
      <ArcadeMachine position={[-2.2, 0.8, -1.5]} color="#2a1a3a" screenColor="#b14aed" />
      <ArcadeMachine position={[0, 0.8, -1.5]} color="#1a2a3a" screenColor="#00f5ff" />
      <ArcadeMachine position={[2.2, 0.8, -1.5]} color="#1a3a2a" screenColor="#00ff9d" />

      {/* Neon sign */}
      <group position={[0, 3.2, -1.5]}>
        <mesh ref={neonRef}>
          <boxGeometry args={[3.5, 0.6, 0.05]} />
          <meshStandardMaterial color="#000" emissive="#b14aed" emissiveIntensity={0.7} />
        </mesh>
        <pointLight color="#b14aed" intensity={1.2} distance={6} decay={2} />
      </group>

      {/* Sign post */}
      <mesh position={[0, 1.6, -1.5]}>
        <cylinderGeometry args={[0.04, 0.04, 3, 6]} />
        <meshLambertMaterial color="#333" />
      </mesh>

      {/* Floor grid pattern (neon lines) */}
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh key={`h${i}`} position={[0, 0.015, -2 + i]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[7.8, 0.04]} />
          <meshBasicMaterial color="#330055" transparent opacity={0.6} />
        </mesh>
      ))}
      {Array.from({ length: 9 }).map((_, i) => (
        <mesh key={`v${i}`} position={[-3.5 + i, 0.015, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
          <planeGeometry args={[5.8, 0.04]} />
          <meshBasicMaterial color="#330055" transparent opacity={0.6} />
        </mesh>
      ))}

      {/* Coin on floor */}
      <mesh position={[1.5, 0.05, 1.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.12, 12]} />
        <meshStandardMaterial color="#ffb800" emissive="#ffb800" emissiveIntensity={0.5} />
      </mesh>
    </group>
  )
}
