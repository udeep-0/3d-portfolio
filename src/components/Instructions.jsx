import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useStore from '../store/useStore'

const controls = [
  'WASD or Arrow keys: move',
  'Mouse drag: rotate camera',
  'Shift: sprint',
  'E or Space: open nearest zone',
  'Esc: close current workspace',
]

const zones = ['Cabin / About', 'Computer Lab / Projects', 'Garden / Skills', 'Billboard / Resume', 'Phone Booth / Contact', 'Arcade / Mini Game']

export default function Instructions() {
  const show = useStore(s => s.showInstructions)
  const dismiss = useStore(s => s.dismissInstructions)
  const [expanded, setExpanded] = useState(true)

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="instructions"
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          className="fixed top-4 left-4 z-30 w-[min(360px,calc(100vw-2rem))]"
        >
          <div className="help-card">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-slate-500">Quick Guide</p>
                <p className="font-display text-sm text-cyan-300 mt-1">Explore the island and open zones</p>
              </div>
              <button
                className="panel-close-btn text-xs px-3 py-1.5"
                onClick={() => setExpanded(prev => !prev)}
              >
                {expanded ? 'Hide' : 'Show'}
              </button>
            </div>

            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 space-y-4">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-slate-500 mb-2">Controls</p>
                      <ul className="space-y-1.5 font-mono text-xs text-slate-300">
                        {controls.map(control => <li key={control}>{control}</li>)}
                      </ul>
                    </div>

                    <div>
                      <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-slate-500 mb-2">Zone Map</p>
                      <div className="flex flex-wrap gap-1.5">
                        {zones.map(zone => (
                          <span key={zone} className="tag">{zone}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-4 flex items-center justify-end">
              <button onClick={dismiss} className="btn-pixel px-6 py-2">
                Start
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
