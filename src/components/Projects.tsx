import { motion } from 'framer-motion'
import {
  ArrowRight,
  Bot,
  Brain,
  Briefcase,
  Building2,
  Bus,
  NotebookPen,
  Satellite,
  ShoppingBag,
  ClipboardList,
  Code2,
  Dog,
  Download,
  Egg,
  ExternalLink,
  Expand,
  X,
  Factory,
  Gamepad2,
  GraduationCap,
  Hash,
  HeartPulse,
  Lock,
  Music,
  Play,
  Radio,
  Rocket,
  Shirt,
  Smartphone,
  Sparkles,
  Stethoscope,
  Truck,
  Wallet,
  Wrench,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useRef, useState } from 'react'
import { categories, copy, projects } from '../data/content'
import type { Project, ProjectCategory } from '../data/content'
import { extra } from '../data/slides'
import metaEs from '../assets/s-meta-es.webp'
import metaEn from '../assets/s-meta-en.webp'
import { useLang } from '../i18n/lang'
import { ACCENT } from './accents'
import { fadeUp, stagger, viewport } from './motion'

const ICONS: Record<Project['icon'], LucideIcon> = {
  bus: Bus,
  factory: Factory,
  graduation: GraduationCap,
  clipboard: ClipboardList,
  download: Download,
  wallet: Wallet,
  android: Smartphone,
  gamepad: Gamepad2,
  radio: Radio,
  heart: HeartPulse,
  wrench: Wrench,
  shirt: Shirt,
  egg: Egg,
  tooth: Stethoscope,
  truck: Truck,
  sparkles: Sparkles,
  music: Music,
  dog: Dog,
  hash: Hash,
  store: ShoppingBag,
  bot: Bot,
  city: Building2,
  satellite: Satellite,
  notebook: NotebookPen,
}

const CAT_ICONS = { briefcase: Briefcase, rocket: Rocket, brain: Brain, radio: Radio, wrench: Wrench }

