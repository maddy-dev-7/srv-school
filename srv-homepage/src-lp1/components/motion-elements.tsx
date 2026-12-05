import type { ReactNode } from 'react'
import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'

export function HeroImage(props: HTMLMotionProps<'img'>) {
  const reduce = useReducedMotion()
  return <motion.img {...props} initial={reduce ? false : { scale: 1.045 }}
    animate={{ scale: 1 }} transition={{ duration: reduce ? 0 : 1.15, ease: [0.22, 1, 0.36, 1] }} />
}

export function AdmissionActions({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()
  return <motion.div className="admission-actions" initial={reduce ? false : { y: 14, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.55 }}
    transition={{ duration: reduce ? 0 : 0.45 }}>{children}</motion.div>
}

