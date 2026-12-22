import plan from '../assets/solar-plan.png'
import { ArrowUpRight } from 'lucide-react'
import { useLang } from '../i18n/lang'
import { cases } from '../data/cases'
import mars from '../assets/solar-juego.png'

export default function Work({index,select}:{index:number,select:(index:number)=>void}){
  const {lang}=useLang()
  const es=lang==='es'
  const [name,id,src]=cases[index]
  return <section id="work" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
    <h2 className="mb-8 text-5xl font-bold sm:text-6xl">{es?'Proyectos destacados':'Selected work'}</h2>
    <div className="grid items-center gap-6 md:grid-cols-[1fr_1.42fr] md:gap-12">
      <div>{cases.map(([title,key,,spanish,english],i)=>
        <button key={key} onClick={()=>select(i)} aria-pressed={index===i}
          className="flex w-full cursor-pointer items-center gap-4 border-t border-snow/25 py-3 text-left text-fog hover:text-snow aria-pressed:text-gold">
          <span className="font-mono text-xs">0{i+1}</span>
          <span><strong className="block text-lg">{title}</strong><span className="text-sm">{es?spanish:english}</span></span>
        </button>)}</div>
      <a className="group min-w-0" href={'#'+id} aria-live="polite">
        <img key={src} src={src} alt="" className="rise aspect-video w-full border border-snow/40 bg-panel object-contain"/>
        <span className="mt-3 flex items-center justify-between font-semibold text-gold group-hover:underline">{es?'Ver caso':'View case study'} · {name}<ArrowUpRight/></span>
      </a>
    </div>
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
