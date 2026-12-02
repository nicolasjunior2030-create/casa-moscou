import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { introWillPlay, markIntroSeen } from './intro'

/** Abertura: nome da casa sobre uma linha que se desenha; depois a tela sobe. */
export function IntroLoader() {
  const [visible, setVisible] = useState(introWillPlay)

  useEffect(() => {
    if (!visible) return
    const t = window.setTimeout(() => {
      setVisible(false)
      markIntroSeen()
    }, 1500)
    return () => window.clearTimeout(t)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-espresso text-cream"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          onClick={() => setVisible(false)}
        >
          <div className="flex flex-col items-center">
            <div className="overflow-hidden pb-2">
              <motion.p
                className="serif text-[3.2rem] leading-none sm:text-7xl"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                Casa Moscou
              </motion.p>
            </div>
            <motion.span
              className="mt-4 block h-px w-48 origin-left bg-gold-light"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.p
              className="label mt-4 text-gold-light"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.75 }}
            >
              Cardápio
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
