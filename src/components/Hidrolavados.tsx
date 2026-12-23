import { useRef } from 'react'
import { ExternalLink } from 'lucide-react'
import { useLang } from '../i18n/lang'
import type { L } from '../i18n/lang'
import home from '../assets/p-hidrolavados.webp'
import guias from '../assets/hidro-guias.webp'
import alquiler from '../assets/hidro-alquiler.webp'
import hoy from '../assets/hidro-hoy.webp'
import ordenes from '../assets/hidro-ordenes.webp'
import orden from '../assets/hidro-orden.webp'
import repuestos from '../assets/hidro-repuestos.webp'
import historial from '../assets/hidro-historial.webp'
import alquileres from '../assets/hidro-alquileres.webp'
import caja from '../assets/hidro-caja.webp'
import seguimiento from '../assets/hidro-seguimiento.webp'
import movimientos from '../assets/hidro-movimientos.webp'
import appInicio from '../assets/hidro-app-inicio.webp'
import appFotos from '../assets/hidro-app-fotos.webp'
import corazones from '../assets/hidro-corazones.mp4'
import corazonesPoster from '../assets/hidro-corazones.webp'
import turbo from '../assets/hidro-turbo.mp4'
import turboPoster from '../assets/hidro-turbo.webp'
import huella from '../assets/hidro-huella.mp4'
import huellaPoster from '../assets/hidro-huella.webp'

const videos: { src: string; poster: string; title: L; text: L }[] = [
  {
    src: corazones, poster: corazonesPoster,
    title: { es: 'Dos corazones', en: 'Two hearts' },
    text: { es: 'Una hidrolavadora por dentro: el motor gira y tres pistones mueven el agua.', en: 'Inside a pressure washer: the motor spins and three pistons move the water.' },
  },
  {
    src: turbo, poster: turboPoster,
    title: { es: 'La lanza turbo', en: 'The turbo nozzle' },
    text: { es: 'Parecen diez chorros. En cámara lenta se ve que es uno solo girando.', en: 'It looks like ten jets. Slow motion shows a single one spinning.' },
  },
  {
    src: huella, poster: huellaPoster,
    title: { es: 'La huella', en: 'The paw print' },
    text: { es: 'Juan casi borra la huella de Coco. En sus dos primeros días pasó de 31 mil vistas en YouTube y 13 mil en Instagram.', en: 'Juan almost washes away Coco’s paw print. Within two days it passed 31K views on YouTube and 13K on Instagram.' },
  },
]

interface Module { title: L; lead: L; points: L[]; shots: { src: string; alt: L }[]; tall?: boolean }

