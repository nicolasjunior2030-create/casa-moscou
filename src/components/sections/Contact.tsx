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
    <section id="contato" className="border-t border-sand py-16 sm:py-24">
      <div className="wrap grid gap-10 md:grid-cols-2 md:gap-16">
        <Reveal>
          <h2 className="serif text-5xl">Contato</h2>
          {whatsapp && (
            <ButtonLink href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="mt-8">
              Chamar no WhatsApp
            </ButtonLink>
          )}
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="flex flex-col">
            <Row term="WhatsApp">
              {whatsapp ? (
                <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                  {formatPhone(whatsapp)}
                </a>
              ) : (
                <span className="text-taupe">Em breve</span>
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
          </dl>
          {pending.length > 0 && (
            <p className="mt-4 text-sm text-taupe">
              {pending.join(', ').replace(/^./, (c) => c.toUpperCase())}: em breve.
            </p>
          )}
        </Reveal>
      </div>
    </section>
  )
}

function Row({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1 border-b border-sand py-4 sm:flex-row sm:gap-6">
      <dt className="label w-28 shrink-0 pt-1">{term}</dt>
      <dd className="text-[1.05rem]">{children}</dd>
    </div>
  )
}
