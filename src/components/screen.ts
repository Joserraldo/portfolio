import {WebGLRenderer, Scene, PerspectiveCamera, TextureLoader, SRGBColorSpace, Mesh, MeshBasicMaterial, BoxGeometry} from 'three'

export function mount(host: HTMLElement, src:string){
  const renderer=new WebGLRenderer({alpha:true,antialias:true})
  const canvas=renderer.domElement
  canvas.className='absolute inset-0 size-full'
  canvas.setAttribute('aria-hidden','true')
  const scene=new Scene()
  const camera=new PerspectiveCamera(34,16/9,.1,20)
  camera.position.z=3.55
  let active=true, frame=0, x=0, y=0
  const texture=new TextureLoader().load(src,()=>{
    if(!active)return
    const aspect=texture.image.width/texture.image.height
    screen.scale.set(Math.min(aspect,16/9),Math.min(1,16/9/aspect),1)
    host.append(canvas)
    host.querySelector('img')!.style.opacity='0'
    resize()
  })
  texture.colorSpace=SRGBColorSpace
  const edge=new MeshBasicMaterial({color:0xffcb3d})
  const face=new MeshBasicMaterial({map:texture})
  const screen=new Mesh(new BoxGeometry(2,2,.045),[edge,edge,edge,edge,face,edge])
  scene.add(screen)
  function resize(){
    renderer.setPixelRatio(Math.min(devicePixelRatio,2))
    renderer.setSize(host.clientWidth,host.clientHeight,false)
    renderer.render(scene,camera)
  }
  function render(){
    frame=0
    screen.rotation.x+=(x-screen.rotation.x)*.15
    screen.rotation.y+=(y-screen.rotation.y)*.15
    renderer.render(scene,camera)
    if(Math.abs(x-screen.rotation.x)+Math.abs(y-screen.rotation.y)>.001)frame=requestAnimationFrame(render)
  }
  function tilt(e:PointerEvent){
    const rect=host.getBoundingClientRect()
    x=e.type==='pointerleave'?0:(e.clientY-rect.top-rect.height/2)/rect.height*.24
    y=e.type==='pointerleave'?0:(e.clientX-rect.left-rect.width/2)/rect.width*.32
    if(!frame)frame=requestAnimationFrame(render)
  }
  const observer=new ResizeObserver(resize)
  observer.observe(host)
  host.addEventListener('pointermove',tilt)
  host.addEventListener('pointerleave',tilt)
  return ()=>{
    active=false
    observer.disconnect()
    cancelAnimationFrame(frame)
    host.removeEventListener('pointermove',tilt)
    host.removeEventListener('pointerleave',tilt)
    host.querySelector('img')!.style.opacity=''
    canvas.remove()
    screen.geometry.dispose()
    texture.dispose()
    edge.dispose()
    face.dispose()
    renderer.dispose()
  }
}
