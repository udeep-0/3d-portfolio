import { motion } from 'framer-motion'
import useStore from '../store/useStore'

const SECTIONS = [
  { id: 'about', label: 'About', keyHint: '1', color: '#00f5ff' },
  { id: 'projects', label: 'Projects', keyHint: '2', color: '#00ff9d' },
  { id: 'skills', label: 'Skills', keyHint: '3', color: '#b14aed' },
  { id: 'resume', label: 'Resume', keyHint: '4', color: '#ffb800' },
  { id: 'contact', label: 'Contact', keyHint: '5', color: '#ff4466' },
  { id: 'game', label: 'Arcade', keyHint: '6', color: '#7c6dff' },
]

export default function SectionDock() {
  const activePanel = useStore(s => s.activePanel)
  const setActivePanel = useStore(s => s.setActivePanel)

  return (
    <>
      <div className="hidden lg:block fixed left-6 top-1/2 -translate-y-1/2 z-30">
        <div className="dock-shell p-2 space-y-2">
          {SECTIONS.map(section => {
            const isActive = activePanel === section.id
            return (
              <DockButton
                key={section.id}
                section={section}
                isActive={isActive}
                onClick={() => setActivePanel(section.id)}
              />
            )
          })}
        </div>
      </div>

      <div className="lg:hidden fixed bottom-4 inset-x-4 z-30">
        <div className="dock-shell p-2 flex items-center gap-2 overflow-x-auto">
          {SECTIONS.map(section => {
            const isActive = activePanel === section.id
            return (
              <DockButton
                key={section.id}
                section={section}
                isActive={isActive}
                onClick={() => setActivePanel(section.id)}
                compact
              />
            )
          })}
        </div>
      </div>
    </>
  )
}

function DockButton({ section, isActive, onClick, compact = false }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.03, x: compact ? 0 : 2 }}
      whileTap={{ scale: 0.98 }}
      className={`dock-button ${compact ? 'px-3 py-2 min-w-[86px]' : 'px-3 py-3 w-40'}`}
      style={{
        borderColor: isActive ? `${section.color}80` : `${section.color}30`,
        background: isActive ? `${section.color}18` : 'rgba(6, 14, 28, 0.72)',
        boxShadow: isActive ? `0 0 20px ${section.color}30` : 'none',
      }}
    >
      <span className="font-display text-xs tracking-wide" style={{ color: isActive ? section.color : '#9cb8d5' }}>
        {section.label}
      </span>
      {!compact && (
        <span className="font-mono text-[10px] mt-1" style={{ color: '#4a6a8a' }}>
          Press {section.keyHint}
        </span>
      )}
    </motion.button>
  )
}
