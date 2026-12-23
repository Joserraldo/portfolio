import web from '../assets/g-mazon-web.webp'
import leads from '../assets/mazon-leads.webp'
import racha from '../assets/mazon-racha.webp'
import store from '../assets/g-mazon-mazonstore.webp'
import pagos from '../assets/mazon-pagos.webp'
import medallas from '../assets/mazon-medallas.webp'
import CaseIntro from './CaseIntro'
import { Modules, type Module } from './CaseModules'

const mazon: Module[] = [
  {
    title: { es: 'Tienda y pagos', en: 'Store and payments' },
    lead: { es: 'El cliente elige servicios sueltos o arma un combo, y el precio se calcula en el servidor. Paga con Bold o con el saldo de su billetera.', en: 'Customers pick single services or build a bundle, and the server works out the price. They pay through Bold or with their wallet balance.' },
    points: [
      { es: 'Acepta Nequi, tarjeta y PSE. Si un pago se rechaza, ofrece otro medio sin repetir el pedido.', en: 'It takes Nequi, cards and PSE. If a payment is rejected, it offers another method without redoing the order.' },
      { es: 'Detecta pedidos repetidos por mala conexión, para no cobrar dos veces.', en: 'It catches orders repeated by a bad connection, to avoid charging twice.' },
      { es: 'Hay tiendas con precio para estudiantes de la UNAB y la UIS, que se abren al confirmar el correo universitario.', en: 'UNAB and UIS students get their own stores and prices after confirming their university email.' },
    ],
    shots: [
      { src: web, alt: { es: 'Portada de la tienda', en: 'Store front' } },
    ],
  },
  {
    title: { es: 'Red de distribuidores', en: 'Reseller network' },
    lead: { es: 'Cada distribuidor tiene su propio CRM dentro de la plataforma, con sus clientes, servicios, vencimientos y ventas.', en: 'Each reseller has their own CRM inside the platform, with their customers, services, due dates and sales.' },
    points: [
      { es: 'Un enlace de afiliación deja a cada cliente nuevo asociado a su distribuidor.', en: 'An affiliate link ties each new customer to their reseller.' },
      { es: 'El sistema avisa 5, 3 y 1 días antes de un vencimiento, con el mensaje de WhatsApp ya escrito.', en: 'The system gives notice 5, 3 and 1 days before a due date, with the WhatsApp message already written.' },
      { es: 'Las ventas aprobadas suman a un ranking mensual con premios en saldo.', en: 'Approved sales count toward a monthly ranking with balance prizes.' },
      { es: 'Un distribuidor puede sumar trabajadores a su equipo. Nadie ve clientes ajenos.', en: 'Resellers can add staff to their team. Nobody sees customers who are not theirs.' },
    ],
    shots: [
    ],
  },
  {
    title: { es: 'CRM del negocio', en: 'Business CRM' },
    lead: { es: 'El panel dice a quién escribirle hoy: servicios por vencer, clientes para recuperar, interesados pendientes y carritos sin terminar.', en: 'The panel shows who to message today: services about to expire, customers to win back, pending leads and unfinished carts.' },
    points: [
      { es: 'Los interesados pasan por un embudo, desde el primer contacto hasta la venta, con canal y valor cotizado.', en: 'Leads move through a funnel from first contact to sale, with their channel and quoted value.' },
      { es: 'Las plantillas de WhatsApp se editan en el panel y muestran cómo queda el mensaje.', en: 'WhatsApp templates are edited in the panel, with a preview of the message.' },
      { es: 'Hay un tope diario de mensajes por cliente y una lista de «No contactar».', en: 'There is a daily cap on messages per customer and a “Do not contact” list.' },
    ],
    shots: [
      { src: leads, alt: { es: 'Embudo de interesados', en: 'Lead funnel' } },
    ],
  },
  {
    title: { es: 'Fidelización con forma de juego', en: 'Loyalty as a game' },
    lead: { es: 'Comprar da tokens, mantener el ritmo cada mes sube una racha y la antigüedad da medallas. Todo se canjea en una tienda propia.', en: 'Buying earns tokens, keeping it up each month grows a streak, and time as a customer earns medals. It is all redeemed in a dedicated store.' },
    points: [
      { es: 'La racha tiene seis metas, con premios en la 2, la 4 y la 6. Un congelador ayuda a no perderla.', en: 'The streak has six goals, with prizes at 2, 4 and 6. A freeze helps customers keep it.' },
      { es: 'Las medallas llegan a los 6, 12, 18 y 24 meses y multiplican los tokens que se ganan.', en: 'Medals arrive at 6, 12, 18 and 24 months and multiply the tokens earned.' },
      { es: 'El dueño cambia los valores de los premios sin tocar código.', en: 'The owner changes prize values without touching code.' },
      { es: 'Si una compra se anula, sus tokens se devuelven. El saldo de regalo no suma puntos.', en: 'If a purchase is voided, its tokens are taken back. Gift balance earns no points.' },
    ],
    shots: [
      { src: racha, alt: { es: 'Mi Racha, con sus seis metas', en: 'My Streak and its six goals' } },
      { src: store, alt: { es: 'Nivel, tokens y medallas', en: 'Level, tokens and medals' } },
    ],
  },
  {
    title: { es: 'Pagos, costos y margen', en: 'Payments, costs and margin' },
    lead: { es: 'Junta ventas, recargas, reembolsos y pagos a proveedores para saber cuánto queda de verdad.', en: 'It brings together sales, top-ups, refunds and supplier payments to show what is really left.' },
    points: [
      { es: 'Cada costo tiene fecha de inicio, así que cambiarlo no altera el margen de las ventas anteriores.', en: 'Each cost has a start date, so changing it does not alter the margin on past sales.' },
      { es: 'Las ventas sin costo registrado se marcan aparte y no inflan la ganancia.', en: 'Sales with no recorded cost are flagged separately so they do not inflate profit.' },
      { es: 'Los soportes se anulan con un motivo en lugar de borrarse, y los reportes salen en CSV.', en: 'Records are voided with a reason instead of deleted, and reports export to CSV.' },
    ],
    shots: [
      { src: pagos, alt: { es: 'Compras y pagos en el panel', en: 'Purchases and payments in the panel' } },
    ],
  },
]

