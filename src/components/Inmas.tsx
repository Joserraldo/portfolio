import inicio from '../assets/inmas-inicio.webp'
import catalog from '../assets/inmas-ficha.png'
import productos from '../assets/inmas-productos.webp'
import drive from '../assets/inmas-drive.webp'
import portal from '../assets/inmas-portal.webp'
import terceros from '../assets/inmas-terceros.webp'
import legales from '../assets/inmas-legales.webp'
import mail from '../assets/g-inmas-correo-pqrs.webp'
import CaseIntro from './CaseIntro'
import { Modules, type Module } from './CaseModules'

const inmas: Module[] = [
  {
    title: { es: 'Catálogo y cotización', en: 'Catalog and quotes' },
    lead: { es: 'El comprador busca por producto, uso u origen y arma su pedido. La página suma los kilos y prepara el mensaje de WhatsApp para ventas.', en: 'Buyers search by product, use or origin and build their order. The page adds up the kilos and prepares the WhatsApp message for the sales team.' },
    points: [
      { es: 'Las materias primas se combinan hasta llegar a las 5 toneladas mínimas. Si falta peso, la página avisa antes de dejar enviar.', en: 'Raw materials can be combined to reach the 5-tonne minimum. If the order is short, the page says so before letting it go.' },
      { es: 'Las dotaciones se piden desde una unidad y van en la misma cotización.', en: 'Workwear can be ordered from a single unit, within the same quote.' },
      { es: 'Cada producto tiene ficha con composición, empaques y preguntas frecuentes.', en: 'Each product has a page with its composition, packaging and common questions.' },
      { es: 'El equipo cambia fotos, textos, precios y familias desde el panel, también en el celular.', en: 'Staff change photos, copy, prices and product families from the panel, on a phone too.' },
    ],
    shots: [
      { src: catalog, alt: { es: 'Ficha del producto con cotización', en: 'Product page with quote' } },
      { src: productos, alt: { es: 'Catálogo en el panel', en: 'Catalog in the admin panel' } },
    ],
  },
  {
    title: { es: 'Drive de la empresa', en: 'Company drive' },
    lead: { es: 'Las fichas técnicas, los certificados y las remisiones quedan en un solo lugar. Al subir un archivo, el equipo decide quién lo ve.', en: 'Technical sheets, certificates and delivery notes live in one place. When uploading a file, staff decide who can see it.' },
    points: [
      { es: 'Se comparte con una persona, con todos los clientes, proveedores o conductores, o se queda interno.', en: 'Files can go to one person, to all customers, suppliers or drivers, or stay internal.' },
      { es: 'Los documentos con fecha de vencimiento se marcan 30 días antes y el sistema avisa por correo.', en: 'Documents with an expiry date are flagged 30 days ahead, and the system sends an email reminder.' },
      { es: 'Una carpeta completa se descarga en ZIP, con un índice que abre en Excel.', en: 'A whole folder downloads as a ZIP, with an index that opens in Excel.' },
      { es: 'El tipo de cada archivo se revisa por su contenido y nada se descarga sin sesión.', en: 'File types are checked by their contents, and nothing downloads without a session.' },
    ],
    shots: [
      { src: drive, alt: { es: 'Drive con carpetas, permisos y vencimientos', en: 'Drive with folders, permissions and expiry dates' } },
    ],
  },
  {
    title: { es: 'Portal de clientes y aliados', en: 'Customer and partner portal' },
    lead: { es: 'Clientes, proveedores y conductores entran con su documento y encuentran lo que INMAS les compartió, sin pedirlo por correo.', en: 'Customers, suppliers and drivers sign in with their ID and find what INMAS shared with them, with no need to ask by email.' },
    points: [
      { es: 'La cuenta se activa con un enlace de un solo uso que vence en 7 días. Nadie del equipo conoce la contraseña.', en: 'Accounts are activated with a single-use link that expires in 7 days. Nobody on the team knows the password.' },
      { es: 'Al subir varios documentos, cada persona recibe un solo correo con la lista.', en: 'When several documents are uploaded, each person gets a single email listing them.' },
      { es: 'Si se desactiva una cuenta, se cierran sus sesiones y sus archivos se conservan.', en: 'Deactivating an account closes its sessions and keeps its files.' },
    ],
    shots: [
      { src: portal, alt: { es: 'Documentos que ve un cliente', en: 'Documents as seen by a customer' } },
      { src: terceros, alt: { es: 'Clientes, proveedores y conductores', en: 'Customers, suppliers and drivers' } },
    ],
  },
  {
    title: { es: 'Documentos legales, PQRS y línea ética', en: 'Legal documents, requests and ethics line' },
    lead: { es: 'Cada política tiene un enlace permanente que muestra la versión vigente. Las solicitudes entran por el sitio y el equipo las atiende desde el panel.', en: 'Each policy has a permanent link that shows the current version. Requests come in through the site and staff handle them in the panel.' },
    points: [
      { es: 'El panel guarda el historial de versiones, permite compararlas y programa la próxima revisión.', en: 'The panel keeps version history, compares versions and schedules the next review.' },
      { es: 'La línea ética admite reportes anónimos y cada caso tiene estado y notas internas.', en: 'The ethics line accepts anonymous reports, and each case has a status and internal notes.' },
      { es: 'Cuando llega una PQRS, el equipo recibe un correo con la referencia y el enlace al caso.', en: 'When a request arrives, the team gets an email with its reference and a link to the case.' },
    ],
    shots: [
      { src: legales, alt: { es: 'Documentos legales con sus versiones', en: 'Legal documents and their versions' } },
      { src: mail, alt: { es: 'Aviso de una nueva PQRS', en: 'New request notification' } },
    ],
  },
]

