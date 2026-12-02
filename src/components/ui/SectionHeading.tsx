import { Reveal, RevealText } from './Reveal'

interface Props {
  eyebrow: string
  title: string
  intro?: string
  align?: 'center' | 'left'
  tone?: 'dark' | 'light'
}

export function SectionHeading({ eyebrow, title, intro, align = 'center', tone = 'dark' }: Props) {
  const center = align === 'center'
  return (
    <div className={`flex flex-col gap-4 ${center ? 'items-center text-center' : 'items-start'}`}>
      <Reveal className="flex items-center gap-3">
        <span className="diamond" />
        <span className="eyebrow">{eyebrow}</span>
        <span className="diamond" />
      </Reveal>
      <h2 className={`display text-[2.6rem] sm:text-6xl ${tone === 'light' ? 'text-cream' : 'text-espresso'}`}>
        <RevealText text={title} />
      </h2>
      {intro && (
        <Reveal delay={0.15}>
          <p className={`max-w-xl text-[0.95rem] leading-relaxed ${tone === 'light' ? 'text-sand/80' : 'text-brown'}`}>
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  )
}
