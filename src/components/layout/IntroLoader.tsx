import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Monogram } from '../ui/Logo'

const SEEN_KEY = 'casa-moscou:intro-seen'

function alreadySeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1'
  } catch {
    return false
  }
}

/** Abertura elegante (uma vez por sessão). Desativada com "reduzir movimento". */
export function IntroLoader() {
  const reduce = useReducedMotion()
  const [visible, setVisible] = useState(() => !alreadySeen())

  useEffect(() => {
    if (!visible || reduce) return
    const t = setTimeout(() => {
      setVisible(false)
      try {
        sessionStorage.setItem(SEEN_KEY, '1')
      } catch {
        /* ignora */
      }
    }, 1900)
    return () => clearTimeout(t)
  }, [visible, reduce])

  return (
    <AnimatePresence>
      {visible && !reduce && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[100] grid place-items-center bg-espresso"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div
              initial={{ scale: 0.6, opacity: 0, rotate: -30 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Monogram tone="light" className="h-20 w-20" />
            </motion.div>
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="display text-3xl tracking-[0.4em] text-cream"
              >
                CASA MOSCOU
              </motion.p>
            </div>
            <motion.span
              className="hairline w-40"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
