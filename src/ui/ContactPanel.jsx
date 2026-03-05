import { useState } from 'react'
import { motion } from 'framer-motion'
import Panel from './Panel'
import { contact, about } from '../data/portfolio'
import { submitContact, isSupabaseEnabled } from '../supabase/client'

const item = { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }
const list = { visible: { transition: { staggerChildren: 0.07 } } }

export default function ContactPanel() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) {
      setStatus('error')
      setErrorMsg('All fields are required.')
      return
    }
    setStatus('sending')

    if (isSupabaseEnabled) {
      const { success, error } = await submitContact(form)
      if (success) {
        setStatus('success')
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
        setErrorMsg(error || 'Something went wrong.')
      }
    } else {
      // Simulate success without Supabase
      await new Promise(r => setTimeout(r, 900))
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    }
  }

  const inputStyle = {
    background: 'rgba(255,68,102,0.04)',
    border: '1px solid #ff446622',
    borderRadius: '8px',
    color: '#c8d8f0',
    fontFamily: '"JetBrains Mono", monospace',
    fontSize: '13px',
    padding: '10px 14px',
    outline: 'none',
    width: '100%',
    transition: 'border-color 0.2s',
  }

  return (
    <Panel id="contact" title="Contact">
      <motion.div className="p-6 space-y-6" variants={list} initial="hidden" animate="visible">
        {/* Info */}
        <motion.div variants={item}
          className="rounded-xl p-4 flex items-center gap-4"
          style={{ background: 'rgba(255,68,102,0.06)', border: '1px solid #ff446633' }}
        >
          <span className="text-3xl">📡</span>
          <div>
            <div className="font-display text-sm font-bold" style={{ color: '#ff4466' }}>
              Let's Build Something
            </div>
            <div className="font-mono text-xs" style={{ color: '#6a8aaa' }}>
              {contact.availability}
            </div>
          </div>
        </motion.div>

        {/* Direct links */}
        <motion.div variants={item}>
          <div className="font-mono text-xs mb-3" style={{ color: '#ff446688' }}>// DIRECT_LINE</div>
          <div className="flex flex-wrap gap-2">
            <a
              href={`mailto:${about.links.email}`}
              className="font-mono text-xs px-3 py-2 rounded-lg flex items-center gap-2 transition-all hover:scale-105"
              style={{ color: '#ff4466', background: '#ff446615', border: '1px solid #ff446633' }}
            >
              📧 {about.links.email}
            </a>
          </div>
        </motion.div>

        {/* Form */}
        {status === 'success' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-xl p-8 text-center"
            style={{ background: 'rgba(0,255,157,0.06)', border: '1px solid #00ff9d33' }}
          >
            <div className="text-4xl mb-3">✅</div>
            <div className="font-display text-sm font-bold" style={{ color: '#00ff9d' }}>
              Message Sent!
            </div>
            <div className="font-mono text-xs mt-2" style={{ color: '#4a6a8a' }}>
              I'll get back to you within 24 hours.
            </div>
            <button
              onClick={() => setStatus('idle')}
              className="btn-pixel mt-4 text-xs"
              style={{ borderColor: '#00ff9d', color: '#00ff9d' }}
            >
              Send Another
            </button>
          </motion.div>
        ) : (
          <motion.div variants={item} className="space-y-4">
            <div className="font-mono text-xs mb-3" style={{ color: '#ff446688' }}>// SEND_MESSAGE</div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-mono text-xs block mb-1" style={{ color: '#4a6a8a' }}>NAME</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = '#ff446666'}
                  onBlur={e => e.target.style.borderColor = '#ff446622'}
                />
              </div>
              <div>
                <label className="font-mono text-xs block mb-1" style={{ color: '#4a6a8a' }}>EMAIL</label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = '#ff446666'}
                  onBlur={e => e.target.style.borderColor = '#ff446622'}
                />
              </div>
            </div>
            <div>
              <label className="font-mono text-xs block mb-1" style={{ color: '#4a6a8a' }}>MESSAGE</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                rows={4}
                style={{ ...inputStyle, resize: 'vertical' }}
                onFocus={e => e.target.style.borderColor = '#ff446666'}
                onBlur={e => e.target.style.borderColor = '#ff446622'}
              />
            </div>
            {status === 'error' && (
              <div className="font-mono text-xs" style={{ color: '#ff4466' }}>⚠ {errorMsg}</div>
            )}
            <button
              onClick={handleSubmit}
              disabled={status === 'sending'}
              className="btn-pixel w-full flex items-center justify-center gap-2"
              style={{ borderColor: '#ff4466', color: '#ff4466' }}
            >
              {status === 'sending' ? (
                <><span className="animate-spin">◌</span> Transmitting...</>
              ) : (
                <><span>📡</span> Send Message</>
              )}
            </button>
            {!isSupabaseEnabled && (
              <div className="font-mono text-xs text-center" style={{ color: '#4a6a8a' }}>
                ℹ Add Supabase env vars to enable real form submission.
              </div>
            )}
          </motion.div>
        )}
      </motion.div>
    </Panel>
  )
}
