import { motion, type HTMLMotionProps } from 'motion/react'
import type { ReactNode } from 'react'

type Variant = 'solid' | 'outline' | 'solid-light' | 'outline-light'

const styles: Record<Variant, string> = {
  solid: 'bg-espresso text-cream hover:bg-cocoa',
  outline: 'border border-espresso/70 text-espresso hover:bg-espresso hover:text-cream',
  'solid-light': 'bg-cream text-espresso hover:bg-white',
  'outline-light': 'border border-cream/60 text-cream hover:bg-cream hover:text-espresso',
}

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-[3px] px-6 text-[0.95rem] font-medium transition-colors duration-200 disabled:opacity-40'

const tap = { scale: 0.98 }

export function Button({ variant = 'solid', className = '', children, ...rest }: HTMLMotionProps<'button'> & { variant?: Variant; children: ReactNode }) {
  return (
    <motion.button whileTap={rest.disabled ? undefined : tap} className={`${base} ${styles[variant]} ${className}`} {...rest}>
      {children}
    </motion.button>
  )
}

export function ButtonLink({ variant = 'solid', className = '', children, ...rest }: HTMLMotionProps<'a'> & { variant?: Variant; children: ReactNode }) {
  return (
    <motion.a whileTap={tap} className={`${base} ${styles[variant]} ${className}`} {...rest}>
      {children}
    </motion.a>
  )
}
