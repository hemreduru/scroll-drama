// Original motion studies. All draw functions are pure in progress and viewport size.
const { sin, cos, PI, min, max } = Math
const tau = PI * 2
const sat = n => min(1, max(0, n))
const ease = t => (t = sat(t), t*t*(3-2*t))
const mix = (a,b,t) => a+(b-a)*t

export function lens(c, w, h, p, look = 0) {
  const size = min(w,h)
  c.clearRect(0,0,w,h)
  c.save()
  c.translate(w*.5,h*.5)
  c.scale(size/700,size/700)
  const open = ease(p/.68)
  const dock = ease((p-.56)/.44)
  const spin = -.81 + p*1.6 + look*.12
  const tilt = .72 - open*.57 + dock*.17 + look*.14
  const sx=sin(tilt),cx=cos(tilt),sz=sin(spin),cz=cos(spin)
  const project = ([a,b,d])=>{
    const y=b*cx-d*sx, z=b*sx+d*cx, scale=1640/(1640-z)
    return [(a*cz-y*sz)*scale, (a*sz+y*cz)*scale, z]
  }
  const fins = []
  const count = 84
  for(let i=0;i<count;i++){
    const a=tau*i/count+p*1.7
    const radius=202 + 18*sin(a*3+1)*open - 30*dock
    const r=114+14*cos(3*a+p*4)-open*43+dock*36
    const twist = (1-open)*(.42+.21*cos(2*a)) + open*1.15 - .92*dock
    const z= (1-dock)*(19+open*94)*sin(2*a+p*4)
    const center = [radius*cos(a), radius*sin(a), z]
    const axis=a+twist
    const ring=(x,y)=>project([center[0]+x*r*cos(axis),center[1]+x*r*sin(axis),center[2]+y*r*.99])
    const m=ring(0,0),u=ring(1,0),v=ring(0,1)
    fins.push({m,u,v,a})
  }
  fins.sort((a,b)=>a.m[2]-b.m[2])
  const color=(rgb,weight)=>'rgb('+rgb.map(v=>Math.round(min(255,v*weight))).join(',')+')'
  for (const {m,u,v,a} of fins) {
    const ax=u[0]-m[0], ay=u[1]-m[1], bx=v[0]-m[0], by=v[1]-m[1]
    const light= .61+.25*cos(a+spin+1.9)+.25*m[2]/260
    const hot = .56+.59*sat(light)
    const edge = .48+.72*sat(light)
    c.save()
    c.transform(ax,ay,bx,by,m[0],m[1])
    const grad=c.createLinearGradient(-1,-.22,.96,.25)
    grad.addColorStop(0,color([35,3,2],hot))
    grad.addColorStop(.33,color([101,9,0],hot))
    grad.addColorStop(.73,color([213,31,2],hot))
    grad.addColorStop(.96,color([255,65,11],hot))
    grad.addColorStop(1,color([255,115,41],edge))
    c.beginPath()
    c.arc(0,0,1,0,tau)
    c.fillStyle=grad
    c.fill()
    c.restore()
    // Stroke in screen space to keep the fine edges readable even edge-on.
    c.beginPath()
    for(let k=0;k<=64;k++){
      const t=k*tau/64
      c.lineTo(m[0]+ax*cos(t)+bx*sin(t),m[1]+ay*cos(t)+by*sin(t))
    }
    const rim=c.createLinearGradient(m[0]-ax,m[1]-ay,m[0]+ax,m[1]+ay)
    rim.addColorStop(0,color([255,49,7],edge))
    rim.addColorStop(.32,color([255,83,12],edge))
    rim.addColorStop(.78,color([255,160,79],edge))
    rim.addColorStop(1,color([255,88,16],edge))
    c.strokeStyle=rim
    c.lineWidth=1.55
    c.stroke()
  }
  c.restore()
}

function polygon(c, pts, fill, stroke) {
  c.beginPath()
  for (const point of pts) c.lineTo(...point)
  c.closePath()
  if(fill) { c.fillStyle=fill; c.fill() }
  if(stroke) { c.strokeStyle=stroke; c.stroke() }
}

export function pavilion(c,w,h,p){
  c.save()
  c.fillStyle='#b9dafc'
  c.fillRect(0,0,w,h)
  c.translate(w/2,h/2)
  const s=min(w/720,h/460)
  c.scale(s,s)
  const line='#17334c'
  const point=([x,y,z])=>[(x-y)*.82, (x+y)*.33-z*.94+65]
  const draw=(pts,color,edge=line)=>polygon(c,pts.map(point),color,edge)
  c.lineWidth=.6
  for(let i=-16;i<=16;i++) {
    draw([[i*32,-800,0],[i*32,800,0]],null,'#96bfe5')
    draw([[-800,i*32,0],[800,i*32,0]],null,'#96bfe5')
  }
  const split = ease(p)
  for(const x of [-151,151]) for (const y of [-81,81]) {
    c.setLineDash([3,5])
    draw([[x,y,0],[x,y,245]],null)
    c.setLineDash([])
  }
  c.lineWidth=1.15
  const slab=(x,y,z,h,top,face,side)=>{
    draw([[-x,y,z],[x,y,z],[x,y,z+h],[-x,y,z+h]],face)
    draw([[x,-y,z],[x,y,z],[x,y,z+h],[x,-y,z+h]],side)
    draw([[-x,-y,z],[x,-y,z],[x,y,z],[-x,y,z]],top)
  }
  slab(176,100,0,13,'#ecf6ff','#789abd','#4775ab')
  const base=13+split*32
  slab(151,81,base,91,'#b3d2ee','#497dba','#164683')
  for(let i=-145;i<151;i+=21){
    draw([[i,81,base],[i+3,81,base],[i+3,81,base+91],[i,81,base+91]],'#f5f8ee')
  }
  draw([[151,-38,base],[151,16,base],[151,16,base+74],[151,-38,base+74]],'#092945')
  const roof=base+91+split*70
  for(let i=0;i<5;i++){
    const a=-175+70*i
    const mid=[a+35,roof+39]
    const ridge=[[a,roof],mid,[a+70,roof]]
    for (let j=0;j<2;j++){
      const [x,t]=ridge[j], [u,v]=ridge[j+1]
      draw([[x,-105,t],[x,105,t],[u,105,v],[u,-105,v]],j?'#80a4dd':'#f9fbff')
      draw([[x,105,t],[u,105,v],[u,105,v-6],[x,105,t-6]],'#123671')
    }
  }
  c.restore()
}

export function typecut(c,w,h,p) {
  c.save()
  c.fillStyle='#d5f451'
  c.fillRect(0,0,w,h)
  c.fillStyle='#14180b'
  c.textAlign='center'
  c.textBaseline='middle'
  c.font='900 200px "Arial Black", Arial, sans-serif'
  const word='SHIFT'
  const k=w*.9/max(c.measureText(word).width,c.measureText('FORM').width)
  c.translate(w/2,h/2)
  c.scale(k,h/220)
  const n=19
  for(let i=0;i<n;i++){
    const t=ease((p-i/n*.45)/.55)
    const step=220/n
    c.save()
    c.beginPath()
    c.rect(-450,i*step-110,900,step+.35)
    c.clip()
    c.fillText(word,-t*700,9)
    c.fillText('FORM',(1-t)*700,9)
    c.restore()
  }
  c.restore()
}
