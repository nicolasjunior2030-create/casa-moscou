import { getInstagramUrl, getWhatsappNumber, siteConfig } from '../../config/site'
import { Logo } from '../ui/Logo'
import { navLinks } from './nav'

const year = new Date().getFullYear()

export function Footer() {
  const whatsapp = getWhatsappNumber()
  const instagram = getInstagramUrl()

  return (
    <footer className="bg-espresso text-cream">
      <div className="wrap flex flex-col gap-8 py-12 sm:flex-row sm:items-start sm:justify-between">
        <Logo />
        <nav aria-label="Rodapé" className="flex flex-wrap gap-x-8 gap-y-2 text-[0.95rem] text-cream/80">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="py-1 hover:text-cream">
              {l.label}
            </a>
          ))}
          {whatsapp && (
            <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="py-1 hover:text-cream">
              WhatsApp
            </a>
          )}
          {instagram && (
            <a href={instagram} target="_blank" rel="noopener noreferrer" className="py-1 hover:text-cream">
              Instagram
            </a>
          )}
        </nav>
      </div>
      <div className="border-t border-cream/15">
        <p className="wrap py-5 text-sm text-cream/55">
          © {year} {siteConfig.name}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
