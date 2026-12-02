interface LogoProps {
  tone?: 'light' | 'dark'
  className?: string
  showMonogram?: boolean
}

/** Marca CASA MOSCOU: monograma em anel dourado + logotipo tipográfico. */
export function Logo({ tone = 'dark', className = '', showMonogram = true }: LogoProps) {
  const text = tone === 'light' ? 'text-cream' : 'text-espresso'
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {showMonogram && <Monogram tone={tone} className="h-9 w-9 shrink-0" />}
      <span className={`flex flex-col leading-none ${text}`}>
        <span className="font-display text-[1.35rem] font-semibold tracking-[0.28em]">CASA</span>
        <span className="mt-0.5 flex items-center gap-1.5 font-sans text-[0.6rem] font-semibold tracking-[0.55em] text-gold">
          MOSCOU
        </span>
      </span>
    </span>
  )
}

export function Monogram({ tone = 'dark', className = '' }: { tone?: 'light' | 'dark'; className?: string }) {
  const fill = tone === 'light' ? '#f7f1e7' : '#1e1510'
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="none" stroke="#b8935a" strokeWidth="1.2" />
      <circle cx="32" cy="32" r="26" fill="none" stroke="#b8935a" strokeWidth="0.6" opacity="0.6" />
      <path d="M32 2.5 L34 5 L32 7.5 L30 5Z M32 56.5 L34 59 L32 61.5 L30 59Z" fill="#b8935a" />
      <text
        x="32"
        y="40"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="22"
        fontWeight="600"
        letterSpacing="0.5"
        fill={fill}
      >
        CM
      </text>
    </svg>
  )
}
