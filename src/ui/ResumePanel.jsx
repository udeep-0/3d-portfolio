import { motion } from 'framer-motion'
import Panel from './Panel'
import { resumeUrl, about } from '../data/portfolio'

const item = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }
const list = { visible: { transition: { staggerChildren: 0.08 } } }

const experience = [
  {
    role: 'Senior Full-Stack Engineer',
    company: 'TechCorp Inc.',
    period: '2022 – Present',
    desc: 'Led development of real-time collaboration platform serving 500k+ users. Reduced infrastructure costs by 35%.',
    tags: ['React', 'Node.js', 'AWS', 'PostgreSQL'],
  },
  {
    role: 'Software Engineer II',
    company: 'StartupXYZ',
    period: '2020 – 2022',
    desc: 'Built core product from 0 to 1. Shipped 3 major features, contributed to $5M Series A.',
    tags: ['Next.js', 'Python', 'Docker', 'Redis'],
  },
  {
    role: 'Junior Developer',
    company: 'Digital Agency',
    period: '2019 – 2020',
    desc: 'Developed 10+ client websites and web apps. Specialized in interactive animations and 3D web.',
    tags: ['React', 'Three.js', 'GSAP'],
  },
]

export default function ResumePanel() {
  return (
    <Panel id="resume" title="Resume" wide>
      <motion.div className="p-6 space-y-6" variants={list} initial="hidden" animate="visible">
        {/* Download CTA */}
        <motion.div
          variants={item}
          className="rounded-xl p-5 flex items-center justify-between"
          style={{ background: 'rgba(255,184,0,0.06)', border: '1px solid #ffb80033' }}
        >
          <div>
            <div className="font-display text-sm font-bold neon-amber mb-1">
              {about.name} — Full CV
            </div>
            <div className="font-mono text-xs" style={{ color: '#4a6a8a' }}>
              PDF · Updated 2024
            </div>
          </div>
          <a
            href={resumeUrl}
            download
            className="btn-pixel btn-pixel-amber flex items-center gap-2"
          >
            <span>⬇</span> Download PDF
          </a>
        </motion.div>

        {/* Experience timeline */}
        <motion.div variants={item}>
          <div className="font-mono text-xs mb-4" style={{ color: '#ffb80088' }}>// EXPERIENCE</div>
          <div className="space-y-4 relative">
            {/* Timeline line */}
            <div
              className="absolute left-3 top-2 bottom-2 w-px"
              style={{ background: 'linear-gradient(to bottom, #ffb80066, transparent)' }}
            />
            {experience.map((exp, i) => (
              <div key={i} className="flex gap-4 pl-8 relative">
                {/* Dot */}
                <div
                  className="absolute left-2 top-2 w-2 h-2 rounded-full"
                  style={{ background: '#ffb800', boxShadow: '0 0 8px #ffb80088' }}
                />
                <div className="flex-1 rounded-lg p-4"
                  style={{ background: 'rgba(255,184,0,0.04)', border: '1px solid #ffb80022' }}>
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <span className="font-display text-sm font-bold" style={{ color: '#ffb800' }}>
                      {exp.role}
                    </span>
                    <span className="font-mono text-xs flex-shrink-0" style={{ color: '#4a6a8a' }}>
                      {exp.period}
                    </span>
                  </div>
                  <div className="font-mono text-xs mb-2" style={{ color: '#8ab0d0' }}>
                    @ {exp.company}
                  </div>
                  <p className="font-body text-xs leading-relaxed mb-2" style={{ color: '#6a8aaa' }}>
                    {exp.desc}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {exp.tags.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Education */}
        <motion.div variants={item}>
          <div className="font-mono text-xs mb-3" style={{ color: '#ffb80088' }}>// EDUCATION</div>
          <div className="rounded-lg p-4 flex items-center gap-4"
            style={{ background: 'rgba(255,184,0,0.04)', border: '1px solid #ffb80022' }}>
            <span className="text-3xl">🎓</span>
            <div>
              <div className="font-display text-sm font-bold" style={{ color: '#ffb800' }}>
                B.Sc. Computer Science
              </div>
              <div className="font-mono text-xs" style={{ color: '#6a8aaa' }}>
                University of Technology · 2015–2019 · GPA 3.8
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </Panel>
  )
}
