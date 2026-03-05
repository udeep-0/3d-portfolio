import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useStore from '../store/useStore'

const PANEL_META = {
  about: { accent: '#00f5ff', label: 'About' },
  projects: { accent: '#00ff9d', label: 'Projects' },
  skills: { accent: '#b14aed', label: 'Skills' },
  resume: { accent: '#ffb800', label: 'Resume' },
  contact: { accent: '#ff4466', label: 'Contact' },
  game: { accent: '#7c6dff', label: 'Arcade' },
}

const PANEL_ORDER = ['about', 'projects', 'skills', 'resume', 'contact', 'game']

export default function Panel({ id, title, children, wide = false }) {
  const closePanel = useStore(s => s.closePanel)
  const setActivePanel = useStore(s => s.setActivePanel)
  const activePanel = useStore(s => s.activePanel)
  const panel = PANEL_META[id] || { accent: '#00f5ff', label: title || 'Details' }

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') closePanel()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closePanel])

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={id}
        className="fixed inset-0 z-40 pointer-events-none flex items-end justify-end p-3 md:p-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.section
          className="panel-workspace pointer-events-auto overflow-hidden"
          style={{
            width: '100%',
            maxWidth: wide ? '860px' : '620px',
            border: `1px solid ${panel.accent}44`,
            boxShadow: `0 28px 56px rgba(0,0,0,0.48), 0 0 40px ${panel.accent}22`,
          }}
          initial={{ x: 48, y: 18, opacity: 0 }}
          animate={{ x: 0, y: 0, opacity: 1 }}
          exit={{ x: 34, y: 12, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 28 }}
        >
          <header className="panel-header px-5 py-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-slate-500">
                  Island Workspace
                </p>
                <h2 className="font-display text-xl font-semibold mt-1" style={{ color: panel.accent }}>
                  {title}
                </h2>
              </div>
              <button
                onClick={closePanel}
                className="panel-close-btn"
                aria-label="Close details panel"
              >
                Close
              </button>
            </div>

            <div className="panel-tab-list mt-4">
              {PANEL_ORDER.map(panelId => {
                const meta = PANEL_META[panelId]
                const isActive = activePanel === panelId
                return (
                  <button
                    key={panelId}
                    onClick={() => setActivePanel(panelId)}
                    className="panel-tab-btn"
                    style={{
                      color: isActive ? meta.accent : '#88a6c6',
                      borderColor: isActive ? `${meta.accent}70` : 'rgba(136, 166, 198, 0.28)',
                      background: isActive ? `${meta.accent}16` : 'rgba(7, 16, 32, 0.45)',
                    }}
                  >
                    {meta.label}
                  </button>
                )
              })}
            </div>
          </header>

          <div className="panel-content">{children}</div>
        </motion.section>
      </motion.div>
    </AnimatePresence>
  )
}
