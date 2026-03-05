import { motion } from 'framer-motion'
import Panel from './Panel'
import { skills } from '../data/portfolio'

const item = { hidden: { opacity: 0, x: -16 }, visible: { opacity: 1, x: 0 } }
const list = { visible: { transition: { staggerChildren: 0.06 } } }

const CAT_COLORS = {
  'Frontend':        '#00f5ff',
  'Backend':         '#00ff9d',
  'Tools & DevOps':  '#ffb800',
  'Creative':        '#b14aed',
}

function SkillBar({ name, level, color }) {
  return (
    <motion.div variants={item} className="space-y-1">
      <div className="flex justify-between items-center">
        <span className="font-mono text-xs" style={{ color: '#c8d8f0' }}>{name}</span>
        <span className="font-mono text-xs" style={{ color: color }}>{level}%</span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <motion.div
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${color}99, ${color})`,
            boxShadow: `0 0 8px ${color}66`,
          }}
          initial={{ width: 0 }}
          animate={{ width: `${level}%` }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  )
}

export default function SkillsPanel() {
  const categories = Object.entries(skills)

  return (
    <Panel id="skills" title="Skill Tree" wide>
      <motion.div
        className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6"
        variants={list}
        initial="hidden"
        animate="visible"
      >
        {categories.map(([category, skillList]) => {
          const color = CAT_COLORS[category] || '#00f5ff'
          return (
            <motion.div
              key={category}
              variants={item}
              className="rounded-xl p-4 space-y-3"
              style={{ background: `${color}08`, border: `1px solid ${color}22` }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full" style={{ background: color, boxShadow: `0 0 6px ${color}` }} />
                <span className="font-display text-xs font-bold tracking-widest uppercase" style={{ color }}>
                  {category}
                </span>
              </div>
              <div className="space-y-3">
                {skillList.map(s => (
                  <SkillBar key={s.name} name={s.name} level={s.level} color={color} />
                ))}
              </div>
            </motion.div>
          )
        })}

        {/* Overall summary */}
        <motion.div
          variants={item}
          className="md:col-span-2 rounded-xl p-4"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <div className="font-mono text-xs mb-3" style={{ color: '#4a6a8a' }}>// CURRENTLY_LEARNING</div>
          <div className="flex flex-wrap gap-2">
            {['Rust', 'WebGPU', 'Unreal Engine', 'Machine Learning', 'WASM'].map(tech => (
              <span
                key={tech}
                className="font-mono text-xs px-2 py-1 rounded"
                style={{
                  color: '#b14aed',
                  background: '#b14aed15',
                  border: '1px solid #b14aed33',
                }}
              >
                ⟳ {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </Panel>
  )
}
