import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

const LINES = ['Nice try 😄', 'Too slow!', 'Oops, missed 🙈', 'Almost! 😜', 'Catch me 🏃', 'Hehe 😅', 'Okay, okay...']

// Jumps to a random spot on the screen whenever it is approached.
// After `max` dodges it gives up and becomes a normal button.
export default function RunawayButton({ max = 7, onDodge, onGiveUp, children }) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [count, setCount] = useState(0)
  const tired = count >= max

  const dodge = () => {
    if (tired) return
    const r = ref.current.getBoundingClientRect()
    const pad = 16
    const tx = pad + Math.random() * (window.innerWidth - r.width - pad * 2)
    const ty = pad + Math.random() * (window.innerHeight - r.height - pad * 2)
    setPos((p) => ({ x: p.x + tx - r.left, y: p.y + ty - r.top }))
    onDodge?.(LINES[count] ?? LINES[LINES.length - 1])
    setCount((c) => c + 1)
  }

  return (
    <motion.button
      ref={ref}
      className="btn ghost"
      animate={{ x: pos.x, y: pos.y, rotate: tired ? 0 : [0, -8, 8, 0] }}
      transition={{ type: 'spring', stiffness: 380, damping: 16 }}
      style={{ position: 'relative', zIndex: 5 }}
      onPointerEnter={dodge}
      onPointerDown={(e) => {
        if (!tired) {
          e.preventDefault()
          dodge()
        }
      }}
      onClick={() => tired && onGiveUp?.()}
      whileHover={tired ? { scale: 1.06 } : undefined}
    >
      {tired ? 'Fine, you win 😌' : children}
    </motion.button>
  )
}
