import inmas from '../assets/inmas-inicio.webp'
import mazon from '../assets/g-mazon-web.webp'
import hidro from '../assets/p-hidrolavados.webp'
import crm from '../assets/cde-inicio-admin.webp'
import calendar from '../assets/calaut-agenda-v2.webp'
import map from '../assets/bt-panel-admin-mapa.webp'
import chat from '../assets/p-unab360.webp'
import mars from '../assets/solar-juego.png'

// [nombre, ancla, imagen, frase es, frase en, etiqueta es, etiqueta en]
export const cases = [
  ['Calaut.pro','flagship',calendar,'Reservas y agenda para negocios','Online booking for service businesses','Mi SaaS','My SaaS'],
  ['CDE Conecta','agents',crm,'Un CRM con agentes de IA nacido en una hackatón','A CRM with AI agents, born at a hackathon','1.º UNAB Venture Challenge','1st UNAB Venture Challenge'],
  ['BUCARATRANSIT','transit',map,'Rutas en vivo y pagos con QR','Live routes and QR fares','Movilidad · equipo de 3','Mobility · team of 3'],
  ['Hidrolavados Solution','hidrolavados',hidro,'Web, sistema, app y videos para el taller de mi papá','Website, system, app and videos for my dad’s workshop','Negocio familiar','Family business'],
  ['The Mazon','mazon',mazon,'E-commerce con red de distribuidores','E-commerce with a reseller network','Cliente','Client work'],
  ['INMAS de Colombia','inmas',inmas,'Catálogo, drive y portal para clientes','Catalog, drive and customer portal','Cliente','Client work'],
  ['Solar Shield','solar',mars,'Una misión en Marte con datos de la NASA','A Mars mission built on NASA data','NASA Space Apps','NASA Space Apps'],
]

// Proyecto de clase: tiene caso, pero va aparte de los destacados.
export const classProject = ['UNAB 360','automation',chat,'Consultas académicas y reservas por chat','Grades and room bookings in chat','Proyecto de clase','Class project']
