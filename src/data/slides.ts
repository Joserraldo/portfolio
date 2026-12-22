import satelier0 from '../assets/s-atelier-0.webp'
import satelier1 from '../assets/s-atelier-1.webp'
import sart0 from '../assets/s-art-0.webp'
import skoralion0 from '../assets/s-koralion-0.webp'
import skskin0 from '../assets/s-kskin-0.webp'
import skskin1 from '../assets/s-kskin-1.webp'
import sbordados0 from '../assets/s-bordados-0.webp'
import sbordados1 from '../assets/s-bordados-1.webp'
import snexia0 from '../assets/s-nexia-0.webp'
import snexia1 from '../assets/s-nexia-1.webp'
import sfactory0 from '../assets/s-factory-0.webp'
import sfactory1 from '../assets/s-factory-1.webp'
import surban0 from '../assets/s-urban-0.webp'
import surban1 from '../assets/s-urban-1.webp'
import ssolar0 from '../assets/solar-juego.png'
import ssolar1 from '../assets/solar-plan.png'
import ssmart0 from '../assets/s-smart-0.webp'
import ssmart1 from '../assets/s-smart-1.webp'
import ssmart2 from '../assets/s-smart-2.webp'
import shuevos0 from '../assets/s-huevos-0.webp'
import shuevos1 from '../assets/s-huevos-1.webp'
import smano0 from '../assets/s-mano-0.webp'
import smano1 from '../assets/s-mano-1.webp'
import sperro0 from '../assets/s-perro-0.webp'
import sperro1 from '../assets/s-perro-1.webp'
import smnist0 from '../assets/s-mnist-0.webp'
import sclip0 from '../assets/s-clip-0.webp'
import sclip1 from '../assets/s-clip-1.webp'

/* Capturas extra para las slides de cada tarjeta. La clave es el inicio del nombre del proyecto. */
export const extra: Record<string, { contain?: boolean; slides: { src: string; label: { es: string; en: string } }[] }> = {
  'Andkloz Atelier': { slides: [{ src: satelier0, label: { es: 'Colección', en: 'Collection' } }, { src: satelier1, label: { es: 'Agenda de visitas', en: 'Fitting requests' } }] },
  'Andkloz Art': { slides: [{ src: sart0, label: { es: 'Galería', en: 'Gallery' } }] },
  'Koralion': { slides: [{ src: skoralion0, label: { es: 'Universidades aliadas', en: 'University partners' } }] },
  'K-Skin BGA': { slides: [{ src: skskin0, label: { es: 'Catálogo', en: 'Catalog' } }, { src: skskin1, label: { es: 'La tienda', en: 'The store' } }] },
  'Bordados Zapatoca': { slides: [{ src: sbordados0, label: { es: 'Catálogo', en: 'Catalog' } }, { src: sbordados1, label: { es: 'Pedido en tres pasos', en: 'Three-step order' } }] },
  'Nexia+': { slides: [{ src: snexia0, label: { es: 'Funciones', en: 'Features' } }, { src: snexia1, label: { es: 'Aliados', en: 'Partners' } }] },
  'Factory OS': { slides: [{ src: sfactory0, label: { es: 'Inicio', en: 'Home' } }, { src: sfactory1, label: { es: 'Planes', en: 'Plans' } }] },
  'Urban Mobility Hub': { slides: [{ src: surban0, label: { es: 'Inicio', en: 'Home' } }, { src: surban1, label: { es: 'Catálogo de vehículos', en: 'Vehicle catalog' } }] },
  'Solar Shield': { slides: [{ src: ssolar0, label: { es: 'El juego', en: 'The game' } }, { src: ssolar1, label: { es: 'Plan de misión', en: 'Mission plan' } }] },
  'SmartCity BGA': { slides: [{ src: ssmart0, label: { es: 'Mapa', en: 'Map' } }, { src: ssmart1, label: { es: 'Asistente', en: 'Assistant' } }, { src: ssmart2, label: { es: 'Dispositivos', en: 'Devices' } }] },
  'Inspección de huevos con YOLO': { contain: true, slides: [{ src: shuevos0, label: { es: 'Huevos enteros', en: 'Intact eggs' } }, { src: shuevos1, label: { es: 'Posible grieta', en: 'Possible crack' } }] },
  'Mano Musical': { slides: [{ src: smano0, label: { es: 'Modo juego', en: 'Game mode' } }, { src: smano1, label: { es: 'Ayuda', en: 'Help' } }] },
  'Puntos clave en perros': { contain: true, slides: [{ src: sperro0, label: { es: 'Aplicación', en: 'App' } }, { src: sperro1, label: { es: 'Predicciones', en: 'Predictions' } }] },
  'MNIST': { slides: [{ src: smnist0, label: { es: 'Predicción', en: 'Prediction' } }] },
  'Clipboard File Injector': { contain: true, slides: [{ src: sclip0, label: { es: 'Ventana de la extensión', en: 'Extension popup' } }, { src: sclip1, label: { es: 'Arrastrar y soltar', en: 'Drag and drop' } }] },
}
