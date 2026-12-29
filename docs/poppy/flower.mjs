// Each petal is a different print. Fine ridges follow rays from the petal's base.
import {beat} from '../scene.mjs'
const {cos,sin,PI,min,max,exp,abs,pow} = Math
const tau=2*PI
let seed=487
const random=()=> (seed=seed*16807%2147483647)/2147483647
function paper(size){
  const b=document.createElement('canvas')
  b.width=b.height=size
  return b.getContext('2d')
}
function petal(phase){
  const c=paper(640)
  c.translate(320,624)
  const span=1.38+random()*.23
  c.lineWidth=1.8
  let grain=0
  for(let i=0;i<1200;i++){
    const t=i/1200,a=span*(t-.5),u=phase+4*t
    const fold=sin(9*u+.58*sin(22*u))
    const ribs=sin(31*u+sin(54*u))*.7+sin(56*u)*.56
    const length=(520+13*fold+5*ribs+sin(142*u)*2+random()*3+31*sin(5*u))*
      pow(max(0,sin(PI*t)),.174)
    grain=.73*grain+random()*20-10
    const b=fold*24+ribs*11+grain+sin(15*u)*7
    const g=c.createLinearGradient(0,0,sin(a)*length,-cos(a)*length)
    g.addColorStop(0,'#1a0510')
    g.addColorStop(.21+sin(15*u)*.024+random()*.02,'#370515')
    g.addColorStop(.31,`rgb(`+(121+b)+` 1 11)`)
    g.addColorStop(.6,`rgb(`+(215+b)+` `+(11+b*.34)+` 8)`)
    g.addColorStop(.94,`rgb(`+(238+b)+` `+(31+b*.69)+` `+(13+b*.46)+`)`)
    g.addColorStop(1,`rgb(`+(244+b)+` `+(45+b*.75)+` 21)`)
    c.strokeStyle=g
    c.beginPath();c.moveTo(0,0)
    c.quadraticCurveTo(sin(a+.18*sin(2*u))*length*.55,-cos(a)*length*.55,
      sin(a)*length,-cos(a)*length)
    c.stroke()
  }
  c.globalCompositeOperation='source-atop'
  for(let i=0;i<6800;i++){
    c.fillStyle=random()>.48?'#3c0e0e1a':'#ffc9871e'
    c.fillRect(random()*630-315,-random()*604,1.3,1.6)
  }
  return c.canvas
}
function pollen(){
  const c=paper(530)
  c.translate(265,265)
  for(let i=0;i<640;i++){
    const r=93+random()*123, s=random()*6+2
    c.rotate(random()*tau)
    c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(32,r*.72,0,r)
    c.lineWidth=random()*3+.6
    c.strokeStyle=['#31121a','#551b1b','#a84d2a','#0d0e18'][i%4];c.stroke()
    c.beginPath();c.ellipse(0,r,s,2*s,random()*2,0,tau)
    c.fillStyle=i%8?'#231728':'#e98d36';c.fill()
    c.fillStyle='#ffba6f';c.fillRect(1,r-3,1.7,3)
  }
  for(let i=0;i<16;i++){
    c.rotate(tau/16)
    c.beginPath();c.ellipse(0,40,16,50,0,0,tau)
    c.fillStyle='#8c773f';c.fill();c.strokeStyle='#251409';c.lineWidth=4;c.stroke()
    c.fillStyle='#e3ba76';c.fillRect(-2,3,4,80)
  }
  return c.canvas
}
export function create(){
  seed=487
  const leaves=Array.from({length:10},(_,i)=>petal(i+.7))
  const heart=pollen()
  return (c,w,h,p,look)=>{
    const open=beat(p,.02,.78)
    const zoom=beat(p,.59,1)
    const s=min(w*.93,h)/1430*(1+.122*zoom)
    c.save()
    c.translate(w*(matchMedia('(max-aspect-ratio:1/1)').matches?.506:.568+.027*zoom),h*(.49-.016*zoom))
    c.scale(s,s)
    c.rotate(-.27+open*.83+look*.07)
    for(let i=0;i<10;i++){
      const q=beat(p,.023*i,.51+i*.041)
      const inner=i>=5
      const angle=tau*i/5+(inner?.57:0)
      c.save()
      c.rotate(angle+.19*(1-q)*cos(angle))
      const reach=(inner?.32:.58)+q*(inner?.53:.43)
      c.scale((inner?.68:.79)+.39*q,reach*(1+.05*sin(i*3)+look*.059*cos(angle)))
      c.rotate((1-q)*.65)
      if(inner){
        c.globalAlpha=.93
        c.drawImage(leaves[i],-310,-609)
        c.globalAlpha=1
      }
      c.drawImage(leaves[i],-320,-624)
      c.restore()
    }
    const size=330+104*open
    c.drawImage(heart,-size/2,-size/2,size,size)
    for(let i=0;i<61;i++){
      const radius=144+(74+i*8)*open
      const angle=i*42.31
      c.fillStyle=i%4?'#4a1b0c':'#ffb152'
      c.beginPath()
      c.ellipse(cos(angle)*radius,sin(angle)*radius,1+i%3,2+i%4,angle,0,tau)
      c.fill()
    }
    c.restore()
  }
}
