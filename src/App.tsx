import Highlights from './components/Highlights'
import Inmas from './components/Inmas'
import Mazon from './components/Mazon'
import Hidrolavados from './components/Hidrolavados'
import Credentials from './components/Credentials'
import { MotionConfig } from 'framer-motion'
import Automation from './components/Automation'
import BeyondCode from './components/BeyondCode'
import Bucaratransit from './components/Bucaratransit'
import Conecta from './components/Conecta'
import Contact from './components/Contact'
import Flagship from './components/Flagship'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Nav from './components/Nav'
import Orchestration from './components/Orchestration'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Timeline from './components/Timeline'
import VariantSwitch from './components/VariantSwitch'

import { useLayoutEffect, useState } from 'react'
import { cases, classProject } from './data/cases'
import Work, { Solar } from './components/Work'
import { useLang } from './i18n/lang'

const details: Record<string, React.ComponentType> = {
  inmas: Inmas, mazon: Mazon, hidrolavados: Hidrolavados, agents: Conecta, automation: Automation, transit: Bucaratransit, flagship: Flagship, solar: Solar,
}

export default function App() {
  const [hash, setHash] = useState(location.hash)
  const es = useLang().lang === 'es'
  const id = hash.slice(1)
  const current = cases.findIndex(item => item[1] === id)
  const isClass = id === classProject[1]
  const Case = current >= 0 || isClass ? details[id] : null
  const next = cases[(current + 1) % cases.length]
  useLayoutEffect(() => {
    const sync = () => {
      setHash(location.hash)
    }
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  useLayoutEffect(() => {
    if (Case || !id) window.scrollTo({top:0,behavior:'instant'})
    else document.getElementById(id)?.scrollIntoView({behavior:'instant'})
  }, [Case, id])
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      {Case ? <main key={id} className="pt-24">
        <div className="mx-auto flex max-w-6xl justify-between px-5 font-mono text-sm text-gold">
          <a href="#work">← {es?'Destacados':'Selected work'}</a>
          <span>{isClass ? (es?'Proyecto de clase':'Class project') : `0${current+1} / 0${cases.length}`}</span>
        </div>
        <Case />
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-5 px-5 py-12 text-gold">
          <a href="#work">← {es?'Volver':'Back'}</a>
          <a href={'#'+next[1]}>{es?'Siguiente':'Next'} · {next[0]} →</a>
        </div>
      </main> : <main>
        <Hero />
        <Highlights />
        <Work />
        <Projects />
        <Timeline />
        <Credentials />
        <BeyondCode />
        <Orchestration />
        <Skills />
        <Contact />
      </main>}
      <Footer />
      {!Case && <VariantSwitch />}
    </MotionConfig>
  )
}
