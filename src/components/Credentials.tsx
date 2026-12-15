import {useLang} from '../i18n/lang'
import {ArrowUpRight} from 'lucide-react'

const profile='https://www.credly.com/users/jose-alejandro-tellez-prada'
const badges=[
  ['AWS Academy','Machine Learning for Natural Language Processing','2026','66deb2b5-17a4-4b48-bb96-72a06ef18929'],
  ['AWS Academy','Generative AI Foundations','2026','9f92d496-9afa-4897-8c02-7517e440cce4'],
  ['Disney Programs','Disney Programs (3–5 months)','2026','18eb6887-9946-475d-9d6f-a10059d0bd9f'],
  ['Cisco','Linux Unhatched','2026','e6dc8a4c-14a7-402d-bf13-f411d51480be'],
  ['AWS Academy','Machine Learning Foundations','2025','8ebc2b2d-7566-4472-80c4-3752cce0ea43'],
  ['AWS Academy','Data Engineering','2025','13fca195-ad9f-41b9-a08d-f10560e8d79f'],
  ['AWS Academy','Cloud Foundations','2025','c728ec8b-0111-4b8a-9fad-13918f1b2d57'],
]

export default function Credentials(){
  const {lang}=useLang()
  return <section id="credentials" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <h2 className="text-5xl font-extrabold text-snow">{lang==='es'?'Credenciales':'Credentials'}</h2>
      <a className="text-gold hover:underline" href={profile}>Credly ↗</a>
    </div>
    {badges.map(([issuer,title,year,id])=>
      <a key={title} href={id?'https://www.credly.com/badges/'+id+'/public_url':profile}
        className="grid grid-cols-[1fr_auto] items-center gap-x-4 border-t border-snow/25 py-4 hover:text-gold sm:grid-cols-[11rem_1fr_auto_auto]">
        <span className="text-sm text-fog">{issuer}</span>
        <strong className="row-start-2 sm:row-auto">{title}</strong>
        <span className="font-mono text-xs">{year}</span><ArrowUpRight size={17} aria-hidden/>
      </a>)}
  </section>
}
