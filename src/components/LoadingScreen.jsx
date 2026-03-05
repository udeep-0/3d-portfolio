import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useProgress } from '@react-three/drei'
import useStore from '../store/useStore'

const BOOT_MESSAGES = [
  'Initializing island renderer...',
  'Loading terrain geometry...',
  'Spawning fireflies...',
  'Booting arcade machines...',
  'Tuning phone booth ringer...',
  'Growing skill crystals...',
  'Brewing cabin coffee...',
  'Calibrating neon signs...',
  'Ready to explore!',
]

export default function LoadingScreen() {
  const { progress, active } = useProgress()
  const setLoaded = useStore(s => s.setLoaded)
  const [msgIndex, setMsgIndex] = useState(0)
  const [done, setDone] = useState(false)
  const [displayProgress, setDisplayProgress] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setMsgIndex(i => Math.min(i + 1, BOOT_MESSAGES.length - 1))
    }, 400)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    // Smooth progress bar
    const target = active ? Math.max(progress, displayProgress) : 100
    const id = setInterval(() => {
      setDisplayProgress(p => {
        const next = p + (target - p) * 0.08
        if (next >= 99.5) { clearInterval(id); return 100 }
        return next
      })
    }, 16)
    return () => clearInterval(id)
  }, [progress, active])

  useEffect(() => {
    if (displayProgress >= 100) {
      const id = setTimeout(() => {
        setDone(true)
        setTimeout(() => setLoaded(), 600)
      }, 600)
      return () => clearTimeout(id)
    }
  }, [displayProgress, setLoaded])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #050d1a 0%, #0a1628 50%, #050d1a 100%)' }}
        >
          {/* Animated background grid */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-px bg-gradient-to-b from-transparent via-cyan-900 to-transparent"
                style={{ left: `${(i / 12) * 100}%`, top: 0, bottom: 0, opacity: 0.15 }}
                animate={{ opacity: [0.05, 0.2, 0.05] }}
                transition={{ duration: 3, delay: i * 0.2, repeat: Infinity }}
              />
            ))}
          </div>

          {/* Island logo */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="mb-8 text-center"
          >
            <div className="text-7xl mb-3">🏝️</div>
            <div
              className="font-display text-3xl font-black tracking-widest"
              style={{
                color: '#00f5ff',
                textShadow: '0 0 20px #00f5ff88, 0 0 40px #00f5ff44',
              }}
            >
              DEV ISLAND
            </div>
            <div className="font-mono text-xs mt-2 tracking-widest" style={{ color: '#2a5a8a' }}>
              INTERACTIVE 3D PORTFOLIO
            </div>
          </motion.div>

          {/* Progress container */}
          <div className="w-80 space-y-3">
            {/* Bar */}
            <div
              className="h-2 rounded-full overflow-hidden"
              style={{ background: 'rgba(0,245,255,0.08)', border: '1px solid #00f5ff22' }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: 'linear-gradient(90deg, #0080ff, #00f5ff)',
                  boxShadow: '0 0 10px #00f5ff66',
                  width: `${displayProgress}%`,
                }}
                transition={{ duration: 0.3 }}
              />
            </div>

            {/* Percentage */}
            <div className="flex justify-between font-mono text-xs" style={{ color: '#2a5a8a' }}>
              <span style={{ color: '#00f5ff88' }}>{BOOT_MESSAGES[msgIndex]}</span>
              <span style={{ color: '#00f5ff' }}>{Math.round(displayProgress)}%</span>
            </div>
          </div>

          {/* Boot log */}
          <div className="mt-8 w-80 font-mono text-xs space-y-1" style={{ color: '#1a3a5c' }}>
            {BOOT_MESSAGES.slice(0, msgIndex + 1).slice(-4).map((msg, i) => (
              <motion.div
                key={msg}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: i === 0 ? 0.3 : 0.6, x: 0 }}
              >
                <span style={{ color: '#00f5ff55' }}>›</span> {msg}
              </motion.div>
            ))}
          </div>

          {/* Corner decorations */}
          <div className="absolute top-6 left-6 w-8 h-8"
            style={{ borderTop: '2px solid #00f5ff33', borderLeft: '2px solid #00f5ff33' }} />
          <div className="absolute top-6 right-6 w-8 h-8"
            style={{ borderTop: '2px solid #00f5ff33', borderRight: '2px solid #00f5ff33' }} />
          <div className="absolute bottom-6 left-6 w-8 h-8"
            style={{ borderBottom: '2px solid #00f5ff33', borderLeft: '2px solid #00f5ff33' }} />
          <div className="absolute bottom-6 right-6 w-8 h-8"
            style={{ borderBottom: '2px solid #00f5ff33', borderRight: '2px solid #00f5ff33' }} />

          {/* Version tag */}
          <div className="absolute bottom-8 font-mono text-xs" style={{ color: '#1a3a5c' }}>
            v1.0.0 · Built with React Three Fiber
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
