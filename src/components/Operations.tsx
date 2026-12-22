import { useRef, useState } from 'react'
import { ArrowUpRight, Maximize2, X } from 'lucide-react'
import { useLang } from '../i18n/lang'
import catalog from '../assets/inmas-ficha.png'
import editor from '../assets/inmas-editor.png'
import phone from '../assets/inmas-movil.png'
import workshop from '../assets/hidro-taller.png'
import stock from '../assets/hidro-stock.png'
import order from '../assets/hidro-orden.png'
import tech from '../assets/hidro-tecnico.png'
import web from '../assets/p-hidrolavados.webp'
import mail from '../assets/g-inmas-correo-pqrs.webp'

type Pair = [string,string]
type Frame = [string,Pair,Pair]
type Story = {name:string; url:string; stack:string; lead:Pair; body:Pair; frames:Frame[]; mobile:Frame}
const inmas:Story={
 name:'INMAS de Colombia',url:'https://inmasdecolombia.com',stack:'Next.js · Cloudflare Workers · D1 · R2',
 lead:['Una ficha de producto, dos puntos de vista','One product, two perspectives'],
 body:['Desarrollé el panel donde el equipo de INMAS organiza productos, edita fotos y prepara fichas técnicas. En el catálogo, el comprador elige la cantidad y el tipo de despacho para solicitar una cotización por WhatsApp.','I built the admin panel where the INMAS team organizes products, edits photos and manages technical sheets. Buyers choose quantities and delivery options in the catalog to request a quote via WhatsApp.'],
 frames:[
 [editor,['Editor','Editor'],['El equipo actualiza la foto, la familia y la descripción de la torta de palmiste.','Staff update the photo, category and description of palm kernel cake.']],
 [catalog,['Vista del comprador','Buyer view'],['El comprador consulta el mismo producto, elige la unidad y lo agrega a su cotización.','The buyer checks the same product, chooses a unit and adds it to a quote.']],
 [mail,['Correos','Emails'],['Cuando llega una PQRS desde el sitio, el equipo recibe un correo con la referencia y el enlace para gestionarla. Datos ficticios.','When a request comes in, the team gets an email with its reference and a link to handle it. Sample data.']]],
 mobile:[phone,['Panel móvil','Mobile editor'],['La ficha también se puede editar y descargar en PDF desde el teléfono.','Staff can also edit the product and download its PDF from a phone.']]
}
const hidro:Story={
 name:'Hidrolavados Solution',url:'https://hidrolavados.com',stack:'Next.js · Supabase · Cloudflare Workers · Android',
 lead:['¿A qué reparación fue cada repuesto?','Which repair used each part?'],
 body:['En el negocio de mi familia convierto procesos del taller en software. Conecté la recepción de equipos con el inventario del taller. El buscador reconoce una referencia con o sin separadores y cada unidad queda identificada. La app Android abre la interfaz web para que los técnicos registren avances y fotos.','At my family’s business I turn workshop processes into software. I connected repair intake to workshop inventory. Search handles part numbers with or without punctuation, while each unit stays individually traceable. The Android app opens the technician web interface for progress updates and photos.'],
 frames:[
 [order,['Salida de repuesto','Part allocation'],['La orden 4521 es el destino de una manguera de alta presión. El formulario muestra qué unidad se va a descontar.','Order 4521 is the destination for a high-pressure hose. The form shows the item before it leaves inventory.']],
 [stock,['Inventario','Inventory'],['Buscar 63913540 encuentra la referencia 6.391-354.0. La tabla agrupa unidades y muestra en qué caja están.','Searching for 63913540 finds 6.391-354.0. The table groups units and shows their storage bins.']],
 [workshop,['Recepción','Intake'],['El taller abre la orden en cuatro pasos, desde los datos de contacto hasta las fotos del equipo.','The workshop opens an order in four steps, from contact details to equipment photos.']],
 [web,['Sitio público','Website'],['El cliente puede consultar los servicios del taller desde la web.','Customers can explore workshop services on the website.']]],
 mobile:[tech,['Técnicos','Technicians'],['La misma orden 4521 en la interfaz móvil. El técnico puede adjuntar fotos de recepción, diagnóstico y reparación.','The same order, 4521, in the mobile interface. Technicians can attach photos at intake, diagnosis and repair.']]
}
function StoryView({story:s}:{story:Story}){
 const en=useLang().lang==='en'
 const tr=(pair:Pair)=>pair[en?1:0]
 const [index,set]=useState(0)
 const [large,zoom]=useState<Frame>(s.frames[0])
 const dialog=useRef<HTMLDialogElement>(null)
 function figure(frame:Frame,mobile=false){
  return <figure className="min-w-0">
   <button aria-label={(en?'Enlarge ':'Ampliar ')+tr(frame[1])} onClick={()=>{zoom(frame);dialog.current?.showModal()}} className={'group relative flex w-full cursor-zoom-in items-start justify-center overflow-hidden rounded-lg border border-edge bg-panel '+(mobile?'':'aspect-[1.45]')}>
    <img src={frame[0]} alt={tr(frame[2])} className={mobile?'w-full':'h-full w-full object-contain'}/>
    <span className="absolute right-2 top-2 rounded bg-panel p-2 text-white group-hover:text-gold"><Maximize2 size={17}/></span>
   </button>
   <figcaption className="mt-3 text-sm leading-relaxed text-fog">{tr(frame[2])}</figcaption>
  </figure>
 }
 return <section className="mx-auto max-w-6xl px-5 pt-12">
  <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-sm text-gold">
   <span>{s.name}</span><a className="inline-flex items-center gap-1 underline underline-offset-4" target="_blank" rel="noopener noreferrer" href={s.url}>{en?'Visit site':'Visitar sitio'}<ArrowUpRight size={17}/></a>
  </div>
  <h1 className="mt-6 max-w-4xl text-5xl font-bold leading-none sm:text-7xl">{tr(s.lead)}</h1>
  <p className="mt-5 max-w-3xl text-lg leading-relaxed text-fog">{tr(s.body)}</p>
  <p className="mt-4 font-mono text-xs text-mint">{s.stack}</p>
  <div className="mt-10 grid items-start gap-7 md:grid-cols-[3.15fr_1fr]">
   <div className="min-w-0">
    <div className="mb-4 flex flex-wrap gap-x-5 gap-y-2">{s.frames.map((f,i)=>
     <button key={f[0]} aria-pressed={index===i} onClick={()=>set(i)} className="cursor-pointer border-b-2 border-transparent pb-2 text-sm font-semibold text-fog hover:text-white aria-pressed:border-gold aria-pressed:text-gold">{tr(f[1])}</button>)}</div>
    <div aria-live="polite">{figure(s.frames[index])}</div>
   </div>
   <div className="mx-auto w-full max-w-[300px]"><h2 className="mb-4 border-b-2 border-edge pb-2 font-sans text-sm font-semibold text-snow">{tr(s.mobile[1])}</h2>{figure(s.mobile,true)}</div>
  </div>
  <p className="mt-7 text-xs text-ink-faint">{s===hidro?(en?'Inventory and technician screens use fictional data in a local demo.':'Inventario e interfaz de técnicos con datos ficticios en una demo local.'):(en?'Screens from the training materials.':'Capturas del material de capacitación.')}</p>
  <dialog ref={dialog} aria-label={tr(large[1])} className="m-auto max-w-[96vw] rounded-lg bg-panel text-snow backdrop:bg-black/85" onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>
   <div className="flex items-center justify-between gap-3 p-3">{tr(large[1])}<button aria-label={en?'Close':'Cerrar'} className="cursor-pointer" onClick={()=>dialog.current?.close()}><X/></button></div>
   <img src={large[0]} alt={tr(large[2])} className="mx-auto max-h-[82dvh] max-w-full object-contain"/>
  </dialog>
 </section>
}
export function Inmas(){return <StoryView story={inmas}/>}
export function Hidro(){return <StoryView story={hidro}/>}
