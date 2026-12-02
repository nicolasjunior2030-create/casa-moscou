import { useState } from 'react'

const palettes: Record<string, { from: string; to: string; accent: string }> = {
  sobremesas: { from: '#2c1810', to: '#5a2f1d', accent: '#e2b874' },
  proteinas: { from: '#3a1a12', to: '#7a3a22', accent: '#f0c48a' },
  outros: { from: '#1f2e2a', to: '#3f5a50', accent: '#cfe0c8' },
}
const fallback = { from: '#2c1810', to: '#4a2a1c', accent: '#e2b874' }

interface Props {
  name: string
  categorySlug?: string
  categoryName?: string
  imageUrl: string | null
  size?: 'card' | 'hero' | 'thumb'
  className?: string
}

/**
 * Foto do produto quando existir; sem foto, uma "etiqueta" da casa
 * (selo com o nome do produto sobre a cor da categoria).
 */
export function ProductVisual({ name, categorySlug, categoryName, imageUrl, size = 'card', className = '' }: Props) {
  const [failed, setFailed] = useState(false)

  if (imageUrl && !failed) {
    return (
      <div className={`relative overflow-hidden bg-cream-2 ${className}`}>
        <img
          src={imageUrl}
          alt={name}
          loading={size === 'hero' ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>
    )
  }

  const p = palettes[categorySlug ?? ''] ?? fallback
  // Selo: dimensionado pela largura no celular (card horizontal) e pela altura nas telas maiores.
  const ring =
    size === 'hero' ? 'h-[78%]' : size === 'thumb' ? 'w-[86%]' : 'w-[84%] sm:w-auto sm:h-[74%]'
  const title =
    size === 'hero' ? 'text-[2.4rem] sm:text-5xl' : size === 'thumb' ? 'text-[0.8rem]' : 'text-[1.02rem] sm:text-[1.7rem]'
  const compact = size === 'thumb'

  return (
    <div
      role="img"
      aria-label={name}
      className={`relative grid place-items-center overflow-hidden ${className}`}
      style={{ background: `radial-gradient(120% 90% at 30% 20%, ${p.to}, ${p.from})` }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: `repeating-linear-gradient(135deg, ${p.accent} 0 1px, transparent 1px 14px)` }}
      />
      <div
        className={`relative grid aspect-square ${ring} place-items-center rounded-full border transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
        style={{ borderColor: `${p.accent}80`, boxShadow: `inset 0 0 0 6px transparent, inset 0 0 0 7px ${p.accent}33` }}
      >
        <div className="flex flex-col items-center px-[10%] text-center" style={{ color: p.accent }}>
          {!compact && (
            <span className={`text-[0.58rem] font-bold tracking-[0.42em] opacity-80 ${size === 'card' ? 'hidden sm:block' : ''}`}>CASA MOSCOU</span>
          )}
          <span className={`serif ${title} mt-1 leading-[1.05] text-cream`}>{name}</span>
          {!compact && categoryName && (
            <span className={`mt-2 text-[0.6rem] font-bold uppercase tracking-[0.3em] opacity-80 ${size === 'card' ? 'hidden sm:block' : ''}`}>{categoryName}</span>
          )}
        </div>
      </div>
    </div>
  )
}
