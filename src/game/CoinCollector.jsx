import { useRef, useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Panel from '../ui/Panel'
import useStore from '../store/useStore'
import { saveHighScore, getTopScores } from '../supabase/client'

const W = 500
const H = 380
const PLAYER_R = 14
const COIN_R = 9
const BUG_R = 11
const GAME_DURATION = 30

function randRange(min, max) { return Math.random() * (max - min) + min }

function spawnCoin() {
  return {
    x: randRange(COIN_R + 20, W - COIN_R - 20),
    y: randRange(COIN_R + 20, H - COIN_R - 20),
    r: COIN_R,
    t: 0,
    id: Math.random(),
  }
}

function spawnBug() {
  const side = Math.floor(Math.random() * 4)
  let x, y, vx, vy
  const speed = randRange(60, 130)
  if (side === 0) { x = randRange(0, W); y = -BUG_R; vx = randRange(-30, 30); vy = speed }
  else if (side === 1) { x = W + BUG_R; y = randRange(0, H); vx = -speed; vy = randRange(-30, 30) }
  else if (side === 2) { x = randRange(0, W); y = H + BUG_R; vx = randRange(-30, 30); vy = -speed }
  else { x = -BUG_R; y = randRange(0, H); vx = speed; vy = randRange(-30, 30) }
  return { x, y, vx, vy, r: BUG_R, id: Math.random(), life: 3 }
}

function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y) }

