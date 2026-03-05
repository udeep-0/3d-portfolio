import { motion } from 'framer-motion'
import Panel from './Panel'
import { projects } from '../data/portfolio'

const item = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }
const list = { visible: { transition: { staggerChildren: 0.1 } } }

function ProjectCard({ project }) {
  return (
    <motion.div
      variants={item}
      className="rounded-xl p-4 group transition-all duration-300"
      style={{
        background: 'rgba(0,255,157,0.04)',
        border: '1px solid #00ff9d22',
        cursor: 'default',
      }}
      whileHover={{ borderColor: '#00ff9d66', background: 'rgba(0,255,157,0.08)' }}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-display text-sm font-bold" style={{ color: '#00ff9d' }}>
              {project.title}
            </span>
            {project.featured && (
              <span
                className="font-mono text-xs px-1.5 py-0.5 rounded"
                style={{ color: '#ffb800', background: '#ffb80015', border: '1px solid #ffb80033' }}
              >
                ★ FEATURED
              </span>
            )}
          </div>
          <div className="font-mono text-xs mt-0.5" style={{ color: '#4a6a8a' }}>
            {project.year}
          </div>
        </div>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs px-2 py-1 rounded transition-all hover:scale-105"
              style={{ color: '#00ff9d', background: '#00ff9d15', border: '1px solid #00ff9d33' }}
            >
              GitHub ↗
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs px-2 py-1 rounded transition-all hover:scale-105"
              style={{ color: '#00f5ff', background: '#00f5ff15', border: '1px solid #00f5ff33' }}
            >
              Live ↗
            </a>
          )}
        </div>
      </div>

      <p className="font-body text-xs mb-3 leading-relaxed" style={{ color: '#8ab0d0' }}>
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {project.tags.map(tag => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>
    </motion.div>
  )
}

export default function ProjectsPanel() {
  const featured = projects.filter(p => p.featured)
  const others = projects.filter(p => !p.featured)

  return (
    <Panel id="projects" title="Projects" wide>
      <motion.div className="p-6 space-y-6" variants={list} initial="hidden" animate="visible">
        {/* Featured */}
        <motion.div variants={item}>
          <div className="font-mono text-xs mb-3" style={{ color: '#00ff9d88' }}>// FEATURED_WORK</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {featured.map(p => <ProjectCard key={p.id} project={p} />)}
          </div>
        </motion.div>

        {/* All others */}
        {others.length > 0 && (
          <motion.div variants={item}>
            <div className="font-mono text-xs mb-3" style={{ color: '#00ff9d88' }}>// OTHER_PROJECTS</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {others.map(p => <ProjectCard key={p.id} project={p} />)}
            </div>
          </motion.div>
        )}

        {/* Stats bar */}
        <motion.div variants={item}
          className="flex items-center justify-between font-mono text-xs py-3 px-4 rounded-lg"
          style={{ background: 'rgba(0,255,157,0.06)', border: '1px solid #00ff9d22' }}
        >
          <span style={{ color: '#4a6a8a' }}>
            {projects.length} projects shipped
          </span>
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#00ff9d' }}
          >
            View all on GitHub ↗
          </a>
        </motion.div>
      </motion.div>
    </Panel>
  )
}
