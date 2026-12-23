import { motion, useReducedMotion } from 'framer-motion'
import {
  BarChart3,
  ExternalLink,
  Lock,
  PenLine,
  Sprout,
  Trophy,
  Upload,
  Workflow,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { conecta, copy } from '../data/content'
import { useLang } from '../i18n/lang'
import { ACCENT } from './accents'
import { fadeUp, stagger, viewport } from './motion'
import teamPhoto from '../assets/hackathon-premio.webp'
import importacion from '../assets/cde-importado.webp'
import ficha from '../assets/cde-ficha360.webp'
import estudiante from '../assets/cde-estudiante.webp'
import citas from '../assets/cde-citas.webp'
import eventos from '../assets/cde-eventos.webp'
import asistente from '../assets/cde-asistente.webp'
import lumi from '../assets/cde-lumi.webp'
import portal from '../assets/cde-portal.webp'
import orgs from '../assets/cde-organizaciones.webp'
import bitacora from '../assets/cde-bitacora.webp'
import { Modules, type Module } from './CaseModules'

const modules: Module[] = [
  {
    title: { es: 'Importar el Excel y ordenar los datos', en: 'Importing and cleaning the spreadsheet' },
    lead: { es: 'La información de las empresas vivía en un libro de unas 30 hojas. Migra lo recibe tal como está y lo convierte en fichas.', en: 'Company information lived in a workbook of around 30 sheets. Migra takes it as it is and turns it into records.' },
    points: [
      { es: 'Unifica los formatos de NIT y documento, y une las empresas repetidas.', en: 'It unifies tax ID and document formats and merges duplicate companies.' },
      { es: 'Lo incompleto entra marcado «por completar» en vez de perderse.', en: 'Incomplete rows come in marked “to complete” instead of being lost.' },
      { es: 'Una importación se deshace completa con un clic. Si el archivo es conocido, no necesita modelo.', en: 'An import can be fully undone in one click. Known files need no model at all.' },
    ],
    shots: [
      { src: importacion, alt: { es: 'Resultado de una importación', en: 'Import results' } },
    ],
  },
  {
    title: { es: 'La historia de cada empresa', en: 'Each company’s story' },
    lead: { es: 'La ficha 360 reúne citas, eventos, proyectos con estudiantes, brechas y compromisos, para que un asesor llegue a la reunión con contexto.', en: 'The 360 profile brings together meetings, events, student projects, gaps and commitments, so advisors arrive with context.' },
    points: [
      { es: 'El plan de acción reparte tareas con fecha y muestra el avance.', en: 'The action plan sets dated tasks and shows progress.' },
      { es: 'Los estudiantes consultores ven las brechas que les tocan, sin los datos de contacto de la empresa.', en: 'Student consultants see the gaps assigned to them, without the company’s contact details.' },
    ],
    shots: [
      { src: ficha, alt: { es: 'Ficha 360 y plan de acción', en: '360 profile and action plan' } },
      { src: estudiante, alt: { es: 'Vista del estudiante consultor', en: 'Student consultant view' } },
    ],
  },
  {
    title: { es: 'Citas y eventos', en: 'Meetings and events' },
    lead: { es: 'La agenda y los eventos alimentan la ficha, sin volver a digitar nada.', en: 'Meetings and events feed the profile, with nothing typed twice.' },
    points: [
      { es: 'El empresario elige entre los horarios libres del asesor.', en: 'Founders choose from the advisor’s open slots.' },
      { es: 'Cada inscrito recibe un código QR y la asistencia se registra en la entrada.', en: 'Each attendee gets a QR code, and attendance is logged at the door.' },
    ],
    shots: [
      { src: citas, alt: { es: 'Agenda de citas', en: 'Meeting schedule' } },
      { src: eventos, alt: { es: 'Eventos con código QR', en: 'Events with QR codes' } },
    ],
  },
  {
    title: { es: 'Indicadores y contenido', en: 'Metrics and content' },
    lead: { es: 'Nova contesta preguntas con gráficas y Lumi prepara borradores para el blog.', en: 'Nova answers questions with charts and Lumi prepares blog drafts.' },
    points: [
      { es: 'El modelo escoge el indicador y el servidor lo calcula. El resultado se descarga en CSV.', en: 'The model picks the metric and the server calculates it. Results download as CSV.' },
      { es: 'Ningún texto de Lumi se publica sin que alguien lo revise y lo apruebe.', en: 'Nothing Lumi writes goes live until someone reviews and approves it.' },
    ],
    shots: [
      { src: asistente, alt: { es: 'Nova responde con una gráfica', en: 'Nova answers with a chart' } },
      { src: lumi, alt: { es: 'Borradores de Lumi para el blog', en: 'Blog drafts by Lumi' } },
    ],
  },
  {
    title: { es: 'El portal del empresario', en: 'The founder portal' },
    lead: { es: 'Completar la ficha, asistir y cumplir compromisos suma puntos. Así el emprendedor avanza y el centro mantiene sus datos al día.', en: 'Completing the profile, showing up and meeting commitments earns points. Founders move forward and the center keeps its data current.' },
    points: [
      { es: 'Hay cuatro niveles, de Semilla a Árbol, y cada uno desde Brote tiene certificado.', en: 'There are four levels, from Seed to Tree, with a certificate for each one from Sprout up.' },
      { es: 'Los puntos salen de acciones comprobadas, como una cita atendida o una asistencia con QR.', en: 'Points come from verified actions, such as an attended meeting or a QR check-in.' },
    ],
    shots: [
      { src: portal, alt: { es: 'Portal con niveles y retos', en: 'Portal with levels and challenges' } },
    ],
  },
  {
    title: { es: 'Varias organizaciones y control de datos', en: 'Several organizations and data control' },
    lead: { es: 'Cada organización trabaja con sus propios datos y cada perfil ve solo lo que le corresponde.', en: 'Each organization works with its own data, and each role sees only what it should.' },
    points: [
      { es: 'La bitácora guarda quién hizo cada cambio y no se puede borrar.', en: 'The activity log records who made each change and cannot be deleted.' },
      { es: 'Al modelo no le llegan datos de contacto.', en: 'Contact details are never sent to the model.' },
    ],
    shots: [
      { src: orgs, alt: { es: 'Organizaciones con datos separados', en: 'Organizations with separate data' } },
      { src: bitacora, alt: { es: 'Bitácora y autorización de datos', en: 'Activity log and data consent' } },
    ],
  },
]

const AGENT_ICONS: Record<string, LucideIcon> = {
  upload: Upload,
  sprout: Sprout,
  chart: BarChart3,
  pen: PenLine,
}

function Router() {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const [active, setActive] = useState(2)
  const [auto, setAuto] = useState(true)
  const agent = conecta.agents[active]
  const a = ACCENT[agent.accent]

  useEffect(() => {
    if (!auto || reduce) return
    const id = setInterval(() => setActive((i) => (i + 1) % conecta.agents.length), 4500)
    return () => clearInterval(id)
  }, [auto, reduce])

  return (
    <div className="grid gap-5 lg:grid-cols-[0.9fr_auto_1.1fr]">
      {/* preguntas */}
      <div role="group" aria-label={t(copy.conecta.routerTitle)} className="flex flex-col gap-2">
        {conecta.agents.map((ag, i) => (
          <button
            key={ag.id}
            type="button"
            aria-pressed={active === i}
            onClick={() => {
              setActive(i)
              setAuto(false)
            }}
            className={`rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
              active === i ? 'border-gold bg-gold text-panel font-semibold' : 'border-edge bg-panel/70 text-fog hover:border-snow/60 hover:text-snow'
            }`}
          >
            {t(ag.question)}
          </button>
        ))}
      </div>

      {/* enrutador */}
      <div className="flex items-center justify-center lg:flex-col">
        <div className="relative flex h-24 w-24 flex-col items-center justify-center gap-1 rounded-full border-2 border-gold bg-panel text-gold">
          <Workflow size={24} aria-hidden />
          <span className="text-xs font-semibold">{t(copy.conecta.routerNode)}</span>
          <motion.span
            key={active}
            aria-hidden
            initial={{ scale: 1, opacity: 0.7 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 rounded-full border-2 border-gold"
          />
        </div>
      </div>

      {/* especialistas y resultado */}
      <div className="flex flex-col gap-3">
        <ul className="grid grid-cols-4 gap-2">
          {conecta.agents.map((ag, i) => {
            const Icon = AGENT_ICONS[ag.icon]
            const on = active === i
            return (
              <li
                key={ag.id}
                className={`flex flex-col items-center gap-1 rounded-lg border px-1 py-2.5 transition-all duration-300 ${
                  on ? `border-current bg-panel ${ACCENT[ag.accent].text}` : 'border-edge/70 text-ink-faint'
                }`}
              >
                <Icon size={20} aria-hidden />
                <span className="text-xs font-semibold">{ag.name}</span>
              </li>
            )
          })}
        </ul>

        <div key={agent.id} className="rise min-h-48 rounded-lg border border-edge bg-panel p-4" aria-live="polite">
            <p className={`text-base font-semibold ${a.text}`}>
              {agent.name}: {t(agent.job)}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-fog">{t(agent.result)}</p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-ink-faint">{t(copy.conecta.sample)}</p>
            <pre className="mt-1 overflow-x-auto font-mono text-xs leading-relaxed text-snow">
{`{ "experto": "${agent.id === 'migra' ? 'migracion' : agent.id}",
  "intencion": "${agent.intent}" }`}
            </pre>
            <p className="mt-2 text-xs text-fog">→ {t(agent.engine)}</p>
        </div>
      </div>
    </div>
  )
}

function Tokens() {
  const { t } = useLang()
  return (
    <div className="rounded-lg border border-edge bg-panel/70 p-5">
      <h4 className="text-base font-semibold text-snow">{t(copy.conecta.tokensTitle)}</h4>
      <div className="mt-4 space-y-4">
        <div>
          <p className="flex justify-between gap-3 text-sm text-fog">
            <span>{t(copy.conecta.tokensFull)}</span>
            <span className="font-mono text-snow">~55.000</span>
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={viewport}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="mt-1.5 h-4 origin-left bg-coral"
          />
        </div>
        <div>
          <p className="flex justify-between gap-3 text-sm text-fog">
            <span>{t(copy.conecta.tokensRouter)}</span>
            <span className="font-mono text-gold">~280</span>
          </p>
          <div className="mt-1.5 h-4 w-1 bg-gold" />
        </div>
      </div>
      <p className="mt-4 text-sm text-fog">{t(copy.conecta.tokensNote)}</p>
      <p className="mt-2 text-sm text-fog">{t(copy.conecta.reliability)}</p>
    </div>
  )
}

export default function Conecta() {
  const { t } = useLang()

  return (
    <section id="agents" className="scroll-mt-20 border-y border-edge bg-panel/50">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <motion.header variants={stagger()} initial="hidden" whileInView="show" viewport={viewport}>
          <motion.p variants={fadeUp} className="flex items-center gap-2 text-sm font-semibold text-gold">
            <Trophy size={16} aria-hidden /> {t(copy.conecta.kicker)}
          </motion.p>
          <motion.h2 variants={fadeUp} className="mt-3 text-6xl font-extrabold text-snow sm:text-7xl">
            {t(copy.conecta.title)}
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 max-w-2xl text-lg leading-relaxed text-fog">
            {t(copy.conecta.lead)}
          </motion.p>
          <motion.div variants={fadeUp} className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href={conecta.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-2.5 text-sm font-semibold text-panel transition hover:bg-gold-soft"
            >
              {t(copy.conecta.cta)} <ExternalLink size={15} aria-hidden />
            </a>
            <span className="inline-flex items-center gap-1.5 text-sm text-fog">
              <Lock size={14} aria-hidden /> {t(copy.conecta.privateCode)}
            </span>
          </motion.div>
          <motion.ul variants={fadeUp} className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-edge py-6 sm:grid-cols-4">
            {conecta.facts.map((f) => (
              <li key={f.value}>
                <p className="font-display text-5xl font-bold text-gold">{f.value}</p>
                <p className="text-sm text-fog">{t(f.label)}</p>
              </li>
            ))}
          </motion.ul>
        </motion.header>

        <div className="mt-16 grid gap-x-10 gap-y-4 lg:grid-cols-2">
          <h3 className="text-4xl font-bold text-snow">{t({ es: 'De CRM a CRM agéntico', en: 'From CRM to agentic CRM' })}</h3>
          <div className="space-y-4 text-lg leading-relaxed text-fog">
            <p>
              {t({
                es: 'Un CRM guarda clientes, citas y oportunidades, pero alguien tiene que llenarlo y consultarlo. En un CRM agéntico, también llamado ARM (Agentic Relationship Management), los agentes hacen parte de ese trabajo.',
                en: 'A CRM stores customers, meetings and opportunities, but someone has to fill it in and look things up. In an agentic CRM, also called ARM (Agentic Relationship Management), agents take on part of that work.',
              })}
            </p>
            <p>
              {t({
                es: 'En CDE Conecta, un enrutador reparte cada petición entre cuatro especialistas: importar datos, buscar empresas, calcular indicadores y redactar. Cande, la quinta, orienta a los visitantes del sitio público. El código valida lo que decide el modelo, y las personas aprueban lo que se publica.',
                en: 'In CDE Conecta, a router hands each request to one of four specialists: importing data, finding companies, calculating metrics and writing. Cande, the fifth agent, guides visitors on the public site. Code validates what the model decides, and people approve what gets published.',
              })}
            </p>
          </div>
        </div>

        <div className="mt-16">
          <h3 className="text-2xl font-bold text-snow">{t(copy.conecta.routerTitle)}</h3>
          <p className="mt-1 max-w-2xl text-fog">{t(copy.conecta.routerLead)}</p>
          <div className="mt-6">
            <Router />
          </div>
          <div className="mt-5">
            <Tokens />
          </div>
        </div>

        <div className="mt-16">
          <h3 className="text-4xl font-bold text-snow">{t({ es: 'El producto por dentro', en: 'Inside the product' })}</h3>
          <p className="mt-2 text-fog">{t(copy.conecta.syntheticNote)}</p>
          <Modules items={modules} />
        </div>

        <div className="mt-16">
          <h3 className="text-2xl font-bold text-snow">{t(copy.conecta.teamTitle)}</h3>
          <div className="mt-5 grid items-center gap-8 lg:grid-cols-[1.25fr_1fr]">
            <figure>
              <img
                src={teamPhoto}
                alt={t(copy.conecta.teamPhoto)}
                loading="lazy"
                className="block aspect-[3/2] w-full rounded-lg border border-edge object-cover object-[center_75%]"
              />
              <figcaption className="mt-2 text-sm text-fog">{t(copy.conecta.teamPhoto)}</figcaption>
            </figure>
            <div>
              <ul className="grid gap-4 sm:grid-cols-2">
                {conecta.team.map((m) => (
                  <li key={m.name} className="border-l-2 border-gold pl-3">
                    <p className="font-semibold text-snow">{m.name}</p>
                    <p className="text-sm text-fog">{t(m.role)}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-fog">{t(copy.conecta.teamNote)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
