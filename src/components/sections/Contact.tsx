import { MessageCircle } from 'lucide-react'
import { getInstagramUrl, getWhatsappNumber, siteConfig } from '../../config/site'
import { ButtonLink } from '../ui/Button'
import { Reveal } from '../ui/Reveal'

function formatPhone(digits: string) {
  const m = digits.match(/^55(\d{2})(\d{4,5})(\d{4})$/)
  return m ? `(${m[1]}) ${m[2]}-${m[3]}` : `+${digits}`
}

export function Contact() {
  const whatsapp = getWhatsappNumber()
  const instagram = getInstagramUrl()
  const handle = siteConfig.instagramHandle.replace(/^@/, '')
  const pending = [
    !instagram && 'Instagram',
    !siteConfig.address.length && 'endereço',
    !siteConfig.openingHours.length && 'horários',
  ].filter(Boolean) as string[]

  return (
    <section id="contato" className="bg-cream py-20 sm:py-28">
      <div className="wrap">
        <Reveal className="overflow-hidden rounded-[1.75rem] bg-espresso text-cream">
          <div className="grid gap-10 p-8 sm:p-12 md:grid-cols-2 md:items-center">
            <div>
              <p className="label text-gold-light">Contato</p>
              <h2 className="serif mt-2 text-5xl leading-[1.02]">Fale com a Casa Moscou</h2>
              {whatsapp && (
                <ButtonLink href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" variant="caramel" className="mt-8">
                  <MessageCircle size={18} /> Chamar no WhatsApp
                </ButtonLink>
              )}
            </div>
            <dl className="flex flex-col">
              <Row term="WhatsApp">
                {whatsapp ? (
                  <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                    {formatPhone(whatsapp)}
                  </a>
                ) : (
                  <span className="text-cream/50">Em breve</span>
                )}
              </Row>
              {instagram && (
                <Row term="Instagram">
                  <a href={instagram} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                    @{handle}
                  </a>
                </Row>
              )}
              {siteConfig.address.length > 0 && (
                <Row term="Endereço">
                  <address className="not-italic">
                    {siteConfig.address.map((l) => (
                      <span key={l} className="block">{l}</span>
                    ))}
                  </address>
                </Row>
              )}
              {siteConfig.openingHours.length > 0 && (
                <Row term="Horários">
                  {siteConfig.openingHours.map((h) => (
                    <span key={h.days} className="block">
                      {h.days}: {h.hours}
                    </span>
                  ))}
                </Row>
              )}
              {pending.length > 0 && (
                <p className="pt-4 text-sm text-cream/55">{pending.join(', ').replace(/^./, (c) => c.toUpperCase())}: em breve.</p>
              )}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Row({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1 border-b border-cream/15 py-4 sm:flex-row sm:gap-6">
      <dt className="w-28 shrink-0 pt-1 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-gold-light">{term}</dt>
      <dd className="text-[1.05rem]">{children}</dd>
    </div>
  )
}
