import { MessageCircle } from 'lucide-react'
import { InstagramIcon } from '../ui/InstagramIcon'
import { getInstagramUrl, getWhatsappNumber, siteConfig } from '../../config/site'
import { Logo } from '../ui/Logo'
import { navLinks } from './nav'

const year = new Date().getFullYear()

export function Footer() {
  const instagram = getInstagramUrl()
  const whatsapp = getWhatsappNumber()

  return (
    <footer className="relative overflow-hidden bg-ink text-sand">
      <div className="hairline opacity-60" />
      <div className="container-luxe grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-5">
          <Logo tone="light" />
          <p className="max-w-xs text-sm leading-relaxed text-sand/60">
            Cardápio digital da {siteConfig.name}. Monte seu pedido e envie diretamente pelo WhatsApp.
          </p>
        </div>

        <nav aria-label="Rodapé" className="flex flex-col gap-3">
          <p className="eyebrow text-gold">Navegação</p>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="w-fit py-1 text-sm text-sand/75 transition-colors hover:text-gold-light">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-3">
          <p className="eyebrow text-gold">Contato</p>
          {whatsapp ? (
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-fit items-center gap-2 py-1 text-sm text-sand/75 hover:text-gold-light"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
          ) : null}
          {instagram ? (
            <a
              href={instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-fit items-center gap-2 py-1 text-sm text-sand/75 hover:text-gold-light"
            >
              <InstagramIcon size={16} /> Instagram
            </a>
          ) : null}
          {!whatsapp && !instagram && <p className="text-sm text-sand/45">Canais de contato em breve.</p>}
          <a href="#contato" className="w-fit py-1 text-sm text-sand/75 hover:text-gold-light">
            Ver todas as informações
          </a>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-luxe flex flex-col items-center justify-between gap-2 py-6 text-[0.7rem] uppercase tracking-[0.2em] text-sand/45 sm:flex-row">
          <span>
            © {year} {siteConfig.name}. Todos os direitos reservados.
          </span>
          <a href="#inicio" className="py-1 hover:text-gold-light">
            Voltar ao topo ↑
          </a>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="pointer-events-none select-none whitespace-nowrap text-center font-display text-[22vw] leading-[0.8] tracking-[0.05em] text-cream/[0.03]"
      >
        MOSCOU
      </p>
    </footer>
  )
}
