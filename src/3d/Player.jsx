import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { usePlayerControls, useCameraYaw } from '../hooks/usePlayerControls'
import useStore from '../store/useStore'

const WALK_SPEED = 5
const RUN_SPEED = 9
const ISLAND_RADIUS = 19
const CAMERA_HEIGHT = 9
const CAMERA_DISTANCE = 12
const CAMERA_PITCH = -0.55 // radians down

// Zone positions for proximity detection
const ZONES = [
  { id: 'about',    pos: new THREE.Vector3(-8, 0, -6),    radius: 4.5, label: '🏠 About Me' },
  { id: 'projects', pos: new THREE.Vector3(9, 0, -7),     radius: 4.5, label: '💻 Projects' },
  { id: 'skills',   pos: new THREE.Vector3(-5, 0, 9),     radius: 4.5, label: '🌱 Skills' },
  { id: 'resume',   pos: new THREE.Vector3(5, 0, 8),      radius: 4.0, label: '📄 Resume' },
  { id: 'contact',  pos: new THREE.Vector3(10, 0, 3),     radius: 4.0, label: '📞 Contact' },
  { id: 'game',     pos: new THREE.Vector3(6, 0, -13),    radius: 5.0, label: '🎮 Arcade' },
]

export default function Player() {
  const { camera } = useThree()
  const keys = usePlayerControls()
  const yaw = useCameraYaw()

  const playerPos = useRef(new THREE.Vector3(0, 0, 0))
  const playerMesh = useRef()
  const bodyRef = useRef()
  const legLRef = useRef()
  const legRRef = useRef()
  const armLRef = useRef()
  const armRRef = useRef()
  const walkCycle = useRef(0)

  const setPos = useStore(s => s.setPlayerPos)
  const setNearby = useStore(s => s.setNearbyZone)
  const setYaw = useStore(s => s.setPlayerYaw)
  const activePanel = useStore(s => s.activePanel)
  const setPanel = useStore(s => s.setActivePanel)
  const mobileMove = useStore(s => s.mobileMove)

  // Key E to interact
  useEffect(() => {
    const onKey = (e) => {
      if (e.code === 'KeyE' || e.code === 'Space') {
        // Find closest zone
        const pv = new THREE.Vector3(playerPos.current.x, 0, playerPos.current.z)
        for (const z of ZONES) {
          const zv = new THREE.Vector3(z.pos.x, 0, z.pos.z)
          if (pv.distanceTo(zv) < z.radius) {
            setPanel(z.id)
            break
          }
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setPanel])

  useFrame((_, delta) => {
    if (activePanel) return // Don't move while panel is open

    const speed = keys.current.run ? RUN_SPEED : WALK_SPEED

    // Direction based on camera yaw
    const sinY = Math.sin(yaw.current)
    const cosY = Math.cos(yaw.current)
    const forward = new THREE.Vector3(-sinY, 0, -cosY)
    const right = new THREE.Vector3(cosY, 0, -sinY)

    let move = new THREE.Vector3()
    const kb = keys.current

    // Mobile joystick
    const mx = mobileMove.x
    const my = mobileMove.y

    if (kb.forward  || my < -0.2) move.addScaledVector(forward, 1)
    if (kb.backward || my >  0.2) move.addScaledVector(forward, -1)
    if (kb.right    || mx >  0.2) move.addScaledVector(right, 1)
    if (kb.left     || mx < -0.2) move.addScaledVector(right, -1)

    const isMoving = move.lengthSq() > 0.01

    if (isMoving) {
      move.normalize().multiplyScalar(speed * delta)
      playerPos.current.add(move)

      // Clamp inside island
      const xz = new THREE.Vector2(playerPos.current.x, playerPos.current.z)
      if (xz.length() > ISLAND_RADIUS) {
        xz.normalize().multiplyScalar(ISLAND_RADIUS)
        playerPos.current.x = xz.x
        playerPos.current.z = xz.y
      }

      // Face direction of travel
      if (playerMesh.current) {
        playerMesh.current.rotation.y = Math.atan2(move.x, move.z)
      }

      // Walk cycle animation
      walkCycle.current += delta * (speed === RUN_SPEED ? 14 : 9)
      const swing = Math.sin(walkCycle.current) * 0.5
      if (legLRef.current) legLRef.current.rotation.x = swing
      if (legRRef.current) legRRef.current.rotation.x = -swing
      if (armLRef.current) armLRef.current.rotation.x = -swing * 0.6
      if (armRRef.current) armRRef.current.rotation.x = swing * 0.6
    } else {
      // Idle breathing
      const breathe = Math.sin(Date.now() * 0.001) * 0.01
      if (bodyRef.current) bodyRef.current.position.y = 0.65 + breathe
    }

    // Update mesh position
    if (playerMesh.current) {
      playerMesh.current.position.copy(playerPos.current)
    }

    // Camera follow
    const camX = playerPos.current.x + Math.sin(yaw.current) * CAMERA_DISTANCE
    const camZ = playerPos.current.z + Math.cos(yaw.current) * CAMERA_DISTANCE
    camera.position.lerp(
      new THREE.Vector3(camX, playerPos.current.y + CAMERA_HEIGHT, camZ),
      0.08
    )
    camera.lookAt(
      playerPos.current.x,
      playerPos.current.y + 1,
      playerPos.current.z
    )

    // Update store
    setPos(playerPos.current.x, playerPos.current.z)
    setYaw(yaw.current)

    // Proximity detection
    const pv2 = new THREE.Vector3(playerPos.current.x, 0, playerPos.current.z)
    let found = null
    for (const z of ZONES) {
      const zv = new THREE.Vector3(z.pos.x, 0, z.pos.z)
      if (pv2.distanceTo(zv) < z.radius) { found = z; break }
    }
    setNearby(found)
  })

  return (
    <group ref={playerMesh}>
      {/* Head */}
      <mesh position={[0, 1.55, 0]} castShadow>
        <boxGeometry args={[0.35, 0.35, 0.35]} />
        <meshLambertMaterial color="#f0c890" />
      </mesh>
      {/* Eyes */}
      <mesh position={[-0.085, 1.62, 0.18]}>
        <boxGeometry args={[0.06, 0.06, 0.02]} />
        <meshLambertMaterial color="#1a1a2a" />
      </mesh>
      <mesh position={[0.085, 1.62, 0.18]}>
        <boxGeometry args={[0.06, 0.06, 0.02]} />
        <meshLambertMaterial color="#1a1a2a" />
      </mesh>
      {/* Hair */}
      <mesh position={[0, 1.76, -0.02]}>
        <boxGeometry args={[0.37, 0.12, 0.38]} />
        <meshLambertMaterial color="#2a1a0a" />
      </mesh>

      {/* Body */}
      <mesh ref={bodyRef} position={[0, 0.95, 0]} castShadow>
        <boxGeometry args={[0.42, 0.52, 0.28]} />
        <meshLambertMaterial color="#1a6aff" /> {/* Blue shirt */}
      </mesh>

      {/* Left arm */}
      <mesh ref={armLRef} position={[-0.28, 0.95, 0]} castShadow>
        <boxGeometry args={[0.14, 0.46, 0.2]} />
        <meshLambertMaterial color="#1a6aff" />
      </mesh>
      {/* Right arm */}
      <mesh ref={armRRef} position={[0.28, 0.95, 0]} castShadow>
        <boxGeometry args={[0.14, 0.46, 0.2]} />
        <meshLambertMaterial color="#1a6aff" />
      </mesh>

      {/* Left leg */}
      <mesh ref={legLRef} position={[-0.12, 0.44, 0]} castShadow>
        <boxGeometry args={[0.16, 0.46, 0.2]} />
        <meshLambertMaterial color="#2a2a4a" /> {/* Dark pants */}
      </mesh>
      {/* Right leg */}
      <mesh ref={legRRef} position={[0.12, 0.44, 0]} castShadow>
        <boxGeometry args={[0.16, 0.46, 0.2]} />
        <meshLambertMaterial color="#2a2a4a" />
      </mesh>

      {/* Left foot */}
      <mesh position={[-0.12, 0.2, 0.05]}>
        <boxGeometry args={[0.16, 0.1, 0.25]} />
        <meshLambertMaterial color="#1a1a1a" />
      </mesh>
      {/* Right foot */}
      <mesh position={[0.12, 0.2, 0.05]}>
        <boxGeometry args={[0.16, 0.1, 0.25]} />
        <meshLambertMaterial color="#1a1a1a" />
      </mesh>

      {/* Shadow blob under player */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <circleGeometry args={[0.4, 16]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.25} />
      </mesh>

      {/* Zone indicators (visible rings on ground at each zone) */}
      {ZONES.map(z => (
        <ZoneRing key={z.id} zone={z} playerRef={playerPos} />
      ))}
    </group>
  )
}

function ZoneRing({ zone, playerRef }) {
  const ref = useRef()
  const t = useRef(Math.random() * 10)
  useFrame((_, delta) => {
    t.current += delta
    if (!ref.current) return
    const dist = new THREE.Vector3(playerRef.current.x, 0, playerRef.current.z)
      .distanceTo(new THREE.Vector3(zone.pos.x, 0, zone.pos.z))
    const near = dist < zone.radius
    ref.current.material.opacity = near
      ? 0.3 + Math.sin(t.current * 4) * 0.15
      : 0.08 + Math.sin(t.current * 1.5) * 0.02
    ref.current.rotation.z += delta * (near ? 0.8 : 0.2)
  })

  return (
    <mesh
      ref={ref}
      position={[zone.pos.x - playerRef.current.x, 0.02, zone.pos.z - playerRef.current.z]}
      rotation={[-Math.PI / 2, 0, 0]}
    >
      <ringGeometry args={[zone.radius - 0.3, zone.radius, 32]} />
      <meshBasicMaterial color="#00f5ff" transparent opacity={0.08} side={THREE.DoubleSide} />
    </mesh>
  )
}
