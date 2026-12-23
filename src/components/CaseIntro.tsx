import type { ReactNode } from 'react'
import { ExternalLink } from 'lucide-react'
import { useLang } from '../i18n/lang'
import { Shot } from './CaseModules'

type L = { es: string; en: string }
interface Props {
  kicker: L
  title: string
  lead: L
  url: string
  cover: { src: string; alt: L }
  heading: L
  note: L
  extras: { title: L; body: L }[]
  stack: string
  children: ReactNode
}

/** Estructura de un caso de cliente: presentación, portada, módulos y cierre. */
export default function CaseIntro({ kicker, title, lead, url, cover, heading, note, extras, stack, children }: Props) {
  const { t } = useLang()
  return (
    <article className="mx-auto max-w-6xl px-5 py-12">
      <p className="font-mono text-gold">{t(kicker)}</p>
      <h1 className="mt-4 text-5xl font-bold text-snow sm:text-7xl">{title}</h1>
      <p className="mt-5 max-w-3xl text-xl text-ink">{t(lead)}</p>
      <a href={url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-3 font-semibold text-panel transition hover:bg-gold-soft">
        {t({ es: 'Visitar', en: 'Visit' })} {url.replace('https://', '')} <ExternalLink size={16} aria-hidden />
      </a>
      <div className="mt-10"><Shot {...cover} /></div>

      <h2 className="mt-20 text-4xl font-bold text-snow sm:text-5xl">{t(heading)}</h2>
      <p className="mt-3 max-w-3xl text-fog">{t(note)}</p>
      {children}

      <ul className="mt-12 grid gap-8 border-t border-snow/30 pt-8 sm:grid-cols-3">
        {extras.map((x) => (
          <li key={x.title.es}>
            <h3 className="text-xl font-semibold text-snow">{t(x.title)}</h3>
            <p className="mt-2 text-fog">{t(x.body)}</p>
          </li>
        ))}
      </ul>
      <p className="mt-10 font-mono text-sm text-gold">{stack}</p>
    </article>
  )
}
