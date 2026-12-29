// An imaginary coastline under a solar eclipse. Both the occluder and
// the reflected light use the same normalized measure of totality.
import {beat} from '../scene.mjs'
const {cos,sin,PI,min,max,pow,abs,exp} = Math
const tau=2*PI
const glow=(c,x,y,r,s)=>{
  const g=c.createRadialGradient(x,y,0,x,y,r)
  for(const [t,color] of s) g.addColorStop(t,color)
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
const blend=(a,b,t)=>'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(' ')+')'
function disc(c,x,y,r,fill) {
  c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=fill;c.fill()
}
export function create(){
  let seed=771
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  const stars=Array.from({length:490},()=>[rand(),rand(),rand()])
  const waves=Array.from({length:1600},()=>[rand(),rand(),rand(),rand()])
  const ridges=Array.from({length:6},(_,n)=>{
    const a=Array(1025).fill(0)
    for(let d=512;d>=1;d/=2){
      for(let j=d;j<1024;j+=d*2)
        a[j]=(a[j-d]+a[j+d])*.5+(rand()-.5)*pow(d/512,.74)
    }
    return a.map((v,i)=>v*.24+.08*sin(i/53+n*3))
  })
  return (c,w,h,p,look)=>{
    const q=beat(p,0,.96)
    const night=beat(p,.24,.87)
    const alignment=beat(p,.79,.96)
    const x=w*(.5+look*.009), y=h*(.39-.013*q)
    const r=min(h*.166,w*.215)*(1+.34*q)
    const sea=h*.707
    const sky=c.createLinearGradient(0,0,0,sea)
    sky.addColorStop(0,blend([17,29,77],[3,5,19],night))
    sky.addColorStop(.51,blend([115,106,177],[26,33,81],night))
    sky.addColorStop(.79,blend([254,150,125],[60,66,119],night))
    sky.addColorStop(1,blend([255,200,124],[243,115,91],night))
    c.fillStyle=sky;c.fillRect(0,0,w,h)
    for(const [a,b,t] of stars){
      c.globalAlpha=(.28+.67*night)*t
      disc(c,w*a,h*b*.65-h*q*.06,t*1.35,'#f8f6f9')
    }
    c.globalAlpha=1
    glow(c,x,y,r*3.1,[[0,'#ffec92'],[.32,'#ff9850be'],[.45,'#ff6a3768'],[.72,'#e135650f'],[1,'#ff000000']])
    if(alignment){
      c.globalAlpha=alignment
      glow(c,x,y,r*1.45,[[0,'#fff'],[.67,'#fff6b3'],[.71,'#ffbd73ad'],[.85,'#ff622a31'],[1,'#ffca9e00']])
      c.globalAlpha=1
    }
    disc(c,x,y,r,'#fffacf')
    const mx=x-r*1.23*(1-q),my=y-r*.16*(1-q)
    const moon=c.createLinearGradient(mx-r,my-r,mx+r,my+r)
    moon.addColorStop(0,blend([25,26,70],[5,7,22],night))
    moon.addColorStop(1,blend([69,44,106],[25,14,39],night))
    disc(c,mx,my,r*.974,moon)
    if(alignment){
      c.globalAlpha=alignment
      glow(c,x+r*.921,y-r*.366,r*.42,[[0,'white'],[.07,'#ffffd6'],[.22,'#fff39778'],[1,'#ff6a4700']])
      c.globalAlpha=1
    }
    // Six irregular rock faces. Keep a notch of light at the waterline.
    ridges.forEach((mountain,n)=>{
      const front=n/5
      const length=w*(1.22+.26*front*q)
      c.beginPath();c.moveTo(-2,sea+1)
      mountain.forEach((value,i)=>{
        const u=(i/1024-.5)*length
        const rise=(.22+value*.78)*pow(abs(2*u/w),.76)+.09*(1-front)-.032*front
        c.lineTo(x+u+front*look*w*.04,sea-h*max(-.01,rise*(1-.39*front)+.033*q))
      })
      c.lineTo(w+2,sea+1)
      c.fillStyle=blend([189-171*front,105-87*front,124-81*front],[72-64*front,60-52*front,101-76*front],night)
      c.fill()
    })
    const water=c.createLinearGradient(0,sea,0,h)
    water.addColorStop(0,blend([171,114,154],[67,61,103],night))
    water.addColorStop(.42,blend([59,59,114],[17,22,55],night))
    water.addColorStop(1,'#060b21')
    c.fillStyle=water;c.fillRect(0,sea,w,h-sea)
    c.save();c.beginPath();c.rect(0,sea,w,h-sea);c.clip()
    glow(c,x,sea,h*.34,[[0,'#ffb669a9'],[.5,'#ff773320'],[1,'#ff607300']])
    for(const [a,b,t,v] of waves){
      const k=b*b
      const xx=w*(a-.5)+h*.021*sin(v*82+q*7)
      const width=(.004+t*.096)*w*(.18+k)
      const shimmer=exp(-pow(xx/(r*(.53-.25*night+.19*k)),2))
      c.fillStyle=shimmer>v?'#ffe9a8':t>.51?'#c298c0':'#04051d'
      c.globalAlpha=(.24+shimmer*.66)*(1-.68*k)*(.24+t*.76)
      c.fillRect(x+xx-width/2,sea+k*(h-sea),width,.65+k*h*.004)
    }
    c.restore()
  }
}
