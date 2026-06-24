import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'
import { cn } from '../utils/cn.js'

export function SectionWrapper({
  as: Comp = 'section',
  className,
  children,
  id,
}) {
  const reduce = usePrefersReducedMotion()

  return (
    <motion.div
      id={id}
      className={cn('py-20', className)}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={reduce ? undefined : { once: true, amount: 0.12 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <Comp>{children}</Comp>
    </motion.div>
  )
}

