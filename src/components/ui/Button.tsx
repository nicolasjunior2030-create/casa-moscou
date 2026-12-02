import { motion, type HTMLMotionProps } from 'motion/react'
import type { ReactNode } from 'react'

type Variant = 'solid' | 'caramel' | 'outline' | 'outline-light' | 'light'

const styles: Record<Variant, string> = {
  solid: 'bg-espresso text-cream hover:bg-cocoa',
  caramel: 'bg-caramel text-white hover:bg-gold-dark',
  outline: 'border-[1.5px] border-espresso text-espresso hover:bg-espresso hover:text-cream',
  'outline-light': 'border-[1.5px] border-cream/70 text-cream hover:bg-cream hover:text-espresso',
  light: 'bg-cream text-espresso hover:bg-white',
}

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 text-[0.92rem] font-bold transition-colors duration-200 disabled:opacity-40'

const tap = { scale: 0.97 }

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