export default function CoinCollectorGame() {
  const canvasRef = useRef()
  const gameState = useRef(null)
  const animRef = useRef()
  const keysRef = useRef({})

  const [phase, setPhase] = useState('menu') // menu | playing | gameover
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION)
  const [combo, setCombo] = useState(1)
  const [leaderboard, setLeaderboard] = useState([])

  const highScore = useStore(s => s.gameHighScore)
  const setHighScore = useStore(s => s.setGameHighScore)

  // Load leaderboard
  useEffect(() => {
    getTopScores(5).then(setLeaderboard)
  }, [])

  const startGame = useCallback(() => {
    gameState.current = {
      player: { x: W / 2, y: H / 2, r: PLAYER_R },
      coins: [spawnCoin(), spawnCoin(), spawnCoin()],
      bugs: [],
      score: 0,
      combo: 1,
      comboTimer: 0,
      timeLeft: GAME_DURATION,
      bugTimer: 0,
      bugInterval: 2.5,
      particles: [],
      dead: false,
    }
    setScore(0)
    setCombo(1)
    setTimeLeft(GAME_DURATION)
    setPhase('playing')
  }, [])

  useEffect(() => {
    if (phase !== 'playing') return

    const onDown = (e) => { keysRef.current[e.key] = true }
    const onUp = (e) => { keysRef.current[e.key] = false }
    window.addEventListener('keydown', onDown)
    window.addEventListener('keyup', onUp)
    return () => {
      window.removeEventListener('keydown', onDown)
      window.removeEventListener('keyup', onUp)
    }
  }, [phase])

  useEffect(() => {
    if (phase !== 'playing') { cancelAnimationFrame(animRef.current); return }
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let last = performance.now()

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      const gs = gameState.current
      if (!gs) return

      // Timer
      gs.timeLeft -= dt
      if (gs.timeLeft <= 0) {
        gs.timeLeft = 0
        endGame(gs.score)
        return
      }

      // Combo decay
      gs.comboTimer -= dt
      if (gs.comboTimer <= 0) { gs.combo = 1; gs.comboTimer = 0 }

      // Player movement
      const speed = 220
      const k = keysRef.current
      const p = gs.player
      if (k['ArrowLeft'] || k['a'] || k['A']) p.x -= speed * dt
      if (k['ArrowRight'] || k['d'] || k['D']) p.x += speed * dt
      if (k['ArrowUp'] || k['w'] || k['W']) p.y -= speed * dt
      if (k['ArrowDown'] || k['s'] || k['S']) p.y += speed * dt
      p.x = Math.max(p.r, Math.min(W - p.r, p.x))
      p.y = Math.max(p.r, Math.min(H - p.r, p.y))

      // Bug spawning
      gs.bugTimer += dt
      if (gs.bugTimer >= gs.bugInterval) {
        gs.bugs.push(spawnBug())
        gs.bugTimer = 0
        gs.bugInterval = Math.max(0.8, gs.bugInterval - 0.05)
      }

      // Bug movement + lifespan
      gs.bugs.forEach(b => {
        b.life -= dt
        // Chase player
        const dx = p.x - b.x, dy = p.y - b.y
        const mag = Math.hypot(dx, dy) || 1
        const spd = 70 + (GAME_DURATION - gs.timeLeft) * 1.5
        b.vx = (dx / mag) * spd
        b.vy = (dy / mag) * spd
        b.x += b.vx * dt
        b.y += b.vy * dt
      })

      // Replace expired bugs with fresh spawns
      const expiredCount = gs.bugs.reduce((count, bug) => count + (bug.life <= 0 ? 1 : 0), 0)
      gs.bugs = gs.bugs.filter(bug => bug.life > 0)
      for (let i = 0; i < expiredCount; i++) gs.bugs.push(spawnBug())

      // Coin collection
      gs.coins = gs.coins.filter(c => {
        c.t += dt
        if (dist(p, c) < p.r + c.r) {
          const earned = gs.combo
          gs.score += earned
          gs.combo = Math.min(gs.combo + 1, 5)
          gs.comboTimer = 2.5
          // Particle burst
          for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2
            gs.particles.push({
              x: c.x, y: c.y,
              vx: Math.cos(angle) * randRange(50, 120),
              vy: Math.sin(angle) * randRange(50, 120),
              life: 1, maxLife: 1,
              color: `hsl(${40 + Math.random() * 20}, 100%, 65%)`,
            })
          }
          // Spawn new coin
          gs.coins.push(spawnCoin())
          return false
        }
        return true
      })

      // Bug collision
      for (const b of gs.bugs) {
        if (dist(p, b) < p.r + b.r - 4) {
          endGame(gs.score)
          return
        }
      }

      // Update particles
      gs.particles = gs.particles.filter(pt => {
        pt.life -= dt * 2
        pt.x += pt.vx * dt
        pt.y += pt.vy * dt
        pt.vx *= 0.95
        pt.vy *= 0.95
        return pt.life > 0
      })

      // Update React state periodically (not every frame)
      setScore(gs.score)
      setTimeLeft(Math.ceil(gs.timeLeft))
      setCombo(gs.combo)

      // ─── DRAW ──────────────────────────────────────────────────────────────
      // Background
      ctx.fillStyle = '#080c18'
      ctx.fillRect(0, 0, W, H)

      // Grid
      ctx.strokeStyle = '#0a1830'
      ctx.lineWidth = 1
      for (let x = 0; x < W; x += 30) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke()
      }
      for (let y = 0; y < H; y += 30) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke()
      }

      // Coins
      gs.coins.forEach(c => {
        const pulse = 1 + Math.sin(c.t * 4) * 0.12
        ctx.save()
        ctx.translate(c.x, c.y)
        ctx.scale(pulse, pulse)
        // Glow
        ctx.shadowColor = '#ffb800'
        ctx.shadowBlur = 14
        ctx.beginPath()
        ctx.arc(0, 0, c.r, 0, Math.PI * 2)
        ctx.fillStyle = '#ffb800'
        ctx.fill()
        ctx.shadowBlur = 0
        // Inner shine
        ctx.beginPath()
        ctx.arc(-2, -2, c.r * 0.45, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(255,240,150,0.6)'
        ctx.fill()
        ctx.restore()
        // $ symbol
        ctx.fillStyle = '#442200'
        ctx.font = `bold 10px monospace`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText('$', c.x, c.y)
      })

      // Bugs — draw as ⬡ hexagon-ish spider
      gs.bugs.forEach(b => {
        const angle = Math.atan2(b.vy, b.vx)
        ctx.save()
        ctx.translate(b.x, b.y)
        ctx.rotate(angle)
        ctx.shadowColor = '#ff4466'
        ctx.shadowBlur = 10
        ctx.fillStyle = '#ff2244'
        ctx.beginPath()
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2
          ctx.lineTo(Math.cos(a) * b.r, Math.sin(a) * b.r)
        }
        ctx.closePath()
        ctx.fill()
        ctx.shadowBlur = 0
        // Eyes
        ctx.fillStyle = '#fff'
        ctx.beginPath(); ctx.arc(-3, -3, 2.5, 0, Math.PI * 2); ctx.fill()
        ctx.beginPath(); ctx.arc(3, -3, 2.5, 0, Math.PI * 2); ctx.fill()
        ctx.fillStyle = '#ff0000'
        ctx.beginPath(); ctx.arc(-3, -3, 1.2, 0, Math.PI * 2); ctx.fill()
        ctx.beginPath(); ctx.arc(3, -3, 1.2, 0, Math.PI * 2); ctx.fill()
        ctx.restore()
      })

      // Particles
      gs.particles.forEach(pt => {
        ctx.globalAlpha = pt.life
        ctx.fillStyle = pt.color
        ctx.beginPath()
        ctx.arc(pt.x, pt.y, 3 * pt.life, 0, Math.PI * 2)
        ctx.fill()
      })
      ctx.globalAlpha = 1

      // Player
      ctx.save()
      ctx.translate(p.x, p.y)
      // Outer glow
      ctx.shadowColor = '#00f5ff'
      ctx.shadowBlur = 18
      // Body
      ctx.fillStyle = '#00aadd'
      ctx.beginPath()
      ctx.arc(0, 0, p.r, 0, Math.PI * 2)
      ctx.fill()
      ctx.shadowBlur = 0
      // Inner
      ctx.fillStyle = '#00f5ff'
      ctx.beginPath()
      ctx.arc(-2, -2, p.r * 0.55, 0, Math.PI * 2)
      ctx.fill()
      // Arrow showing direction
      const mx = keysRef.current['ArrowRight'] || keysRef.current['d'] || keysRef.current['D'] ? 1
                : keysRef.current['ArrowLeft'] || keysRef.current['a'] || keysRef.current['A'] ? -1 : 0
      const my = keysRef.current['ArrowDown'] || keysRef.current['s'] || keysRef.current['S'] ? 1
                : keysRef.current['ArrowUp'] || keysRef.current['w'] || keysRef.current['W'] ? -1 : 0
      if (mx || my) {
        ctx.strokeStyle = '#ffffff88'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.lineTo(mx * (p.r + 4), my * (p.r + 4))
        ctx.stroke()
      }
      ctx.restore()

      // Timer bar at top
      const pct = gs.timeLeft / GAME_DURATION
      const barColor = pct > 0.5 ? '#00ff9d' : pct > 0.25 ? '#ffb800' : '#ff4466'
      ctx.fillStyle = '#0a1020'
      ctx.fillRect(10, 10, W - 20, 8)
      ctx.fillStyle = barColor
      ctx.shadowColor = barColor
      ctx.shadowBlur = 6
      ctx.fillRect(10, 10, (W - 20) * pct, 8)
      ctx.shadowBlur = 0

      animRef.current = requestAnimationFrame(tick)
    }

    animRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(animRef.current)
  }, [phase])

  const endGame = useCallback((finalScore) => {
    cancelAnimationFrame(animRef.current)
    setScore(finalScore)
    setPhase('gameover')
    if (finalScore > highScore) {
      setHighScore(finalScore)
      saveHighScore(finalScore)
      getTopScores(5).then(setLeaderboard)
    }
  }, [highScore, setHighScore])

  return (
    <Panel id="game" title="Arcade — Coin Collector" wide>
      <div className="p-4">
        {/* HUD */}
        {phase === 'playing' && (
          <div className="flex items-center justify-between mb-3 font-mono text-xs">
            <span style={{ color: '#ffb800' }}>⬡ SCORE: <strong>{score}</strong></span>
            <span style={{ color: combo > 1 ? '#ff4466' : '#4a6a8a' }}>
              {combo > 1 ? `🔥 x${combo} COMBO` : 'x1'}
            </span>
            <span style={{ color: timeLeft <= 5 ? '#ff4466' : '#00f5ff' }}>⏱ {timeLeft}s</span>
          </div>
        )}

        {/* Game canvas */}
        <div className="relative rounded-xl overflow-hidden"
          style={{ border: '1px solid #b14aed44', lineHeight: 0 }}>
          <canvas
            ref={canvasRef}
            width={W}
            height={H}
            style={{ display: 'block', maxWidth: '100%', imageRendering: 'pixelated' }}
          />

          {/* Menu overlay */}
          <AnimatePresence>
            {phase === 'menu' && (
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center"
                style={{ background: 'rgba(5,13,26,0.92)' }}
              >
                <div className="text-5xl mb-4">🎮</div>
                <div className="font-display text-xl font-bold mb-1" style={{ color: '#b14aed' }}>
                  COIN COLLECTOR
                </div>
                <div className="font-mono text-xs mb-6" style={{ color: '#4a6a8a' }}>
                  Collect coins · Avoid bugs · Beat the clock
                </div>
                <div className="font-mono text-xs mb-6 space-y-1 text-center" style={{ color: '#6a8aaa' }}>
                  <div>WASD / Arrow keys to move</div>
                  <div>Collect 💰 coins for points</div>
                  <div>Avoid 🐞 bugs or it's game over</div>
                  <div>Chain coins for 🔥 combos!</div>
                </div>
                {highScore > 0 && (
                  <div className="font-mono text-xs mb-4 neon-amber">
                    🏆 BEST: {highScore}
                  </div>
                )}
                <button onClick={startGame} className="btn-pixel btn-pixel-amber text-base px-8 py-3">
                  ▶ START GAME
                </button>
                {leaderboard.length > 0 && (
                  <div className="mt-6 font-mono text-xs" style={{ color: '#4a6a8a' }}>
                    <div className="mb-2" style={{ color: '#ffb80088' }}>TOP SCORES</div>
                    {leaderboard.map((s, i) => (
                      <div key={i} className="flex justify-between gap-8">
                        <span style={{ color: '#6a8aaa' }}>#{i + 1} {s.player_name}</span>
                        <span style={{ color: '#ffb800' }}>{s.score}</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {phase === 'gameover' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center"
                style={{ background: 'rgba(5,13,26,0.94)' }}
              >
                <div className="text-5xl mb-3">
                  {score > highScore * 0.9 && score > 0 ? '🏆' : '💀'}
                </div>
                <div className="font-display text-lg font-bold mb-1" style={{ color: '#ff4466' }}>
                  GAME OVER
                </div>
                <div className="font-mono text-3xl font-bold mb-1" style={{ color: '#ffb800' }}>
                  {score}
                </div>
                <div className="font-mono text-xs mb-4" style={{ color: '#4a6a8a' }}>
                  {score >= highScore && score > 0 ? '🌟 NEW HIGH SCORE!' : `Best: ${highScore}`}
                </div>
                <div className="flex gap-3">
                  <button onClick={startGame} className="btn-pixel btn-pixel-amber">
                    ▶ RETRY
                  </button>
                  <button
                    onClick={() => setPhase('menu')}
                    className="btn-pixel"
                  >
                    ← MENU
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-3 font-mono text-xs text-center" style={{ color: '#1a3a5c' }}>
          WASD / Arrow Keys to move • ESC to close
        </div>
      </div>
    </Panel>
  )
}
