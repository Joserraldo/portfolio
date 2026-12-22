import {useEffect, useRef, useState} from 'react'
import {ArrowDownRight} from 'lucide-react'
import {useLang} from '../i18n/lang'
import crm from '../assets/cde-inicio-admin.webp'
import calendar from '../assets/calaut-agenda-v2.webp'
import map from '../assets/bt-panel-admin-mapa.webp'
import chat from '../assets/p-unab360.webp'

export const cases: [string,string,string,string,string][] = [
  ['CDE Conecta','agents',crm,'TRAKATRA · 1.er puesto en el UNAB Venture Challenge','TRAKATRA · UNAB Venture Challenge winner'],
  ['Calaut.pro','flagship',calendar,'Mi SaaS de reservas para negocios','My booking SaaS for service businesses'],
  ['BUCARATRANSIT','transit',map,'Rutas en vivo y pagos con QR','Live routes and QR payments'],
  ['UNAB 360','automation',chat,'Asistente académico con 18 herramientas MCP','Academic assistant with 18 MCP tools'],
]

export default function Showcase(){
  const {lang} = useLang()
  const [index,select] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const es = lang==='es'
  const [name,id,src,spanish,english] = cases[index]
  useEffect(()=>{
    const el=root.current!
    if(matchMedia('(prefers-reduced-motion: reduce), (max-width: 767px)').matches) return
    let cancelled=false
    let dispose: (()=>void)|undefined
    import('./screen').then(({mount})=>{
      if(!cancelled) dispose=mount(el,src)
    }).catch(()=>{}) // The underlying screenshot remains usable without WebGL.
    return ()=>{ cancelled=true; dispose?.() }
  },[src])
  return <div className="min-w-0">
    <div className="flex justify-between font-mono text-xs uppercase tracking-widest text-gold">
      <span>{es?'Proyectos destacados':'Selected projects'}</span> 0{index+1} / 04
    </div>
    <a href={'#'+id} className="group block my-4">
      <div ref={root} className="relative aspect-video bg-panel ring-1 ring-snow/30 shadow-2xl">
        <img className="size-full object-contain" src={src} alt={name}/>
      </div>
      <div aria-live="polite" className="mt-5">
        <div className="flex justify-between text-2xl font-bold group-hover:text-gold">{name}<ArrowDownRight/></div>
        <p className="text-fog text-sm">{es?spanish:english}</p>
      </div>
    </a>
    <div className="grid grid-cols-4 gap-2">{cases.map(([label,,image],i)=>
      <button key={label} type="button" aria-label={label} aria-pressed={index===i} onClick={()=>select(i)}
        className="cursor-pointer border-b-4 border-transparent pb-2 opacity-65 hover:opacity-100 aria-pressed:border-gold aria-pressed:opacity-100">
        <img src={image} alt="" className="w-full aspect-video object-cover"/>
      </button>)}</div>
  </div>
}
