import { useEffect, useMemo, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const EMOJI = ['☕', '🍪', '☁️', '💡', '📚', '🫘', '✨']
const SHAPES = ['ring', 'dot', 'square']

// Soft spotlight that follows the pointer, floating shapes, drifting emoji, sparkle trail.
export default function Background() {
  const mx = useMotionValue(-400)
  const my = useMotionValue(-400)
  const sx = useSpring(mx, { stiffness: 60, damping: 20 })
  const sy = useSpring(my, { stiffness: 60, damping: 20 })
  const [sparks, setSparks] = useState([])

  const emoji = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        e: EMOJI[i % EMOJI.length],
        x: Math.random() * 100,
        size: 18 + Math.random() * 24,
        dur: 14 + Math.random() * 12,
        delay: -Math.random() * 20,
      })),
    []
  )
  const shapes = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => ({
        id: i,
        kind: SHAPES[i % 3],
        x: Math.random() * 96,
        y: Math.random() * 90,
        size: 24 + Math.random() * 50,
        dur: 8 + Math.random() * 8,
      })),
    []
  )

  useEffect(() => {
    let last = 0
    const move = (e) => {
      mx.set(e.clientX - 220)
      my.set(e.clientY - 220)
      const t = Date.now()
      if (t - last < 70) return
      last = t
      setSparks((s) => [...s.slice(-10), { id: t, x: e.clientX, y: e.clientY }])
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [mx, my])

  return (
    <div className="bg" aria-hidden="true">
      <div className="blob b1" />
      <div className="blob b2" />
      <div className="blob b3" />
      <motion.div className="spot" style={{ x: sx, y: sy }} />
      {shapes.map((s) => (
        <motion.div
          key={s.id}
          className={`shape ${s.kind}`}
          style={{ left: `${s.x}vw`, top: `${s.y}vh`, width: s.size, height: s.size }}
          animate={{ y: [0, -34, 0], rotate: [0, 180, 360] }}
          transition={{ duration: s.dur, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
      {emoji.map((it) => (
        <motion.span
          key={it.id}
          className="drift"
          style={{ left: `${it.x}vw`, fontSize: it.size }}
          initial={{ y: '110vh', rotate: 0 }}
          animate={{ y: '-15vh', rotate: 360 }}
          transition={{ duration: it.dur, delay: it.delay, repeat: Infinity, ease: 'linear' }}
        >
          {it.e}
        </motion.span>
      ))}
      {sparks.map((s) => (
        <motion.span
          key={s.id}
          className="spark"
          style={{ left: s.x, top: s.y }}
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 0, scale: 0, y: 24, rotate: 90 }}
          transition={{ duration: 0.9 }}
        >
          ✨
        </motion.span>
      ))}
    </div>
  )
}
