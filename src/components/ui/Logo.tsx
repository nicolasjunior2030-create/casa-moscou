/** Logotipo: CASA em versalete espaçado sobre MOSCOU em serifa. */
export function Logo({ tone = 'dark', className = '' }: { tone?: 'dark' | 'light'; className?: string }) {
  const main = tone === 'light' ? 'text-cream' : 'text-espresso'
  return (
    <span className={`inline-flex flex-col items-center leading-none ${className}`}>
      <span className="text-[0.62rem] font-bold tracking-[0.5em] text-caramel">CASA</span>
      <span className={`serif -mt-0.5 text-[1.75rem] tracking-[0.06em] ${main}`}>MOSCOU</span>
    </span>
  )
}
