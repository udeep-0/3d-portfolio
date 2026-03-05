import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Sky, Stars } from '@react-three/drei'
import * as THREE from 'three'
import Island from './Island'
import Player from './Player'
import Cabin from './structures/Cabin'
import ComputerLab from './structures/ComputerLab'
import SkillGarden from './structures/SkillGarden'
import Billboard from './structures/Billboard'
import PhoneBooth from './structures/PhoneBooth'
import ArcadeZone from './structures/ArcadeZone'

function WorldLighting() {
  return (
    <>
      {/* Ambient */}
      <ambientLight intensity={0.4} color="#224466" />

      {/* Main sun/moon directional */}
      <directionalLight
        position={[15, 20, 10]}
        intensity={1.2}
        color="#88bbff"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={80}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
      />

      {/* Fill light from below (bounce) */}
      <directionalLight position={[-10, -5, -10]} intensity={0.15} color="#004488" />

      {/* Hemisphere sky/ground */}
      <hemisphereLight skyColor="#334466" groundColor="#1a3a1a" intensity={0.5} />
    </>
  )
}

function WorldSky() {
  return (
    <>
      <Sky
        sunPosition={[100, 20, 100]}
        turbidity={10}
        rayleigh={0.5}
        mieCoefficient={0.005}
        mieDirectionalG={0.8}
        inclination={0.48}
        azimuth={0.25}
      />
      <Stars radius={80} depth={50} count={3000} factor={4} saturation={0} fade speed={0.5} />
      {/* Ground fog */}
      <fog attach="fog" args={['#050d1a', 35, 90]} />
    </>
  )
}

export default function World() {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 9, 12], fov: 60, near: 0.1, far: 200 }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 0.8,
      }}
      style={{ position: 'fixed', inset: 0 }}
    >
      <WorldSky />
      <WorldLighting />

      <Suspense fallback={null}>
        {/* Island terrain */}
        <Island />

        {/* Structures */}
        <Cabin />
        <ComputerLab />
        <SkillGarden />
        <Billboard />
        <PhoneBooth />
        <ArcadeZone />

        {/* Player */}
        <Player />
      </Suspense>
    </Canvas>
  )
}