function Card({ p }: { p: Project }) {
  const { t } = useLang()
  const dialog = useRef<HTMLDialogElement>(null)
  const detail = p.name==='INMAS de Colombia'?'#inmas':p.name==='Hidrolavados Solution'?'#hidrolavados':p.name==='The Mazon'?'#mazon':p.name==='Solar Shield'?'#solar':undefined
  const target = detail || p.url || p.code
  const [frame,showFrame]=useState(0)
  const more = Object.entries(extra).find(([k]) => p.name.startsWith(k))?.[1]
  const slides = [...(p.name === 'Koralion' ? [{ src: t({ es: metaEs, en: metaEn }), label: { es: 'Meta Tech Provider', en: 'Meta Tech Provider' } }] : []), ...(p.gallery ?? (p.shot ? [{ src: p.shot, label: { es: p.name, en: p.name } }] : [])), ...(more?.slides ?? [])]
  const total = slides.length
  const visible = slides[frame]
  const rail = useRef<HTMLDivElement>(null)
  const move=(d:number)=>showFrame(i=>(i+d+total)%total)
  const slide=(d:number)=>{ const el=rail.current; if(!el)return; const i=(Math.round(el.scrollLeft/el.clientWidth)+d+total)%total; el.scrollTo({left:i*el.clientWidth,behavior:'smooth'}) }
  const [shown, setShown] = useState(0)
  const step=(key:string)=>{ if(total>1&&key==='ArrowRight')move(1); if(total>1&&key==='ArrowLeft')move(-1) }
  const enlarge = t({es: 'Ampliar', en: 'Enlarge'})
  const open = (i: number) => { showFrame(i); dialog.current?.showModal() }
  const fit = p.fit || more?.contain ? 'object-contain bg-[#16191f]' : 'object-cover object-top'
  const Icon = ICONS[p.icon]
  const a = ACCENT[p.accent]
  const [playing, setPlaying] = useState(false)

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-edge bg-panel transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-snow/60">
      {p.video ? (
        playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${p.video}?autoplay=1`}
            title={p.name}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="block aspect-[16/10] w-full border-b border-edge"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`${t(copy.projects.playVideo)}: ${p.name}`}
            className="relative block aspect-[16/10] w-full overflow-hidden border-b border-edge"
          >
            <img src={`https://i.ytimg.com/vi/${p.video}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-panel transition-transform duration-200 group-hover:scale-110">
                <Play size={24} aria-hidden />
              </span>
            </span>
          </button>
        )
      ) : p.shot ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-edge">
          <div ref={rail} onScroll={e => setShown(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
            className="flex h-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]">
            {slides.map((x, i) => {
              const img = <img src={x.src} alt={t(x.label)} loading="lazy" className={'block h-full w-full ' + (i === 0 && !more?.contain ? (p.fit ? 'object-contain bg-[#16191f]' : 'object-cover object-top') : fit)} />
              return target
                ? <a key={x.src} className="block h-full w-full shrink-0 snap-center" href={target} aria-label={p.name} tabIndex={i === shown ? 0 : -1} target={detail?"_self":"_blank"} rel="noopener noreferrer">{img}</a>
                : <button type="button" key={x.src} className="block h-full w-full shrink-0 cursor-zoom-in snap-center" aria-label={enlarge+' '+p.name} tabIndex={i === shown ? 0 : -1} onClick={() => open(i)}>{img}</button>
            })}
          </div>
          {total > 1 && <>
            {([[-1, 'left-2', '‹', { es: 'Captura anterior', en: 'Previous screenshot' }], [1, 'right-2', '›', { es: 'Captura siguiente', en: 'Next screenshot' }]] as const).map(([d, side, mark, label]) =>
              <button key={d} type="button" onClick={() => slide(d)} aria-label={t(label) + ' · ' + p.name}
                className={'absolute top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/65 text-2xl leading-none text-white hover:text-gold ' + side}>{mark}</button>)}
            <div aria-hidden className="pointer-events-none absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/65 px-2 py-1.5">
              {slides.map((x, i) => <span key={x.src} className={'h-1.5 w-1.5 rounded-full ' + (i === shown ? 'bg-gold' : 'bg-white/50')} />)}
            </div>
          </>}
          {p.illustration && <span className="pointer-events-none absolute top-2 left-2 rounded bg-black/80 px-2 py-1 text-xs text-white">{t({es:'Ilustración IA',en:'AI illustration'})}</span>}
          <button className="absolute right-2 bottom-2 cursor-zoom-in rounded bg-black/75 p-2 text-white hover:text-gold" aria-label={enlarge+' · '+p.name} onClick={()=>open(shown)}><Expand size={18}/></button>
          <dialog ref={dialog} onKeyDown={e=>step(e.key)} aria-label={p.name} className="m-auto max-h-[94dvh] max-w-[94vw] rounded-lg bg-panel text-snow backdrop:bg-black/85" onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>
            <div className="flex items-center justify-between gap-6 px-4 py-2">
              <strong>{p.name}</strong>
              <button className="cursor-pointer p-2" aria-label={t({es:'Cerrar',en:'Close'})} onClick={()=>dialog.current?.close()}><X size={22}/></button>
            </div>
            <img loading="lazy" src={visible?.src} className="mx-auto max-h-[68dvh] max-w-full object-contain" alt={visible?t(visible.label):p.name}/>
            {total>1 && <div className="flex items-center justify-center gap-5 pt-3">
              <button className="cursor-pointer rounded border border-edge px-4 py-1 hover:text-gold" aria-label={t({es:'Anterior',en:'Previous'})} onClick={()=>move(-1)}>←</button>
              <span className="font-mono text-sm" aria-live="polite">{frame+1} / {total}</span>
              <button className="cursor-pointer rounded border border-edge px-4 py-1 hover:text-gold" aria-label={t({es:'Siguiente',en:'Next'})} onClick={()=>move(1)}>→</button>
            </div>}
            {total>1 && <div className="flex flex-wrap justify-center gap-2 p-3">{slides.map(({src,label},i)=><button key={src} className="cursor-pointer rounded border border-edge px-3 py-2 text-sm aria-pressed:bg-gold aria-pressed:text-panel" aria-pressed={i===frame} onClick={()=>showFrame(i)}>{t(label)}</button>)}</div>}
          </dialog>
        </div>
      ) : (
        <div className={`flex aspect-[16/10] w-full items-center justify-center border-b border-edge bg-void/50 ${a.text}`}>
          <Icon size={52} strokeWidth={1.25} aria-hidden className="transition-transform duration-300 group-hover:scale-110" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-4">
        <p className={`flex items-center gap-1.5 text-xs font-semibold ${a.text}`}>
          <Icon size={14} aria-hidden /> {t(p.kind)}
        </p>
        <h3 className="mt-1.5 text-lg font-semibold text-snow">{target ? <a className="hover:text-gold" href={target} target={detail?"_self":"_blank"} rel="noopener noreferrer">{p.name}</a> : p.name}</h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-fog">{t(p.blurb)}</p>
        {p.posters && (
          <a href={detail} aria-label={t({ es: 'Ver los videos', en: 'Watch the videos' })} className="mt-4 grid grid-cols-3 gap-3">
            {p.posters.map((src) => (
              <span key={src} className="relative block overflow-hidden rounded border border-edge">
                <img src={src} alt="" loading="lazy" className="aspect-[4/5] w-full object-cover" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-panel"><Play size={18} aria-hidden /></span>
                </span>
              </span>
            ))}
          </a>
        )}
        <p className="mt-3 font-mono text-[11px] text-ink-faint">{p.tech}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-edge pt-3 text-sm">
          {detail && <a className={'inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gold px-5 py-2.5 font-semibold text-panel transition hover:bg-gold-soft'+(p.posters?' text-base sm:w-auto':'')} href={detail}>{t({es:'Ver el caso completo',en:'See the full case study'})} <ArrowRight size={17} aria-hidden /></a>}
          {total>1 && <button className="cursor-pointer font-semibold text-gold hover:underline" onClick={()=>open(shown)}>{total} {t({es:'capturas',en:'screenshots'})}</button>}
          {p.url && (
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-gold hover:text-gold-soft">
              <ExternalLink size={14} aria-hidden /> {t(copy.projects.visit)}
            </a>
          )}
          {p.code && (
            <a href={p.code} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-fog hover:text-snow">
              <Code2 size={14} aria-hidden /> {t(copy.projects.viewCode)}
            </a>
          )}
          {p.building && (
            <span className="inline-flex items-center gap-1.5 text-fog">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-mint" aria-hidden /> {t(copy.projects.building)}
            </span>
          )}
          {p.isPrivate && (
            <span className="inline-flex items-center gap-1.5 text-ink-faint">
              <Lock size={13} aria-hidden /> {t(copy.projects.privateCode)}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const { t } = useLang()
  const [cat, setCat] = useState<ProjectCategory>(() => {
    const initial = new URLSearchParams(location.search).get('category')
    return categories.find(c => c.id === initial)?.id ?? 'custom'
  })
  function changeCategory(id: ProjectCategory) {
    setCat(id)
    setAll(false)
    const url = new URL(location.href)
    url.searchParams.set('category', id)
    url.hash = 'projects'
    history.replaceState(history.state, '', url)
  }
  const [all, setAll] = useState(false)
  const current = categories.find((c) => c.id === cat)!
  const list = projects.filter((p) => p.cat === cat)

  return (
    <section id="projects" className="scroll-mt-20 border-t border-edge bg-panel/50">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <motion.header variants={stagger()} initial="hidden" whileInView="show" viewport={viewport}>
          <motion.h2 variants={fadeUp} className="text-5xl font-bold text-snow sm:text-6xl">
            {t(copy.projects.title)}
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-2 text-fog">
            {t(copy.projects.lead)}
          </motion.p>
        </motion.header>

        <div role="tablist" aria-label={t(copy.projects.title)} className="mt-8 flex flex-wrap gap-2">
          {categories.map((c) => {
            const Icon = CAT_ICONS[c.icon]
            const on = c.id === cat
            const n = projects.filter((p) => p.cat === c.id).length
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => changeCategory(c.id)}
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-semibold transition-colors ${
                  on ? 'border-gold bg-gold text-panel' : 'border-edge bg-panel/70 text-fog hover:border-snow/60 hover:text-snow'
                }`}
              >
                <Icon size={16} aria-hidden /> {t(c.label)} <span className="font-mono text-xs opacity-75">{n}</span>
              </button>
            )
          })}
        </div>

        <p className="mt-4 text-fog">{t(current.blurb)}</p>

        <div key={cat} role="tabpanel" className="rise mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <div key={p.name} className={(p.posters ? 'sm:col-span-2 lg:row-span-2 ' : '') + (all || i < 3 ? '' : i < 6 ? 'max-sm:hidden' : 'hidden')}>
              <Card p={p} />
            </div>
          ))}
        </div>
        {list.length > 3 && (
          <button type="button" aria-expanded={all} onClick={() => setAll((v) => !v)}
            className={'mx-auto mt-8 block cursor-pointer rounded-lg border border-snow/50 px-6 py-2.5 text-sm font-semibold text-snow hover:border-gold hover:text-gold' + (list.length > 6 ? '' : ' sm:hidden')}>
            {all ? t({ es: 'Ver menos', en: 'Show less' }) : t({ es: 'Ver los ' + list.length + ' proyectos', en: 'Show all ' + list.length + ' projects' })}
          </button>
        )}
      </div>
    </section>
  )
}
