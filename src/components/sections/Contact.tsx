import { motion } from 'motion/react'
import { Clock, MapPin, MessageCircle } from 'lucide-react'
import type { ComponentType, ReactNode } from 'react'
import { InstagramIcon } from '../ui/InstagramIcon'
import { getInstagramUrl, getWhatsappNumber, siteConfig } from '../../config/site'
import { SectionHeading } from '../ui/SectionHeading'

function formatPhone(digits: string) {
  const m = digits.match(/^55(\d{2})(\d{4,5})(\d{4})$/)
  return m ? `(${m[1]}) ${m[2]}-${m[3]}` : `+${digits}`
}

export function Contact() {
  const whatsapp = getWhatsappNumber()
  const instagram = getInstagramUrl()
  const handle = siteConfig.instagramHandle.replace(/^@/, '')

  return (
    <section id="contato" className="relative overflow-hidden bg-espresso py-24 text-cream sm:py-32">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgb(184_147_90/0.18),transparent_60%)]" />
      <div className="container-luxe relative flex flex-col gap-14">
        <SectionHeading tone="light" eyebrow="Contato" title="Fale com a casa" intro="Canais oficiais de atendimento da Casa Moscou." />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <ContactCard index={0} icon={MessageCircle} title="WhatsApp">
            {whatsapp ? (
              <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-gold-light hover:underline">
                {formatPhone(whatsapp)}
              </a>
            ) : (
              <Pending />
            )}
          </ContactCard>

          <ContactCard index={1} icon={InstagramIcon} title="Instagram">
            {instagram ? (
              <a href={instagram} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-gold-light hover:underline">
                @{handle}
              </a>
            ) : (
              <Pending />
            )}
          </ContactCard>

          <ContactCard index={2} icon={MapPin} title="Endereço">
            {siteConfig.address.length ? (
              <address className="not-italic">
                {siteConfig.address.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </address>
            ) : (
              <Pending />
            )}
          </ContactCard>

          <ContactCard index={3} icon={Clock} title="Horários">
            {siteConfig.openingHours.length ? (
              <dl className="flex flex-col gap-1">
                {siteConfig.openingHours.map((h) => (
                  <div key={h.days}>
                    <dt className="text-sand/60">{h.days}</dt>
                    <dd>{h.hours}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <Pending />
            )}
          </ContactCard>
        </div>
      </div>
    </section>
  )
}

function Pending() {
  return <span className="text-sand/45">Informação em breve</span>
}

function ContactCard({ icon: Icon, title, children, index }: { icon: ComponentType<{ size?: number; strokeWidth?: number }>; title: string; children: ReactNode; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.8, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="group flex flex-col gap-5 rounded-2xl border border-cream/10 bg-cream/[0.03] p-7 transition-colors hover:border-gold/40"
    >
      <span className="grid h-12 w-12 place-items-center rounded-full border border-gold/40 text-gold-light transition-colors group-hover:bg-gold group-hover:text-espresso">
        <Icon size={20} strokeWidth={1.5} />
      </span>
      <div>
        <h3 className="eyebrow text-gold">{title}</h3>
        <div className="mt-2 text-[0.95rem] leading-relaxed text-sand/90">{children}</div>
      </div>
    </motion.div>
  )
}
