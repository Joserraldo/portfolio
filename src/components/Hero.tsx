import { motion } from 'framer-motion'
import { ArrowRight, Download, GraduationCap, MapPin, Award } from 'lucide-react'
import { PROFILE, copy } from '../data/content'
import { useLang } from '../i18n/lang'
import { fadeUp, stagger } from './motion'
import Showcase from './Showcase'
import photo from '../assets/photo.webp'

export default function Hero() {
  const { t, lang } = useLang()

  return (
    <section id="top" className="relative mx-auto max-w-6xl px-4 pb-20 pt-24 sm:px-6 md:pt-32">
      <motion.div
        variants={stagger(0.1)}
        initial="hidden"
        animate="show"
        className="grid items-center gap-12 md:grid-cols-[1fr_1fr]"
      >
        <div>
          <motion.p
            variants={fadeUp}
            className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-gold"
          >
            <img src={photo} alt={t(copy.hero.altPhoto)} className="size-14 rounded-full object-cover object-top ring-1 ring-gold" /> <MapPin size={13} aria-hidden /> {PROFILE.location}
          </motion.p>

          <motion.h1 variants={fadeUp} className="text-[clamp(2.6rem,12vw,3.75rem)] font-extrabold text-snow sm:text-7xl md:text-[6vw] lg:text-[5.2rem]">
            José Alejandro
            <br />
            <span className="text-gold">Téllez Prada</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-6 text-lg font-semibold text-snow">
            {t(copy.hero.role)}
          </motion.p>

          <motion.p variants={fadeUp} className="mt-3 max-w-xl text-base leading-relaxed text-fog">
            {t(copy.hero.blurb)}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-2.5 text-sm font-semibold text-panel transition hover:bg-gold-soft"
            >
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

          <motion.ul variants={fadeUp} className="mt-8 space-y-2 text-sm text-fog">
            <li className="flex items-center gap-2.5">
              <GraduationCap size={16} className="shrink-0 text-mint" aria-hidden /> {t(copy.hero.study)}
            </li>
            <li className="flex items-center gap-2.5">
              <Award size={16} className="shrink-0 text-mint" aria-hidden /> <a className="hover:text-gold underline underline-offset-4" href="#credentials">{t(copy.hero.open)}</a>
            </li>
          </motion.ul>
        </div>

        <Showcase />
      </motion.div>
    </section>
  )
}
