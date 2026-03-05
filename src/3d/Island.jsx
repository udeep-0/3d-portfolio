import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Instance, Instances } from '@react-three/drei'
import * as THREE from 'three'

// Low-poly tree using cones + cylinder
function Tree({ position, scale = 1, color = '#1e7a3a' }) {
  return (
    <group position={position} scale={scale}>
      {/* Trunk */}
      <mesh position={[0, 0.6, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.18, 1.2, 6]} />
        <meshLambertMaterial color="#5c3a1e" />
      </mesh>
      {/* Bottom foliage */}
      <mesh position={[0, 1.6, 0]} castShadow>
        <coneGeometry args={[0.9, 1.4, 6]} />
        <meshLambertMaterial color={color} />
      </mesh>
      {/* Mid foliage */}
      <mesh position={[0, 2.4, 0]} castShadow>
        <coneGeometry args={[0.65, 1.1, 6]} />
        <meshLambertMaterial color={new THREE.Color(color).multiplyScalar(1.15).getStyle()} />
      </mesh>
      {/* Top foliage */}
      <mesh position={[0, 3.1, 0]} castShadow>
        <coneGeometry args={[0.4, 0.9, 6]} />
        <meshLambertMaterial color={new THREE.Color(color).multiplyScalar(1.3).getStyle()} />
      </mesh>
    </group>
  )
}

// Small rock
function Rock({ position, scale = 1 }) {
  const rot = useMemo(() => [Math.random() * 0.5, Math.random() * Math.PI * 2, Math.random() * 0.3], [])
  return (
    <mesh position={position} rotation={rot} scale={scale} castShadow>
      <dodecahedronGeometry args={[0.3, 0]} />
      <meshLambertMaterial color="#607080" />
    </mesh>
  )
}

// Animated water plane
function Water() {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.material.uniforms && null
      // Simple color pulse for water feel
    }
  })
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
      <planeGeometry args={[120, 120, 1, 1]} />
      <meshLambertMaterial color="#0a3060" />
    </mesh>
  )
}

// Animated water shimmer tiles around island
function WaterShimmer() {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.material.opacity = 0.6 + Math.sin(clock.elapsedTime * 1.2) * 0.15
    }
  })
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.3, 0]}>
      <ringGeometry args={[22, 50, 64]} />
      <meshBasicMaterial color="#0d4080" transparent opacity={0.6} side={THREE.DoubleSide} />
    </mesh>
  )
}

// Path tiles connecting zones
function PathTile({ position }) {
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[1.5, 1.5]} />
      <meshLambertMaterial color="#8a7a60" />
    </mesh>
  )
}

export default function Island() {
  // Tree positions placed around the edges, away from interaction zones
  const treeData = useMemo(() => [
    { pos: [-14, 0, -12], s: 1.1, c: '#1e7a3a' },
    { pos: [-16, 0, 0], s: 0.9, c: '#156b30' },
    { pos: [-15, 0, 10], s: 1.2, c: '#1e7a3a' },
    { pos: [-10, 0, 17], s: 0.8, c: '#24903f' },
    { pos: [0, 0, 18], s: 1.0, c: '#1e7a3a' },
    { pos: [10, 0, 16], s: 1.1, c: '#156b30' },
    { pos: [16, 0, 8], s: 0.9, c: '#1e7a3a' },
    { pos: [17, 0, -2], s: 1.2, c: '#24903f' },
    { pos: [14, 0, -12], s: 1.0, c: '#1e7a3a' },
    { pos: [8, 0, -18], s: 0.85, c: '#156b30' },
    { pos: [-4, 0, -19], s: 1.1, c: '#1e7a3a' },
    { pos: [-12, 0, -16], s: 0.9, c: '#24903f' },
    // Inner accent trees
    { pos: [-8, 0, 5], s: 0.7, c: '#2a9e48' },
    { pos: [7, 0, -8], s: 0.75, c: '#1e7a3a' },
  ], [])

  const rockData = useMemo(() => [
    { pos: [-13, 0, 3], s: 1.2 },
    { pos: [12, 0, -5], s: 0.8 },
    { pos: [5, 0, 15], s: 1.0 },
    { pos: [-9, 0, -14], s: 0.9 },
    { pos: [3, 0, -17], s: 1.1 },
  ], [])

  // Simple path from center to each zone
  const pathTiles = useMemo(() => {
    const tiles = []
    // Center to cabin (NW)
    for (let i = 0; i < 6; i++) tiles.push([-i * 1.4, 0.01, -i * 0.8])
    // Center to computer lab (NE)
    for (let i = 0; i < 6; i++) tiles.push([i * 1.3, 0.01, -i * 1.0])
    // Center to skill garden (S)
    for (let i = 0; i < 6; i++) tiles.push([i * 0.3, 0.01, i * 1.6])
    // Center to arcade (E)
    for (let i = 0; i < 5; i++) tiles.push([i * 1.6, 0.01, i * 0.3])
    return tiles
  }, [])

  return (
    <group>
      {/* Deep ocean */}
      <Water />
      <WaterShimmer />

      {/* Main island ground — slightly elevated */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[22, 32]} />
        <meshLambertMaterial color="#3a5c2a" />
      </mesh>

      {/* Sandy beach ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
        <ringGeometry args={[19, 22, 32]} />
        <meshLambertMaterial color="#c8a86e" />
      </mesh>

      {/* Center plaza — stone */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <circleGeometry args={[4, 8]} />
        <meshLambertMaterial color="#4a5560" />
      </mesh>

      {/* Path tiles */}
      {pathTiles.map((p, i) => (
        <PathTile key={i} position={p} />
      ))}

      {/* Trees */}
      {treeData.map((t, i) => (
        <Tree key={i} position={t.pos} scale={t.s} color={t.c} />
      ))}

      {/* Rocks */}
      {rockData.map((r, i) => (
        <Rock key={i} position={r.pos} scale={r.s} />
      ))}

      {/* Island name sign at center */}
      <group position={[0, 0, 2]}>
        <mesh position={[0, 0.8, 0]}>
          <boxGeometry args={[3.5, 0.8, 0.1]} />
          <meshLambertMaterial color="#2a3a4a" />
        </mesh>
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 1.2, 6]} />
          <meshLambertMaterial color="#5c3a1e" />
        </mesh>
      </group>

      {/* Ambient fog-like particles (decorative dots floating) */}
      <FirefliesParticles />
    </group>
  )
}

function FirefliesParticles() {
  const ref = useRef()
  const count = 40
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2
      const r = 3 + Math.random() * 16
      arr[i * 3] = Math.cos(angle) * r
      arr[i * 3 + 1] = 0.5 + Math.random() * 3
      arr[i * 3 + 2] = Math.sin(angle) * r
    }
    return arr
  }, [])

  const speeds = useMemo(() => new Float32Array(count).map(() => Math.random() * Math.PI * 2), [])

  useFrame(({ clock }) => {
    if (!ref.current) return
    const pos = ref.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] = 0.5 + Math.sin(clock.elapsedTime * 0.5 + speeds[i]) * 1.5 + 1
    }
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#aaffcc" size={0.06} transparent opacity={0.7} />
    </points>
  )
}
