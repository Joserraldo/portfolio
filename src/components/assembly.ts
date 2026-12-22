import * as T from 'three'

export function build(host:HTMLElement){
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true})
  renderer.setPixelRatio(Math.min(devicePixelRatio,2))
  host.append(renderer.domElement)
  const scene=new T.Scene(), group=new T.Group()
  scene.add(group,new T.HemisphereLight(0xe2f6ff,0x4961b6,2))
  const key=new T.DirectionalLight(0xfff6e5,3)
  key.position.set(4,7,4)
  scene.add(key)
  const camera=new T.OrthographicCamera(-5,5,3.5,-3.5,.1,50)
  camera.position.set(0,4,12)
  camera.lookAt(0,0,0)
  const navy=0x182643, steel=0x617b9e, ivory=0xe4efff, gold=0xffb819, mint=0x43edda
  const materials=new Map<number,T.MeshStandardMaterial>()
  const block=new T.BoxGeometry()
  const moving:{part:T.Group,offset:number}[]=[]
  function layer(offset:number){
    const part=new T.Group()
    group.add(part)
    moving.push({part,offset})
    return part
  }
  function box(parent:T.Object3D,color:number,x:number,y:number,z:number,w:number,h:number,d:number){
    if(!materials.has(color))materials.set(color,new T.MeshStandardMaterial({color,roughness:.48,metalness:.22}))
    const m=new T.Mesh(block,materials.get(color))
    m.position.set(x,y,z)
    m.scale.set(w,h,d)
    parent.add(m)
    return m
  }
  const frame=layer(-.85),board=layer(-.42),cooler=layer(.7),gpu=layer(1.6),cover=layer(2.55)
  for(const y of [-1.65,1.65]){
    box(frame,ivory,0,y,0,3.15,.12,1.55)
    for(const x of [-1.28,1.28])if(y<0)box(frame,navy,x,-1.79,0,.32,.16,1.25)
  }
  for(const x of [-1.5,1.5])for(const z of [-.7,.7])box(frame,ivory,x,0,z,.12,3.3,.12)
  box(frame,steel,0,0,-.74,3,3.2,.06)
  box(frame,navy,-.05,-1.29,0,2.85,.56,1.39)
  for(let i=0;i<19;i++)box(frame,steel,-1.22+i*.09,-1.3,.7,.035,.3,.03)
  box(board,navy,-.29,.25,-.58,2.25,2.45,.14)
  for(let i=0;i<12;i++)box(board,steel,-1.23+i*.055,1.19,-.39,.028,.4,.21)
  for(let i=0;i<3;i++)box(board,mint,.13+i*.17,.82,-.34,.07,1,.33)
  box(board,gold,-.52,.75,-.47,.78,.78,.08)
  box(cooler,steel,-.52,.75,-.21,.86,.86,.38)
  box(gpu,navy,-.14,-.43,.05,2.47,.41,1.04)
  box(gpu,gold,-.14,-.29,.59,2.46,.08,.045)
  for(let i=0;i<24;i++)box(gpu,steel,-1.21+i*.092,-.48,.58,.04,.2,.05)
  const ring=new T.TorusGeometry(.424,.036,8,48)
  function fan(parent:T.Group,x:number,y:number,z:number,side:boolean){
    const f=new T.Group()
    parent.add(f)
    f.position.set(x,y,z)
    if(side)f.rotation.y=Math.PI/2
    f.add(new T.Mesh(ring,materials.get(side?mint:gold)))
    for(let i=0;i<9;i++){
      const a=i*Math.PI*2/9
      box(f,ivory,.24*Math.cos(a),.24*Math.sin(a),0,.29,.11,.04).rotation.z=a+.42
    }
    box(f,steel,0,0,.01,.19,.19,.08)
  }
  fan(cooler,-.52,.75,.03,false)
  for(const y of [-1,0,1])fan(frame,1.49,y,0,true)
  for(const y of [-1.57,1.57])box(cover,gold,0,y,.8,3,.045,.05)
  for(const x of [-1.47,1.47])box(cover,gold,x,0,.8,.045,3.17,.05)
  const glass=new T.MeshStandardMaterial({color:0x93d8ff,transparent:true,opacity:.13,depthWrite:false})
  box(cover,steel,0,0,.8,2.94,3.15,.02).material=glass
  function render(){
    if(!host.clientWidth)return
    renderer.setSize(host.clientWidth,host.clientHeight)
    renderer.render(scene,camera)
  }
  const observer=new ResizeObserver(render)
  observer.observe(host)
  return {
    draw(amount:number,angle:number){
      group.rotation.y=angle*Math.PI/180
      for(const {part,offset} of moving)part.position.z=(offset-.85)*amount
      camera.zoom=1.46-.4*amount
      camera.updateProjectionMatrix()
      render()
    },
    dispose(){
      observer.disconnect()
      ring.dispose()
      block.dispose()
      glass.dispose()
      materials.forEach(m=>m.dispose())
      renderer.domElement.remove()
      renderer.dispose()
    },
  }
}
