import { motion } from 'motion/react'

const EASE_OUT = [0.22, 1, 0.36, 1]

/**
 * Lightweight GPU-accelerated entrance wrapper for sections and cards.
 */
export function FadeIn({ children, delay = 0, duration = 0.32, y = 10, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
