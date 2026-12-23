import { useLang } from '../i18n/lang'

type L = { es: string; en: string }
export interface Module { title: L; lead: L; points: L[]; shots: { src: string; alt: L }[]; tall?: boolean }

export function Shot({ src, alt }: { src: string; alt: L }) {
  const { t } = useLang()
  return (
    <a href={src} target="_blank" rel="noopener noreferrer" title={t({ es: 'Ver en grande', en: 'View full size' })} className="block cursor-zoom-in overflow-hidden rounded-lg border border-edge transition-colors hover:border-gold">
      <img src={src} alt={t(alt)} loading="lazy" className="block w-full" />
    </a>
  )
}

/** Módulos de un sistema: qué resuelve cada parte, los detalles y sus capturas. */
export function Modules({ items }: { items: Module[] }) {
  const { t } = useLang()
  return (
    <>
      {items.map((m) => (
        <section key={m.title.es} className={`mt-12 border-t border-snow/30 pt-8 ${m.tall ? 'grid gap-8 lg:grid-cols-2' : ''}`}>
          <div className={m.tall ? '' : 'grid gap-x-10 lg:grid-cols-2'}>
            <div>
              <h3 className="text-2xl font-semibold text-snow">{t(m.title)}</h3>
              <p className="mt-2 text-lg text-ink">{t(m.lead)}</p>
            </div>
            <ul className={`list-disc space-y-2 pl-5 text-fog marker:text-gold ${m.tall ? 'mt-5' : 'mt-5 lg:mt-1'}`}>
              {m.points.map((p) => <li key={p.es}>{t(p)}</li>)}
            </ul>
          </div>
          {m.shots.length > 0 && <div className={`grid items-start gap-5 ${m.shots.length > 1 ? 'sm:grid-cols-2' : ''} ${m.tall ? '' : 'mt-6'}`}>
            {m.shots.map((x) => <Shot key={x.src} {...x} />)}
          </div>}
        </section>
      ))}
    </>
  )
}
