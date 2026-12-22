import {useEffect, useRef, useState} from 'react'
import {useLang} from '../i18n/lang'

export default function PC(){
  const es = useLang().lang === 'es'
  const host = useRef<HTMLDivElement>(null)
  const [state,setState]=useState<'idle'|'loading'|'ready'|'failed'>('idle')
  const [amount,setAmount]=useState(48)
  const [angle,setAngle]=useState(32)
  const scene=useRef<ReturnType<typeof import('./assembly').build> | undefined>(undefined)
  useEffect(()=>{
    if(state!=='loading') return
    let cancelled=false
    import('./assembly').then(({build})=>{
      if(cancelled)return
      scene.current=build(host.current!)
      setState('ready')
    }).catch(()=>{if(!cancelled)setState('failed')})
    return ()=>{cancelled=true}
  },[state])
  useEffect(()=>()=>scene.current?.dispose(),[])
  useEffect(()=>{scene.current?.draw(amount/100,angle)},[amount,angle,state])
  return <div id="pc" className="mt-10 border-y border-snow/25 py-6">
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div><h3 className="text-xl font-bold">{es?'Armar PCs es otro de mis hobbies':'I also build PCs'}</h3>
        <p className="text-fog">{es?'Una torre en miniatura que puedes girar y desmontar.':'Rotate and take apart a miniature PC tower.'}</p></div>
      {state!=='ready' && <button disabled={state==='loading'} onClick={()=>setState('loading')} className="cursor-pointer bg-gold px-5 py-3 font-semibold text-panel">
        {state==='loading'?'…':state==='failed'?(es?'Reintentar con WebGL':'Retry with WebGL'):(es?'Explorar en 3D':'Explore in 3D')}</button>}
    </div>
    {state==='failed' && <p role="status">{es?'El navegador no pudo abrir la escena 3D.':'The browser could not load the 3D scene.'}</p>}
    <div className={state==='ready'?'mt-5 grid items-center gap-6 md:grid-cols-[2fr_1fr]':'hidden'}>
      <div ref={host} aria-hidden className="aspect-[1.45] min-w-0"/>
      <div className="grid gap-6">
        <label>{es?'Separar componentes':'Separate parts'} · {amount}%<input className="mt-3 block w-full accent-gold" type="range" value={amount} onChange={e=>setAmount(+e.target.value)}/></label>
        <label>{es?'Girar':'Rotate'} · {angle}°<input className="mt-3 block w-full accent-gold" type="range" min="-180" max="180" value={angle} onChange={e=>setAngle(+e.target.value)}/></label>
        <p className="font-mono text-xs text-fog">{es?'Placa base · CPU · RAM · Gráfica · Fuente · Ventiladores':'Mainboard · CPU · RAM · GPU · PSU · Fans'}</p>
      </div>
    </div>
  </div>
}
