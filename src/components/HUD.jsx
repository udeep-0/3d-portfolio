import { motion, AnimatePresence } from 'framer-motion'
import useStore from '../store/useStore'

export default function HUD() {
  const nearbyZone = useStore(s => s.nearbyZone)
  const activePanel = useStore(s => s.activePanel)

  if (activePanel) return null

  return (
    <>
      <AnimatePresence>
        {nearbyZone && (
          <motion.div
            key={nearbyZone.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30"
          >
            <div className="nearby-chip">
              <p className="font-display text-xs text-cyan-300 tracking-wide">{nearbyZone.label}</p>
              <p className="font-mono text-[11px] text-slate-400 mt-1">
                Press <span className="text-cyan-300">E</span> or <span className="text-cyan-300">Space</span> to open details
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="hidden md:block fixed top-4 right-4 z-30">
        <ControlLegend />
      </div>
    </>
  )
}

function ControlLegend() {
  const { x, z } = useStore(s => s.playerPos)

  return (
    <div className="hud-card">
      <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-slate-500">Navigation</p>
      <p className="font-mono text-xs text-slate-300 mt-2">WASD Move | Shift Sprint | Drag Camera</p>
      <p className="font-mono text-[11px] text-slate-500 mt-2">x:{x.toFixed(1)} z:{z.toFixed(1)}</p>
    </div>
  )
}
