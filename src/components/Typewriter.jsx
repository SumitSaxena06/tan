import { useEffect } from 'react'
import { motion } from 'framer-motion'

// Letters drop in one by one. Calls onDone when the last letter has landed.
export default function Typewriter({ text, onDone, speed = 0.045 }) {
  useEffect(() => {
    const t = setTimeout(() => onDone?.(), text.length * speed * 1000 + 500)
    return () => clearTimeout(t)
  }, [text, speed, onDone])

  return (
    <span aria-label={text}>
      {Array.from(text).map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          style={{ display: 'inline-block' }}
          initial={{ opacity: 0, y: 16, scale: 0.5 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: i * speed, type: 'spring', stiffness: 400, damping: 18 }}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </motion.span>
      ))}
    </span>
  )
}