const modules: Module[] = [
  {
    title: { es: 'Rastreo de la orden', en: 'Order tracking' },
    lead: {
      es: 'El cliente escribe el número de su orden y su cédula o teléfono, y ve en qué va su máquina sin tener que llamar al taller.',
      en: 'Customers enter their order number and ID or phone, and see how their machine is doing without calling the workshop.',
    },
    points: [
      { es: 'Ve cada movimiento con su fecha: recibido, en diagnóstico, cotizado, en reparación, listo.', en: 'Every step is dated: received, in diagnosis, quoted, in repair, ready.' },
      { es: 'Revisa la cotización ítem por ítem y la aprueba o la rechaza desde ahí. Si cambia, la versión anterior queda guardada.', en: 'They review the quote line by line and approve or reject it right there. When it changes, the previous version is kept.' },
      { es: 'Consulta sus fotos, lo que ya abonó y el saldo, y puede pagar en línea con Bold.', en: 'They can check photos, deposits and balance, and pay online through Bold.' },
      { es: 'La consulta se valida en el servidor. Quien no tenga los dos datos no ve nada, ni siquiera si la orden existe.', en: 'Lookups are validated on the server. Without both details, nobody can even tell whether an order exists.' },
    ],
    shots: [
      { src: seguimiento, alt: { es: 'Orden con saldo y cotización por aprobar', en: 'Order with balance and a quote to approve' } },
      { src: movimientos, alt: { es: 'Línea de tiempo de la orden', en: 'Order timeline' } },
    ],
    tall: true,
  },
  {
    title: { es: 'El día en el mostrador', en: 'The day at the counter' },
    lead: {
      es: 'El panel abre en «Hoy», con lo que hay que hacer. Lo pensé para alguien que está atendiendo a un cliente y no tiene tiempo de buscar en menús.',
      en: 'The panel opens on “Today”, showing what needs doing. I designed it for someone who is serving a customer and has no time to dig through menus.',
    },
    points: [
      { es: 'Un solo buscador encuentra reparaciones y alquileres por teléfono, nombre, número o serie.', en: 'A single search finds repairs and rentals by phone, name, number or serial.' },
      { es: 'Los pendientes llevan directo al paso que toca: una devolución vencida, una máquina lista, una cotización aprobada.', en: 'Pending items lead straight to the next step: an overdue return, a machine that is ready, an approved quote.' },
      { es: 'Cada área tiene su color, y los estados usan siempre los mismos: rojo es urgente, ámbar espera algo, verde está listo.', en: 'Each area has its own color, and statuses always mean the same: red is urgent, amber is waiting, green is ready.' },
    ],
    shots: [{ src: hoy, alt: { es: 'Pantalla Hoy del panel', en: 'Today screen in the panel' } }],
  },
  {
    title: { es: 'Reparaciones', en: 'Repairs' },
    lead: {
      es: 'Cada máquina avanza por seis etapas, desde que entra hasta que se entrega. La orden muestra solo lo que toca hacer en la etapa actual y explica qué falta para seguir.',
      en: 'Each machine moves through six stages, from intake to delivery. The order shows only what the current stage needs and explains what is missing to move on.',
    },
    points: [
      { es: 'Guarda cliente, equipo, serie, accesorios, técnico asignado, fecha de entrega y fotos de antes, durante y después.', en: 'It stores customer, machine, serial, accessories, assigned technician, due date and before, during and after photos.' },
      { es: 'La cotización suma mano de obra y repuestos, calcula el IVA y descuenta el abono.', en: 'Quotes add labor and parts, work out VAT and subtract the deposit.' },
      { es: 'Imprime la boleta, genera el PDF y deja listo el mensaje de WhatsApp con el enlace de rastreo.', en: 'It prints the receipt, generates the PDF and prepares a WhatsApp message with the tracking link.' },
      { es: 'Reconoce los equipos que vuelven, para prever repuestos y carga de trabajo.', en: 'It recognizes returning machines, which helps plan parts and workload.' },
    ],
    shots: [
      { src: ordenes, alt: { es: 'Lista de órdenes de reparación', en: 'Repair order list' } },
      { src: orden, alt: { es: 'Ficha de una orden en etapa de cotización', en: 'An order at the quote stage' } },
    ],
  },
  {
    title: { es: 'Repuestos e inventario', en: 'Parts and inventory' },
    lead: {
      es: 'El taller llevaba miles de repuestos en Excel. Ahora cada unidad física tiene su registro, y se sabe en qué caja, estante o vitrina está.',
      en: 'The workshop kept thousands of parts in Excel. Now every physical unit has its own record, down to the box, shelf or display case it sits in.',
    },
    points: [
      { es: 'Se busca por nombre, código o caja. Los puntos y las rayas del código no importan, así que «63913540» encuentra «6.391-354.0».', en: 'Search by name, code or box. Dots and dashes in codes are ignored, so “63913540” finds “6.391-354.0”.' },
      { es: 'Agrupa las piezas por familia, como retenes, válvulas o boquillas, aunque el Excel no traía categorías.', en: 'Parts are grouped into families such as seals, valves or nozzles, even though the spreadsheet had no categories.' },
      { es: 'Cada salida dice si fue para una reparación, con su número de orden, o para una venta de mostrador.', en: 'Every part taken out is logged against a repair order or a counter sale.' },
      { es: 'Al llegar mercancía reconoce las referencias que ya existen, para no duplicarlas.', en: 'When stock arrives it recognizes existing part numbers to avoid duplicates.' },
    ],
    shots: [
      { src: repuestos, alt: { es: 'Buscador de repuestos con ubicación y existencias', en: 'Parts search with location and stock' } },
      { src: historial, alt: { es: 'Historial de entradas y salidas de repuestos', en: 'History of parts in and out' } },
    ],
  },
  {
    title: { es: 'Alquileres', en: 'Rentals' },
    lead: {
      es: 'Muestra qué máquinas están en la calle, cuáles se vencen y cuánto se debe por los días extra.',
      en: 'It shows which machines are out, which are due and how much is owed for extra days.',
    },
    points: [
      { es: 'Cada alquiler queda ligado a una máquina física, con foto de cómo salió y de cómo volvió. Sin la foto de regreso no se puede cerrar.', en: 'Each rental is tied to a physical machine, with photos of how it left and how it came back. It cannot be closed without the return photo.' },
      { es: 'Un semáforo separa lo que va bien, lo que vence pronto y lo vencido, y calcula los días extra.', en: 'A traffic light separates what is on time, due soon and overdue, and works out the extra days.' },
      { es: 'El cliente puede pedir más días desde su portal y el taller decide si los aprueba.', en: 'Customers can request more days from their portal and the workshop decides whether to approve them.' },
    ],
    shots: [{ src: alquileres, alt: { es: 'Alquileres en la calle con semáforo de vencimiento', en: 'Active rentals with due-date status' } }],
  },
  {
    title: { es: 'Caja de efectivo', en: 'Cash register' },
    lead: {
      es: 'Un libro diario que se lee como el Excel al que ya estaban acostumbrados: qué fue, cuánto entró, cuánto salió y en cuánto va.',
      en: 'A daily ledger that reads like the spreadsheet they were used to: what it was, money in, money out and the running balance.',
    },
    points: [
      { es: 'El botón repite el valor en pesos antes de guardar, para notar un cero de más.', en: 'The button repeats the amount before saving, so an extra zero stands out.' },
      { es: 'Los días siguen siempre la hora de Colombia, aunque el servidor esté en otra zona.', en: 'Days always follow Colombian time, even though the server runs in another time zone.' },
    ],
    shots: [{ src: caja, alt: { es: 'Libro de caja del día', en: 'Daily cash ledger' } }],
  },
  {
    title: { es: 'La app de los técnicos', en: 'The technicians’ app' },
    lead: {
      es: 'Una app Android para trabajar junto a la máquina, sin ir hasta el computador. El técnico elige su nombre, busca la orden y registra lo que encontró.',
      en: 'An Android app for working next to the machine instead of walking to the computer. Technicians pick their name, find the order and log what they found.',
    },
    points: [
      { es: 'Toma fotos con la cámara o las sube de la galería, separadas en recepción, diagnóstico y reparada.', en: 'Take photos with the camera or upload them from the gallery, split into intake, diagnosis and repaired.' },
      { es: 'Escribe el diagnóstico y las notas, que quedan en la misma orden que se ve en el panel.', en: 'Write the diagnosis and notes, saved to the same order shown in the panel.' },
      { es: 'También crea órdenes y registra la salida y el regreso de los alquileres.', en: 'It also creates orders and logs rental check-outs and returns.' },
      { es: 'Las cuentas de los técnicos son aparte y no abren el panel administrativo.', en: 'Technician accounts are separate and cannot open the admin panel.' },
    ],
    shots: [
      { src: appInicio, alt: { es: 'Inicio de la app de técnicos', en: 'Technicians’ app home' } },
      { src: appFotos, alt: { es: 'Fotos por etapa en la app', en: 'Photos by stage in the app' } },
    ],
    tall: true,
  },
]

