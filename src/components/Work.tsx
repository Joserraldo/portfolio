import plan from '../assets/solar-plan.png'
import { ArrowRight } from 'lucide-react'
import { useLang } from '../i18n/lang'
import { cases, classProject } from '../data/cases'
import mars from '../assets/solar-juego.png'

export default function Work(){
  const es=useLang().lang==='es'
  return <section id="work" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
    <h2 className="mb-2 text-5xl font-bold sm:text-6xl">{es?'Proyectos destacados':'Selected work'}</h2>
    <p className="mb-8 text-fog">{es?'Toca uno para ver el caso con capturas.':'Open one to see the case study with screenshots.'}</p>
    <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
      {cases.map(([name,id,src,esLine,enLine,esTag,enTag],i)=>
        <a key={id} href={'#'+id} className={'group flex w-[82%] shrink-0 snap-center flex-col overflow-hidden rounded-lg border border-edge bg-panel transition hover:-translate-y-1 hover:border-gold sm:w-auto'+(i===0?' lg:col-span-2':'')}>
          <div className={'relative aspect-video w-full overflow-hidden'+(i===0?' lg:aspect-auto lg:min-h-64 lg:flex-1':'')}>
            <img src={src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"/>
          </div>
          <div className="flex flex-1 flex-col p-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-mint">{es?esTag:enTag}</p>
            <h3 className="mt-1 flex items-center justify-between gap-2 text-xl font-semibold text-snow group-hover:text-gold">{name}</h3>
            <p className="mt-1 mb-4 text-sm text-fog">{es?esLine:enLine}</p>
            <span className="mt-auto flex items-center justify-center gap-2 rounded-lg bg-gold px-4 py-2.5 font-semibold text-panel transition group-hover:bg-gold-soft">{es?'Ver el caso':'See the case'} <ArrowRight size={17} aria-hidden/></span>
          </div>
        </a>)}
    </div>
    <a href={'#'+classProject[1]} className="group mt-6 flex flex-col gap-4 rounded-lg border border-edge p-4 transition hover:border-gold sm:flex-row sm:items-center">
      <img src={classProject[2]} alt="" loading="lazy" className="aspect-video w-full rounded object-cover object-top sm:w-40"/>
      <div className="flex-1">
        <p className="font-mono text-[11px] uppercase tracking-wider text-mint">{es?classProject[5]:classProject[6]}</p>
        <h3 className="mt-1 text-lg font-semibold text-snow group-hover:text-gold">{classProject[0]}</h3>
        <p className="text-sm text-fog">{es?classProject[3]:classProject[4]}</p>
      </div>
      <span className="inline-flex items-center gap-2 font-semibold text-gold">{es?'Ver el proyecto':'See the project'} <ArrowRight size={17} aria-hidden/></span>
    </a>
  </section>
}

export function Solar(){
  const es=useLang().lang==='es'
  return <section id="solar" className="mx-auto max-w-5xl px-5 py-12">
    <p className="font-mono text-gold">NASA Space Apps Challenge · 2026</p>
    <h1 className="my-6 text-7xl font-bold">Solar Shield</h1>
    <p className="max-w-2xl text-xl">{es?'¿Qué harías si una tormenta solar amenazara tu base en Marte? En el cráter Jezero, cada jugador consulta a su tripulación y decide cómo proteger la base.':'What would you do if a solar storm threatened your Mars base? At Jezero Crater, players consult their crew and decide how to protect the base.'}</p>
    <img src={mars} alt="Solar Shield" className="my-8 w-full"/>
    <div className="grid gap-6 sm:grid-cols-2">
      <p>{es?'En un equipo de seis, trabajé en los diálogos de los especialistas, la integración del juego, las pruebas y el despliegue.':'In a team of six, I worked on specialist dialogue, game integration, testing and deployment.'}</p>
      <p>{es?'En Colonia en Marte, el jugador toma decisiones en seis capítulos y desbloquea tres expediciones. El progreso se guarda en el navegador.':'In Mars Colony, players make decisions over six chapters and unlock three bonus expeditions. Progress is saved in the browser.'}</p>
    </div>
    <img loading="lazy" src={plan} alt={es?"Costo de cada plan en móvil":"Plan costs on mobile"} className="mt-8 w-full"/>
    <p className="my-6 font-mono text-sm text-fog">Three.js · TypeScript · Vite · Cloudflare Workers</p>
    <div className="flex gap-6 font-semibold text-gold"><a href="https://solar-shield.web-ap.workers.dev">{es?'Jugar':'Play'} ↗</a><a href="https://github.com/Joserraldo/nasa-space-apps-2026">GitHub ↗</a></div>
  </section>
}
