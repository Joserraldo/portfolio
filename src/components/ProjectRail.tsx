import { useState } from 'react'
import { ArrowDownRight } from 'lucide-react'
import { useLang } from '../i18n/lang'
import { cases } from './Showcase'

/** Franja de proyectos: el activo se expande, los demás quedan como lomos de carpeta. */
export default function ProjectRail() {
  const { lang } = useLang()
  const es = lang === 'es'
  const [active, setActive] = useState(0)
  return (
    <div className="mt-16">
      <div className="mb-4 flex justify-between font-mono text-xs uppercase tracking-widest text-gold">
        <span>{es ? 'Lo que he construido' : 'What I have built'}</span>
        <span>0{active + 1} / 04</span>
      </div>
      <div className="flex flex-col gap-2 md:h-[340px] md:flex-row">
        {cases.map(([name, id, src, spanish, english], i) => {
          const open = i === active
          return (
            <a
              key={name}
              href={'#' + id}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`group relative overflow-hidden border border-snow/30 bg-panel transition-[flex-grow,border-color] duration-500 ease-out hover:border-gold focus-visible:border-gold motion-reduce:transition-none ${open ? 'md:grow-[4]' : 'md:grow'} md:basis-0`}
            >
              <img
                src={src}
                alt=""
                className={`h-44 w-full object-cover object-left-top transition-opacity duration-500 md:absolute md:inset-0 md:h-full ${open ? 'opacity-100' : 'md:opacity-25'}`}
              />
              <div className="relative flex items-end justify-between gap-3 bg-gradient-to-t from-panel via-panel/90 to-transparent p-4 md:absolute md:inset-x-0 md:bottom-0">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-gold">0{i + 1}</p>
                  <p className={`font-display font-bold uppercase leading-none text-snow ${open ? "text-3xl" : "text-2xl md:text-lg md:[overflow-wrap:anywhere]"}`}>{name}</p>
                  <p className={`text-sm text-fog transition-opacity ${open ? 'opacity-100' : 'md:opacity-0'}`}>
                    {es ? spanish : english}
                  </p>
                </div>
                <ArrowDownRight className="shrink-0 text-gold" aria-hidden />
              </div>
            </a>
          )
        })}
      </div>
    </div>
  )
}
