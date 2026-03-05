import { useMemo } from 'react'
import useStore from '../store/useStore'

const MAP_SIZE = 130
const ISLAND_R = 19
const SCALE = MAP_SIZE / (ISLAND_R * 2 + 4)

const ZONES = [
  { id: 'about', x: -8, z: -6, color: '#00f5ff' },
  { id: 'projects', x: 9, z: -7, color: '#00ff9d' },
  { id: 'skills', x: -5, z: 9, color: '#b14aed' },
  { id: 'resume', x: 5, z: 8, color: '#ffb800' },
  { id: 'contact', x: 10, z: 3, color: '#ff4466' },
  { id: 'game', x: 6, z: -13, color: '#7c6dff' },
]

function worldToMap(wx, wz) {
  const cx = MAP_SIZE / 2 + wx * SCALE
  const cy = MAP_SIZE / 2 + wz * SCALE
  return { cx, cy }
}

export default function Minimap() {
  const { x: px, z: pz } = useStore(s => s.playerPos)
  const playerYaw = useStore(s => s.playerYaw)
  const nearbyZone = useStore(s => s.nearbyZone)

  const playerMapPos = useMemo(() => worldToMap(px, pz), [px, pz])

  return (
    <div className="hidden md:block fixed bottom-5 right-5 z-30">
      <div className="map-card">
        <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-slate-500 mb-2 text-center">Island Map</p>
        <div className="relative rounded-lg overflow-hidden" style={{ width: MAP_SIZE, height: MAP_SIZE }}>
          <svg width={MAP_SIZE} height={MAP_SIZE} style={{ position: 'absolute', inset: 0 }}>
            <defs>
              <radialGradient id="islandGradient" cx="50%" cy="45%" r="60%">
                <stop offset="0%" stopColor="#315a2a" />
                <stop offset="70%" stopColor="#213d1c" />
                <stop offset="100%" stopColor="#162d12" />
              </radialGradient>
            </defs>

            <rect width={MAP_SIZE} height={MAP_SIZE} fill="#07121f" />
            <circle cx={MAP_SIZE / 2} cy={MAP_SIZE / 2} r={ISLAND_R * SCALE} fill="url(#islandGradient)" />
            <circle cx={MAP_SIZE / 2} cy={MAP_SIZE / 2} r={ISLAND_R * SCALE} fill="none" stroke="#9f7a44" strokeWidth={1.5} />

            {ZONES.map(zone => {
              const { cx, cy } = worldToMap(zone.x, zone.z)
              const isNear = nearbyZone?.id === zone.id
              return (
                <g key={zone.id}>
                  {isNear && <circle cx={cx} cy={cy} r={8} fill={zone.color} opacity={0.26} />}
                  <circle cx={cx} cy={cy} r={isNear ? 3.5 : 2.7} fill={zone.color} />
                </g>
              )
            })}

            <g transform={`translate(${playerMapPos.cx}, ${playerMapPos.cy})`}>
              <g transform={`rotate(${(-playerYaw * 180) / Math.PI})`}>
                <polygon points="0,-6 -3,4 3,4" fill="#ffffff" opacity={0.92} />
              </g>
              <circle cx={0} cy={0} r={3} fill="#5be8ff" />
            </g>
          </svg>
        </div>

        <div className="font-mono text-[10px] mt-2 text-center text-slate-400">
          {nearbyZone ? `${nearbyZone.label} nearby` : 'Move near a zone to interact'}
        </div>
      </div>
    </div>
  )
}
