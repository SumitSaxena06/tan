import { motion } from 'framer-motion'

// A little cup with rising steam and a gentle bob.
export default function CoffeeCup({ size = 150 }) {
  const steam = (d, delay) => (
    <motion.path
      d={d}
      fill="none"
      stroke="#ffffff"
      strokeWidth="5"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0, y: 8 }}
      animate={{ pathLength: [0, 1, 1], opacity: [0, 0.9, 0], y: [8, -6, -14] }}
      transition={{ duration: 2.4, repeat: Infinity, delay, ease: 'easeOut' }}
    />
  )
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      aria-hidden="true"
      initial={{ scale: 0, rotate: -30 }}
      animate={{ scale: 1, rotate: 0, y: [0, -8, 0] }}
      transition={{ scale: { type: 'spring', stiffness: 200, damping: 10 }, rotate: { type: 'spring' }, y: { duration: 3, repeat: Infinity, ease: 'easeInOut' } }}
    >
      {steam('M42 40 C34 32 50 28 42 18', 0)}
      {steam('M60 40 C52 32 68 28 60 16', 0.5)}
      {steam('M78 40 C70 32 86 28 78 18', 1)}
      <path d="M26 50 H94 V76 C94 94 80 104 60 104 C40 104 26 94 26 76 Z" fill="#ffb703" />
      <path d="M94 56 H100 C112 56 112 82 98 82 H93" fill="none" stroke="#ffb703" strokeWidth="8" strokeLinecap="round" />
      <ellipse cx="60" cy="50" rx="34" ry="7" fill="#5a2e1b" />
      <path d="M44 74 q6 8 12 0 M64 74 q6 8 12 0" fill="none" stroke="#14213d" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="60" cy="112" rx="38" ry="5" fill="#00000022" />
    </motion.svg>
  )
}
