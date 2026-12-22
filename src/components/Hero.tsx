import { motion } from 'framer-motion'
import { ArrowRight, Download, GraduationCap, MapPin, Award } from 'lucide-react'
import { PROFILE, copy } from '../data/content'
import { useLang } from '../i18n/lang'
import { fadeUp, stagger } from './motion'
import Showcase from './Showcase'
import photo from '../assets/photo.webp'

/* Prototipo: ?hero=actual|lamina|retrato|portada para comparar composiciones. */
export type HeroVariant = 'actual' | 'lamina' | 'retrato' | 'portada'
export const HERO_VARIANTS: HeroVariant[] = ['actual', 'lamina', 'retrato', 'portada']
export function heroVariant(): HeroVariant {
  const v = new URLSearchParams(location.search).get('hero')
  return HERO_VARIANTS.includes(v as HeroVariant) ? (v as HeroVariant) : 'retrato'
}

function Intro({ compact = false }: { compact?: boolean }) {
  const { t, lang } = useLang()
  return (
    <>
      <motion.p variants={fadeUp} className="mt-6 text-lg font-semibold text-snow">
        {t(copy.hero.role)}
      </motion.p>
      <motion.p variants={fadeUp} className="mt-3 max-w-xl text-base leading-relaxed text-fog">
        {t(copy.hero.blurb)}
      </motion.p>
      <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
        <a href="#work" className="inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-2.5 text-sm font-semibold text-panel transition hover:bg-gold-soft">
          {t(copy.hero.ctaProjects)} <ArrowRight size={16} aria-hidden />
        </a>
        <a
          href={`cv/CV_Jose_Tellez_Prada_${lang.toUpperCase()}.pdf`}
          download
          className="inline-flex items-center gap-2 rounded-lg border border-snow/50 px-5 py-2.5 text-sm font-semibold text-snow transition hover:border-gold hover:text-gold"
        >
          <Download size={16} aria-hidden /> {t(copy.nav.cv)}
        </a>
      </motion.div>
      {!compact && (
        <motion.ul variants={fadeUp} className="mt-8 space-y-2 text-sm text-fog">
          <li className="flex items-center gap-2.5">
            <GraduationCap size={16} className="shrink-0 text-mint" aria-hidden /> {t(copy.hero.study)}
          </li>
          <li className="flex items-center gap-2.5">
            <Award size={16} className="shrink-0 text-mint" aria-hidden />
            <a className="underline underline-offset-4 hover:text-gold" href="#credentials">{t(copy.hero.open)}</a>
          </li>
        </motion.ul>
      )}
    </>
  )
}

function Location() {
  return (
    <motion.p variants={fadeUp} className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-gold">
      <MapPin size={13} aria-hidden /> {PROFILE.location}
    </motion.p>
  )
}

/** Retrato como lámina del plano: cotas en los bordes y rótulo de plano abajo. */
function Plate({ className = '' }: { className?: string }) {
  const { t } = useLang()
  return (
    <motion.figure variants={fadeUp} className={`relative ${className}`}>
      <span aria-hidden className="absolute -left-4 bottom-0 top-0 w-px bg-snow/50" />
      <span aria-hidden className="absolute -left-[21px] top-0 h-px w-3 bg-snow/50" />
      <span aria-hidden className="absolute -left-[21px] bottom-0 h-px w-3 bg-snow/50" />
      <span aria-hidden className="absolute -top-4 left-0 right-0 h-px bg-snow/50" />
      <span aria-hidden className="absolute -top-[21px] left-0 h-3 w-px bg-snow/50" />
      <span aria-hidden className="absolute -top-[21px] right-0 h-3 w-px bg-snow/50" />
      <img
        src={photo}
        alt={t(copy.hero.altPhoto)}
        width={800}
        height={1066}
        fetchPriority="high"
        className="block aspect-[4/5] w-full border border-snow/60 object-cover object-top"
      />
      <figcaption className="absolute -bottom-px left-0 right-0 flex justify-between border-t border-snow/60 bg-panel/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-fog">
        <span>JATP · 2026</span>
        <span>Esc 1:1</span>
      </figcaption>
    </motion.figure>
  )
}

