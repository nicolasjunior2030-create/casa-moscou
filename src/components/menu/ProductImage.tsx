import { useState } from 'react'
import { assetUrl } from '../../lib/assets'
import { Monogram } from '../ui/Logo'

/** Imagem do produto com carregamento preguiçoso e fallback elegante. */
export function ProductImage({ src, alt, className = '' }: { src: string | null; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)

  if (!src || failed) {
    return (
      <div className={`grid place-items-center bg-espresso ${className}`} role="img" aria-label={alt}>
        <Monogram tone="light" className="h-14 w-14 opacity-60" />
      </div>
    )
  }
  return (
    <img
      src={assetUrl(src)}
      alt={alt}
      loading="lazy"
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={`${className} transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
    />
  )
}
