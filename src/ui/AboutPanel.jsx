import { motion } from 'framer-motion'
import Panel from './Panel'
import { about } from '../data/portfolio'

const item = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }
const list = { visible: { transition: { staggerChildren: 0.07 } } }

export default function AboutPanel() {
  return (
    <Panel id="about" title="About Me">
      <motion.div className="p-6 space-y-6" variants={list} initial="hidden" animate="visible">
        {/* Profile section */}
        <motion.div variants={item} className="flex gap-5 items-start">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <div
              className="w-20 h-20 rounded-xl flex items-center justify-center text-4xl"
              style={{
                background: 'linear-gradient(135deg, #0a2040, #1a3a5c)',
                border: '2px solid #00f5ff44',
                boxShadow: '0 0 20px #00f5ff22',
              }}
            >
              {about.avatar ? (
                <img src={about.avatar} alt={about.name} className="w-full h-full object-cover rounded-xl" />
              ) : '👨‍💻'}
            </div>
            {/* Online indicator */}
            <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-400 border-2"
              style={{ borderColor: '#0a1628' }} />
          </div>

          {/* Name + role */}
          <div>
            <div className="font-display text-2xl font-bold neon-cyan mb-1">{about.name}</div>
            <div className="font-body text-sm mb-2" style={{ color: '#8ab0d0' }}>{about.role}</div>
            <div className="flex items-center gap-2 font-mono text-xs" style={{ color: '#4a6a8a' }}>
              <span>📍</span><span>{about.location}</span>
              <span className="mx-1">·</span>
              <span>⚡</span><span>{about.yearsExp}y exp</span>
            </div>
          </div>
        </motion.div>

        {/* Bio */}
        <motion.div variants={item}>
          <div className="font-mono text-xs mb-2" style={{ color: '#00f5ff88' }}>// BIO</div>
          <p className="font-body text-sm leading-relaxed" style={{ color: '#8ab0d0' }}>
            {about.bio}
          </p>
        </motion.div>

        {/* Stats row */}
        <motion.div variants={item} className="grid grid-cols-3 gap-3">
          {[
            { label: 'YEARS EXP', value: about.yearsExp + '+' },
            { label: 'PROJECTS', value: '20+' },
            { label: 'COFFEE/DAY', value: '∞' },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="rounded-lg p-3 text-center"
              style={{ background: 'rgba(0,245,255,0.06)', border: '1px solid #00f5ff22' }}
            >
              <div className="font-display text-xl font-bold neon-cyan">{value}</div>
              <div className="font-mono text-xs mt-1" style={{ color: '#4a6a8a' }}>{label}</div>
            </div>
          ))}
        </motion.div>

        {/* Links */}
        <motion.div variants={item}>
          <div className="font-mono text-xs mb-3" style={{ color: '#00f5ff88' }}>// CONNECT</div>
          <div className="flex flex-wrap gap-2">
            {[
              { href: about.links.github, label: 'GitHub', icon: '🐙' },
              { href: about.links.linkedin, label: 'LinkedIn', icon: '💼' },
              { href: about.links.twitter, label: 'Twitter', icon: '🐦' },
              { href: `mailto:${about.links.email}`, label: 'Email', icon: '📧' },
            ].map(({ href, label, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pixel flex items-center gap-2"
              >
                <span>{icon}</span> {label}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Fun facts */}
        <motion.div variants={item}>
          <div className="font-mono text-xs mb-3" style={{ color: '#00f5ff88' }}>// FUN_FACTS</div>
          <div className="space-y-2">
            {[
              '🎮 Built a game engine from scratch for fun',
              '🌊 Surfs on weekends when not debugging',
              '📚 Reading: "The Art of Game Design" (again)',
              '🚀 Dream: ship something used by millions',
            ].map((fact, i) => (
              <div key={i} className="font-mono text-xs flex gap-2" style={{ color: '#6a8aaa' }}>
                <span style={{ color: '#00f5ff66' }}>›</span>
                <span>{fact}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </Panel>
  )
}
