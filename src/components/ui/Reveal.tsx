import { motion, type HTMLMotionProps } from 'motion/react'

/** Aparição suave ao entrar na tela. Desligada com "reduzir movimento" (MotionConfig). */
export function Reveal({ delay = 0, children, ...rest }: HTMLMotionProps<'div'> & { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
