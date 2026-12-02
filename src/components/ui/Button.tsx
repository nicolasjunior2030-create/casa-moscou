import { motion, type HTMLMotionProps } from 'motion/react'
import type { ReactNode } from 'react'

type Variant = 'gold' | 'outline-light' | 'outline-dark' | 'dark'

const styles: Record<Variant, string> = {
  gold: 'bg-gold text-espresso hover:bg-gold-light shadow-[0_10px_30px_-10px_rgb(184_147_90/0.7)]',
  'outline-light': 'border border-cream/40 text-cream hover:border-gold-light hover:text-gold-light',
  'outline-dark': 'border border-espresso/25 text-espresso hover:border-gold-dark hover:text-gold-dark',
  dark: 'bg-espresso text-cream hover:bg-cocoa',
}

const base =
  'group relative inline-flex min-h-12 items-center justify-center gap-2.5 overflow-hidden whitespace-nowrap rounded-full px-7 text-[0.78rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 disabled:opacity-45'

type ButtonProps = HTMLMotionProps<'button'> & { variant?: Variant; children: ReactNode }
type LinkProps = HTMLMotionProps<'a'> & { variant?: Variant; children: ReactNode }

const tap = { scale: 0.97 }
const hover = { y: -2 }

export function Button({ variant = 'gold', className = '', children, ...rest }: ButtonProps) {
  return (
    <motion.button
      whileTap={rest.disabled ? undefined : tap}
      whileHover={rest.disabled ? undefined : hover}
      className={`${base} ${styles[variant]} ${className}`}
      {...rest}
    >
      <Shine />
      {children}
    </motion.button>
  )
}

export function ButtonLink({ variant = 'gold', className = '', children, ...rest }: LinkProps) {
  return (
    <motion.a whileTap={tap} whileHover={hover} className={`${base} ${styles[variant]} ${className}`} {...rest}>
      <Shine />
      {children}
    </motion.a>
  )
}

/** Brilho que atravessa o botão no hover. */
function Shine() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:translate-x-[400%] motion-reduce:hidden"
    />
  )
}