export default function Inmas() {
  return (
    <CaseIntro
      kicker={{ es: 'Cliente · Floridablanca', en: 'Client work · Floridablanca' }}
      title="INMAS de Colombia"
      lead={{
        es: 'INMAS vende materias primas para nutrición animal y las despacha por toneladas. Hice el sitio donde el comprador arma su cotización y el sistema con el que la empresa maneja el catálogo, los documentos y los accesos de sus clientes.',
        en: 'INMAS sells raw materials for animal feed and ships them by the tonne. I built the site where buyers put together a quote, and the system the company uses to run its catalog, documents and customer access.',
      }}
      url="https://inmasdecolombia.com"
      cover={{ src: inicio, alt: { es: 'Inicio de inmasdecolombia.com', en: 'inmasdecolombia.com home page' } }}
      heading={{ es: 'Lo que hay detrás', en: 'What is behind it' }}
      note={{ es: 'Las capturas del panel y del portal usan empresas y documentos inventados.', en: 'Panel and portal screenshots use made-up companies and documents.' }}
      extras={[
        { title: { es: 'Asistente con IA', en: 'AI assistant' }, body: { es: 'Responde sobre los productos, arma la solicitud de cotización y agenda una visita o una llamada. Si el modelo falla, lleva a WhatsApp.', en: 'It answers product questions, builds the quote request and books a visit or a call. If the model fails, it hands over to WhatsApp.' } },
        { title: { es: 'Permisos y auditoría', en: 'Permissions and audit log' }, body: { es: 'Cada usuario interno puede ver o editar solo los módulos asignados, y los cambios quedan registrados.', en: 'Each staff user can view or edit only their assigned modules, and changes are logged.' } },
        { title: { es: 'Copias de seguridad', en: 'Backups' }, body: { es: 'El administrador descarga la base y los archivos en un ZIP, con un comando listo para restaurarlos.', en: 'The administrator downloads the database and files as a ZIP, with a command ready to restore them.' } },
      ]}
      stack="Next.js · Cloudflare Workers · D1 · R2 · Three.js · Brevo"
    >
      <Modules items={inmas} />
    </CaseIntro>
  )
}
