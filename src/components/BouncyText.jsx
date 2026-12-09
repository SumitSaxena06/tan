import { motion } from 'framer-motion'

// Every letter pops in with a spring, then keeps bouncing in a wave.
export default function BouncyText({ text }) {
  return (
    <span aria-label={text} className="bouncy">
      {Array.from(text).map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          style={{ display: 'inline-block' }}
          initial={{ opacity: 0, y: 60, scale: 0.3, rotate: -20 }}
          animate={{ opacity: 1, y: [0, -22, 0], scale: 1, rotate: 0 }}
          transition={{
            opacity: { delay: i * 0.07, duration: 0.2 },
            scale: { delay: i * 0.07, type: 'spring', stiffness: 300, damping: 12 },
            rotate: { delay: i * 0.07, type: 'spring' },
            y: { delay: 0.6 + i * 0.09, duration: 1.1, repeat: Infinity, repeatDelay: 0.8, ease: 'easeInOut' },
          }}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </motion.span>
      ))}
    </span>
  )
}
