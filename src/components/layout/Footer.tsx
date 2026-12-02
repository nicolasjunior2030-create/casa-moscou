import { getInstagramUrl, getWhatsappNumber, siteConfig } from '../../config/site'
import { Logo } from '../ui/Logo'
import { navLinks } from './nav'

const year = new Date().getFullYear()

export function Footer() {
  const whatsapp = getWhatsappNumber()
  const instagram = getInstagramUrl()

  return (
    <footer className="bg-ink text-cream">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col items-start gap-4">
          <Logo tone="light" />
          <p className="max-w-xs text-sm leading-relaxed text-cream/60">Cardápio oficial da Casa Moscou. Monte seu pedido e envie pelo WhatsApp.</p>
        </div>
        <nav aria-label="Rodapé" className="flex flex-col gap-2">
          <p className="mb-1 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-gold-light">Navegação</p>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="w-fit py-1 text-[0.95rem] text-cream/75 hover:text-cream">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex flex-col gap-2">
          <p className="mb-1 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-gold-light">Atendimento</p>
          {whatsapp && (
            <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="w-fit py-1 text-[0.95rem] text-cream/75 hover:text-cream">
              WhatsApp
            </a>
          )}
          {instagram && (
            <a href={instagram} target="_blank" rel="noopener noreferrer" className="w-fit py-1 text-[0.95rem] text-cream/75 hover:text-cream">
              Instagram
            </a>
          )}
        </div>
      </div>
      <div className="border-t border-cream/10">
        <p className="wrap py-5 text-[0.8rem] text-cream/45">
          © {year} {siteConfig.name}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