export default function Hero() {
  const { t } = useLang()
  const v = heroVariant()
  const name = (cls: string) => (
    <motion.h1 variants={fadeUp} className={cls}>
      José Alejandro
      <br />
      <span className="text-gold">Téllez Prada</span>
    </motion.h1>
  )

  if (v === 'actual') {
    return (
      <section id="top" className="relative mx-auto max-w-6xl px-4 pb-20 pt-24 sm:px-6 md:pt-32">
        <motion.div variants={stagger(0.1)} initial="hidden" animate="show" className="grid items-center gap-12 md:grid-cols-[1fr_1fr]">
          <div>
            <motion.p variants={fadeUp} className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-gold">
              <img src={photo} alt={t(copy.hero.altPhoto)} className="size-14 rounded-full object-cover object-top ring-1 ring-gold" /> <MapPin size={13} aria-hidden /> {PROFILE.location}
            </motion.p>
            {name('text-[clamp(2.6rem,12vw,3.75rem)] font-extrabold text-snow sm:text-7xl md:text-[6vw] lg:text-[5.2rem]')}
            <Intro />
          </div>
          <Showcase />
        </motion.div>
      </section>
    )
  }

  /* A · Lámina: retrato grande como plano firmado; los proyectos tienen su propia franja debajo. */
  if (v === 'lamina') {
    return (
      <section id="top" className="relative mx-auto max-w-6xl px-4 pb-20 pt-24 sm:px-6 md:pt-32">
        <motion.div variants={stagger(0.1)} initial="hidden" animate="show">
          <div className="grid items-center gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
            <Plate className="mx-auto w-full max-w-[22rem] md:max-w-none" />
            <div>
              <Location />
              {name('text-[clamp(2.8rem,13vw,4rem)] font-extrabold text-snow sm:text-7xl lg:text-[6.2rem]')}
              <Intro />
            </div>
          </div>

        </motion.div>
      </section>
    )
  }

  /* B · Retrato: la foto ocupa la mitad derecha y se funde con el plano; el nombre la pisa. */
  if (v === 'retrato') {
    return (
      <section id="top" className="relative overflow-hidden">
        <motion.img
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.21, 0.47, 0.32, 0.98] }}
          src={photo}
          alt={t(copy.hero.altPhoto)}
          fetchPriority="high"
          className="pointer-events-none absolute right-0 top-0 h-[62vh] w-full object-cover object-[50%_20%] [mask-image:linear-gradient(to_bottom,black_55%,transparent)] md:right-[max(0px,calc((100%-80rem)/2))] md:h-full md:w-[min(46%,33rem)] md:[mask-image:linear-gradient(to_right,transparent,black_35%,black_85%,transparent),linear-gradient(to_bottom,black_70%,transparent)] md:[mask-composite:intersect]"
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-[50vh] sm:px-6 md:pt-40 md:pb-32">
          <motion.div variants={stagger(0.1)} initial="hidden" animate="show" className="md:w-[55%]">
            <Location />
            {name('text-[clamp(3rem,14vw,4.5rem)] font-extrabold text-snow drop-shadow-[0_2px_24px_rgba(11,26,75,0.9)] sm:text-8xl md:text-[min(7vw,6rem)]')}
            <Intro />
          </motion.div>
        </div>
      </section>
    )
  }

  /* C · Portada: composición editorial, la foto se encaja entre las dos líneas del nombre. */
  return (
    <section id="top" className="relative mx-auto max-w-6xl px-4 pb-20 pt-24 sm:px-6 md:pt-28">
      <motion.div variants={stagger(0.1)} initial="hidden" animate="show">
        <Location />
        <motion.h1 variants={fadeUp} className="relative text-[clamp(3.2rem,16vw,5rem)] font-extrabold leading-[0.86] text-snow sm:text-8xl lg:text-[10.5rem]">
          <span className="block">José Alejandro</span>
          <span className="flex items-end gap-4 md:gap-6">
            <span className="text-gold">Téllez</span>
            <img
              src={photo}
              alt={t(copy.hero.altPhoto)}
              fetchPriority="high"
              className="mb-2 hidden h-[0.95em] w-[1.6em] rounded-full border border-snow/60 object-cover object-[50%_30%] sm:block"
            />
            <span className="text-gold">Prada</span>
          </span>
        </motion.h1>
        <div className="mt-10 grid gap-10 md:grid-cols-[0.5fr_1fr]">
          <motion.img variants={fadeUp} src={photo} alt="" className="aspect-[4/5] w-full border border-snow/60 object-cover object-top sm:hidden" />
          <div className="hidden md:block">
            <p className="border-t border-snow/40 pt-3 font-mono text-xs uppercase tracking-widest text-fog">Bucaramanga · 7.12° N 73.12° W</p>
          </div>
          <div>
            <Intro />
          </div>
        </div>

      </motion.div>
    </section>
  )
}