export default function Mazon() {
  return (
    <CaseIntro
      kicker={{ es: 'Cliente · en producción', en: 'Client work · in production' }}
      title="The Mazon"
      lead={{
        es: 'Un e-commerce de servicios digitales con red de distribuidores. Lo desarrollé solo y es uno de mis proyectos más grandes: tienda, pagos, billetera, CRM, fidelización, finanzas y soporte en una misma plataforma.',
        en: 'An e-commerce for digital services with a reseller network. I built it on my own and it is one of my largest projects: store, payments, wallet, CRM, loyalty, finance and support on a single platform.',
      }}
      url="https://themazon.com"
      cover={{ src: medallas, alt: { es: 'Panel de fidelización de The Mazon', en: 'The Mazon loyalty panel' } }}
      heading={{ es: 'La plataforma por dentro', en: 'Inside the platform' }}
      note={{ es: 'Las capturas del panel usan datos de prueba.', en: 'Panel screenshots use test data.' }}
      extras={[
        { title: { es: 'Asistente de compras', en: 'Shopping assistant' }, body: { es: 'El modelo entiende qué busca la persona y su presupuesto. Los precios y las tarjetas los arma el código, con datos de la tienda y un tope de gasto diario.', en: 'The model works out what the person wants and their budget. Code builds the prices and cards from store data, with a daily spending cap.' } },
        { title: { es: 'Seguridad', en: 'Security' }, body: { es: 'Verificación en dos pasos para administradores, registro de lo que hace cada uno y respaldo diario de la base.', en: 'Two-step verification for administrators, a log of what each one does and a daily database backup.' } },
        { title: { es: 'Pruebas', en: 'Tests' }, body: { es: 'Más de 60 archivos de pruebas cubren precios, pagos, premios, permisos y fallos de los servicios externos.', en: 'More than 60 test files cover pricing, payments, rewards, permissions and failures in outside services.' } },
      ]}
      stack="Cloudflare Pages · Workers · D1 · R2 · Bold · Brevo"
    >
      <Modules items={mazon} />
    </CaseIntro>
  )
}
