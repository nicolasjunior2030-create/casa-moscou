import { motion, useReducedMotion } from 'motion/react'

const words = ['Sobremesas', 'Proteínas 120g', 'Outros', 'Casa Moscou']

export function Marquee() {
  const reduce = useReducedMotion()
  const row = [...words, ...words]
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-gold/20 bg-ink py-4">
      <motion.div
        className="flex w-max gap-10"
        animate={reduce ? undefined : { x: ['0%', '-50%'] }}
        transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
      >
        {[...row, ...row].map((w, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl italic text-sand/70">
            {w}
            <span className="diamond opacity-70" />
          </span>
        ))}
      </motion.div>
    </div>
  )
}
