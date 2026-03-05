import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function GlowCrystal({ position, color, height = 1, speed = 1 }) {
  const ref = useRef()
  const offset = useMemo(() => Math.random() * Math.PI * 2, [])
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * speed + offset) * 0.15
      ref.current.material.emissiveIntensity = 0.5 + Math.sin(clock.elapsedTime * 2 + offset) * 0.3
    }
  })
  return (
    <mesh ref={ref} position={position} castShadow>
      <octahedronGeometry args={[height * 0.3, 0]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
    </mesh>
  )
}

function SkillOrb({ position, color, label }) {
  const ref = useRef()
  const offset = useMemo(() => Math.random() * Math.PI * 2, [])
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y += 0.02
      ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * 1.5 + offset) * 0.1
    }
  })
  return (
    <mesh ref={ref} position={position} castShadow>
      <icosahedronGeometry args={[0.22, 0]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.4}
        wireframe={false}
      />
    </mesh>
  )
}

export default function SkillGarden({ position = [-5, 0, 9] }) {
  const centerTreeRef = useRef()
  useFrame(({ clock }) => {
    if (centerTreeRef.current) {
      centerTreeRef.current.rotation.y = clock.elapsedTime * 0.3
    }
  })

  return (
    <group position={position}>
      {/* Garden circle floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
        <circleGeometry args={[4.5, 16]} />
        <meshLambertMaterial color="#1a3a1a" />
      </mesh>

      {/* Garden border stones */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2
        const r = 4.2
        return (
          <mesh key={i} position={[Math.cos(angle) * r, 0.15, Math.sin(angle) * r]}>
            <dodecahedronGeometry args={[0.2, 0]} />
            <meshLambertMaterial color="#506070" />
          </mesh>
        )
      })}

      {/* Central glowing tree trunk */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.25, 3, 8]} />
        <meshLambertMaterial color="#2a4a1a" />
      </mesh>

      {/* Rotating crystal at top */}
      <group ref={centerTreeRef} position={[0, 3.2, 0]}>
        <mesh>
          <octahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial color="#00ff9d" emissive="#00ff9d" emissiveIntensity={0.8} transparent opacity={0.85} />
        </mesh>
        <pointLight color="#00ff9d" intensity={1.5} distance={8} decay={2} />
      </group>

      {/* Branch crystals — skills */}
      <GlowCrystal position={[-1.5, 2.2, 0.5]} color="#00f5ff" height={0.9} speed={1.2} />
      <GlowCrystal position={[1.5, 2.0, 0.3]} color="#ffb800" height={0.8} speed={0.9} />
      <GlowCrystal position={[0.5, 1.8, -1.3]} color="#b14aed" height={0.85} speed={1.1} />
      <GlowCrystal position={[-0.8, 2.4, -1.0]} color="#ff4466" height={0.75} speed={1.3} />

      {/* Ground skill orbs */}
      <SkillOrb position={[-2.5, 0.5, 1.5]} color="#00f5ff" label="React" />
      <SkillOrb position={[2.5, 0.5, 1.5]} color="#ffb800" label="Node" />
      <SkillOrb position={[2.5, 0.5, -1.5]} color="#b14aed" label="Three.js" />
      <SkillOrb position={[-2.5, 0.5, -1.5]} color="#00ff9d" label="Python" />
      <SkillOrb position={[0, 0.5, 3]} color="#ff4466" label="Docker" />
      <SkillOrb position={[0, 0.5, -3]} color="#ffb800" label="Go" />

      {/* Bench */}
      <mesh position={[3.2, 0.35, 0]} castShadow>
        <boxGeometry args={[1.5, 0.08, 0.5]} />
        <meshLambertMaterial color="#5c3a1e" />
      </mesh>
      <mesh position={[3.2 - 0.55, 0.2, 0]}>
        <boxGeometry args={[0.08, 0.3, 0.4]} />
        <meshLambertMaterial color="#5c3a1e" />
      </mesh>
      <mesh position={[3.2 + 0.55, 0.2, 0]}>
        <boxGeometry args={[0.08, 0.3, 0.4]} />
        <meshLambertMaterial color="#5c3a1e" />
      </mesh>

      {/* Glowing mushrooms */}
      {[[1.8, 0, 2.5], [-1.8, 0, 2.8], [0.5, 0, -2.8]].map(([x, y, z], i) => (
        <group key={i} position={[x, y, z]}>
          <mesh position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.06, 0.1, 0.4, 6]} />
            <meshLambertMaterial color="#e8d0b0" />
          </mesh>
          <mesh position={[0, 0.5, 0]}>
            <sphereGeometry args={[0.22, 8, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#cc4488" emissive="#ff44aa" emissiveIntensity={0.4} />
          </mesh>
        </group>
      ))}
    </group>
  )
}