function Shot({ src, alt }: { src: string; alt: L }) {
  const { t } = useLang()
  return (
    <a href={src} target="_blank" rel="noopener noreferrer" title={t({ es: 'Ver en grande', en: 'View full size' })} className="block cursor-zoom-in overflow-hidden rounded-lg border border-edge transition-colors hover:border-gold">
      <img src={src} alt={t(alt)} loading="lazy" className="block w-full" />
    </a>
  )
}

export default function Hidrolavados() {
  const { t } = useLang()
  const reel = useRef<HTMLUListElement>(null)
  // un video a la vez, para que no se mezclen las voces
  const playOnly = (current: HTMLVideoElement) =>
    reel.current?.querySelectorAll('video').forEach((v) => v !== current && v.pause())

  return (
    <article id="hidrolavados" className="mx-auto max-w-6xl px-5 py-12">
      <p className="font-mono text-sm text-gold">{t({ es: 'Negocio familiar · Bucaramanga', en: 'Family business · Bucaramanga' })}</p>
      <h1 className="my-5 text-5xl font-bold text-snow [overflow-wrap:anywhere] sm:text-7xl">Hidrolavados</h1>
      <p className="max-w-3xl text-xl text-ink">
        {t({
          es: 'El taller de hidrolavadoras de mi papá, Kärcher Gold Partner, es el proyecto al que más cariño le he puesto. Hice el sitio, el sistema con el que trabaja el taller, la app de los técnicos y los videos de sus redes. Hoy el negocio aparece en Google, y hay gente que llega al local porque ya lo conoce de internet.',
          en: 'My dad’s pressure-washer workshop, a Kärcher Gold Partner, is the project closest to my heart. I built the website, the system the workshop runs on, the technicians’ app and the videos for its social media. The business now shows up on Google, and people walk in because they already know it from the internet.',
        })}
      </p>
      <a href="https://hidrolavados.com" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-2.5 font-semibold text-panel transition hover:bg-gold-soft">
        {t({ es: 'Visitar hidrolavados.com', en: 'Visit hidrolavados.com' })} <ExternalLink size={16} aria-hidden />
      </a>
      <img src={home} alt={t({ es: 'Inicio de hidrolavados.com', en: 'hidrolavados.com home page' })} className="mt-10 w-full border border-edge" />

      <h2 className="mt-20 text-4xl font-bold text-snow sm:text-5xl">{t({ es: 'Videos hechos con IA', en: 'Videos made with AI' })}</h2>
      <p className="mt-3 max-w-3xl text-fog">
        {t({
          es: 'Cuentan historias de barrio o explican cómo funciona una máquina en menos de 20 segundos. La IA ayuda a programar las escenas en Three.js y pone la voz. Yo dirijo la serie y decido qué se publica.',
          en: 'They tell neighborhood stories or explain how a machine works in under 20 seconds. AI helps code the Three.js scenes and provides the voice. I direct the series and decide what gets published.',
        })}
      </p>
      <ul ref={reel} className="mt-8 grid gap-6 sm:grid-cols-3">
        {videos.map((v) => (
          <li key={v.src} className="mx-auto w-full max-w-xs sm:max-w-none">
            <video
              src={v.src}
              poster={v.poster}
              controls
              playsInline
              preload="none"
              aria-label={t(v.title)}
              onPlay={(e) => playOnly(e.currentTarget)}
              className="aspect-[9/16] w-full rounded-lg border border-edge bg-panel object-cover"
            />
            <h3 className="mt-3 text-lg font-semibold text-snow">{t(v.title)}</h3>
            <p className="text-sm text-fog">{t(v.text)}</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-20 text-4xl font-bold text-snow sm:text-5xl">{t({ es: 'Que la gente lo encuentre', en: 'Helping people find it' })}</h2>
      <div className="mt-6 grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
        <img src={guias} loading="lazy" alt={t({ es: 'Guías del taller en hidrolavados.com', en: 'Workshop guides on hidrolavados.com' })} className="w-full border border-edge" />
        <p className="text-fog">
          {t({
            es: 'Publicamos 11 guías con las dudas que llegan por WhatsApp, como por qué una hidrolavadora pierde presión o bota agua por debajo. Cerca de la mitad de los clics que recibe el sitio desde Google entran por ahí. También conecté el catálogo con Google Merchant Center para que los precios se actualicen solos.',
            en: 'We published 11 guides answering questions customers send on WhatsApp, such as why a pressure washer loses pressure or leaks underneath. They bring in about half of the site’s clicks from Google. I also connected the catalog to Google Merchant Center so prices update automatically.',
          })}
        </p>
      </div>

      <h2 className="mt-20 text-4xl font-bold text-snow sm:text-5xl">{t({ es: 'El sistema por dentro', en: 'Inside the system' })}</h2>
      <p className="mt-3 max-w-3xl text-fog">
        {t({
          es: 'Con esto trabaja el taller todos los días. Las capturas son del sistema real con datos de ejemplo, para cuidar la información de los clientes.',
          en: 'This is what the workshop runs on every day. The screenshots show the real system with sample data, to protect customer information.',
        })}
      </p>
      {modules.map((m) => (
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
          <div className={`grid items-start gap-5 ${m.shots.length > 1 ? 'sm:grid-cols-2' : ''} ${m.tall ? '' : 'mt-6'}`}>
            {m.shots.map((x) => <Shot key={x.src} {...x} />)}
          </div>
        </section>
      ))}

      <section className="mt-12 border-t border-snow/30 pt-8">
        <h3 className="text-2xl font-semibold text-snow">{t({ es: 'El sitio público', en: 'The public website' })}</h3>
        <p className="mt-2 max-w-3xl text-lg text-ink">
          {t({
            es: 'Catálogo con precios, repuestos, agenda de citas y la flota de alquiler. Cada máquina muestra su tarifa y cuántas unidades hay libres hoy, y se puede filtrar por tipo, línea y conexión eléctrica.',
            en: 'Priced catalog, spare parts, appointment booking and the rental fleet. Each machine shows its rate and how many units are free today, with filters for type, range and power supply.',
          })}
        </p>
        <div className="mt-6"><Shot src={alquiler} alt={{ es: 'Flota de alquiler con filtros y disponibilidad', en: 'Rental fleet with filters and availability' }} /></div>
      </section>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-5 rounded-xl bg-panel p-6 sm:p-8">
        <p className="text-xl font-semibold text-snow">{t({ es: 'Está en línea y el taller lo usa a diario.', en: 'It is live and the workshop uses it daily.' })}</p>
        <a href="https://hidrolavados.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-3 font-semibold text-panel transition hover:bg-gold-soft">
          {t({ es: 'Visitar hidrolavados.com', en: 'Visit hidrolavados.com' })} <ExternalLink size={16} aria-hidden />
        </a>
      </div>
      <p className="mt-8 font-mono text-sm text-fog">Next.js · Supabase · Cloudflare Workers · Android · Three.js · ElevenLabs</p>
    </article>
  )
}
