import { useLang } from '../i18n/lang'

const facts = [
  ['#agents', '1.º', 'UNAB Venture Challenge 2026', 'UNAB Venture Challenge 2026'],
  ['#flagship', 'SaaS', 'Fundador de Calaut.pro', 'Founder of Calaut.pro'],
  ['#timeline', '4.59', 'Promedio en Ingeniería de Sistemas', 'GPA in Systems Engineering'],
  ['https://koralion.org', 'Meta', 'Tech Provider con Koralion', 'Tech Provider with Koralion'],
]

export default function Highlights() {
  const es = useLang().lang === 'es'
  return (
    <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-px px-4 sm:px-6 lg:grid-cols-4">
      {facts.map(([href, big, spanish, english]) => (
        <li key={big}>
          <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="block h-full border-t-2 border-gold/70 bg-panel/60 p-4 hover:bg-panel">
            <strong className="block text-3xl font-bold text-gold">{big}</strong>
            <span className="text-sm text-fog">{es ? spanish : english}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
