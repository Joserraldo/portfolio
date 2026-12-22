import { HERO_VARIANTS, heroVariant } from './Hero'

/** Solo en desarrollo: cambia entre composiciones del hero para compararlas. */
export default function VariantSwitch() {
  if (!import.meta.env.DEV) return null
  const current = heroVariant()
  return (
    <div className="fixed bottom-4 left-1/2 z-[60] flex -translate-x-1/2 gap-1 rounded-full border border-gold/60 bg-panel/95 p-1 font-mono text-xs shadow-2xl">
      {HERO_VARIANTS.map((v) => (
        <a key={v} href={`?hero=${v}`} className={`rounded-full px-3 py-1.5 uppercase ${v === current ? 'bg-gold text-panel' : 'text-fog hover:text-snow'}`}>
          {v}
        </a>
      ))}
    </div>
  )
}
