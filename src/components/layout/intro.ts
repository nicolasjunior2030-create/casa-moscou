const SEEN_KEY = 'casa-moscou:intro-seen'

function computeShouldPlay(): boolean {
  if (typeof window === 'undefined') return false
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return sessionStorage.getItem(SEEN_KEY) !== '1'
  } catch {
    return false
  }
}

/** Decidido uma vez no carregamento: a abertura toca uma vez por sessão. */
export const introWillPlay = computeShouldPlay()

/** Atraso (s) para as animações do topo começarem depois da abertura. */
export const INTRO_OFFSET = introWillPlay ? 1.35 : 0

export function markIntroSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, '1')
  } catch {
    /* armazenamento indisponível: ignora */
  }
}
