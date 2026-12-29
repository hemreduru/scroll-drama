// Orthographic model. Metal faces are drawn once, then turned about their common axle.
import {beat} from '../scene.mjs'
const tau = 2*Math.PI
const {sin,cos,sqrt,min} = Math
function circle(c,r,x=0,y=0) {
  c.beginPath()
  c.arc(x,y,r,0,tau)
}
function disc(c,r,fill,x=0,y=0) {
  circle(c,r,x,y)
  c.fillStyle=fill
  c.fill()
}
function ring(c,r,w,fill) {
  circle(c,r)
  c.lineWidth=w
  c.strokeStyle=fill
  c.stroke()
}
function ramp(g,colors) {
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
  return g
}
const light=['#fbfcff','#858785','#454546','#9f9e99','#f7f6f1','#585958','#101112','#828381','#fbfcff']
const dark=['#292b2d','#010104','#757678','#151718','#333535','#030405','#141517','#595c5d','#292b2d']
const brass=['#85623e','#fff2c2','#a7752b','#533922','#cb9556','#ffe8a4','#63441e','#85623e']
const metal=(c,angle=0,stops=light)=>ramp(c.createConicGradient(angle,0,0),stops)
function around(c,n,draw) {
  c.save()
  for(let i=0;i<n;i++) { draw(i);c.rotate(tau/n) }
  c.restore()
}
function ticks(c,n,r,l,w,color) {
  c.fillStyle=color
  around(c,n,()=>c.fillRect(-w/2,-r,w,l))
}
function place(c,x,y,draw) {
  c.save();c.translate(x,y);draw();c.restore()
}
function gear(c,x,y,r,n) {
  place(c,x,y,()=>{
    const tint=metal(c,.8,n>40?brass:light)
    disc(c,r+1,'#080808')
    ticks(c,n,r,6,Math.PI*r/n,tint)
    ring(c,r-7,6,tint)
    ring(c,r-4,.85,'#fff9dc')
    ticks(c,6,r-9,r-10,5,tint)
    disc(c,13,tint);disc(c,9,'#171613')
    disc(c,6,metal(c,-.7));disc(c,4,'#830d34')
    disc(c,2,'#fcc1d1',1,-1)
  })
}
function works(c) {
  disc(c,237,metal(c,1))
  ring(c,232,3,'#222')
  ring(c,225,10,metal(c,-1,dark))
  disc(c,217,metal(c,-2,dark))
  for(let i=0;i<78;i++) ring(c,214-i*2.7,.5,'#ffffff3b')
  gear(c,29,-112,82,72);gear(c,-80,-37,55,42)
  gear(c,88,10,57,38);gear(c,-80,98,80,54);gear(c,60,117,57,46)
  gear(c,-6,32,42,37)
  // Brushed half rotor and its bearing.
  c.beginPath();c.arc(0,0,209,.95,3.98);c.arc(0,0,145,3.98,.95,true);c.closePath()
  c.fillStyle=metal(c,.4);c.fill();c.strokeStyle='#d9dbda';c.lineWidth=2;c.stroke()
  ticks(c,3,200,192,17,metal(c,.45))
  disc(c,40,metal(c,1.1));ring(c,32,8,'#191a19');disc(c,21,metal(c,-1))
  c.fillStyle='#242524';c.fillRect(-12,-2,24,4)
  around(c,8,()=>place(c,0,-203,()=>{
    disc(c,9,'#10100f');disc(c,7,metal(c,1))
    c.fillStyle='#0f1213';c.fillRect(-6,-1,12,2)
  }))
}
function dial(c) {
  disc(c,226,metal(c,0))
  disc(c,222,'#10100f')
  disc(c,215,metal(c,-2,['#17191b','#36393a','#141517','#202123','#3c3c39','#17191b']))
  ring(c,205,1,'#777')
  for(let i=0;i<105;i++) ring(c,170-1.6*i,.7,'#1114199c')
  ring(c,169,1,'#8a8b86')
  ticks(c,300,202,5,.65,'#c7c7bf')
  ticks(c,60,202,11,2,'white')
  c.textAlign='center'
  c.textBaseline='middle'
  around(c,12,i=>{
    c.fillStyle='#08090a';c.fillRect(-10,-190,20,44)
    c.fillStyle=metal(c,i);c.fillRect(-9,-191,18,42)
    c.fillStyle='#e7ff6a';c.fillRect(-6,-188,12,35)
    if(i===0){c.fillStyle='#151616';c.fillRect(-1,-188,2,35)}
    c.fillStyle='#ecebe5'
    c.font='bold 14px Arial'
    c.fillText(String(i*5||60).padStart(2,'0'),0,-133)
  })
  c.fillStyle='white';c.font='bold 22px Arial';c.fillText('O R B I T',0,-88)
  c.font='11px Arial';c.fillText('A U T O M A T I C',0,87)
  c.fillStyle='#e1ff44';c.fillText('O — 01',0,103)
  c.fillStyle='#f8faef';c.fillRect(85,-13,36,26)
  c.fillStyle='#151615';c.font='bold 19px Arial';c.fillText('27',103,1)
  c.save()
  for(const [a,w,l] of [[-.99,18,119],[.96,12,173]]) {
    c.save();c.rotate(a)
    c.shadowColor='#000';c.shadowBlur=6;c.shadowOffsetY=6
    c.fillStyle=metal(c,.85);c.fillRect(-w*.5,-l,w,l+21)
    c.shadowColor='transparent'
    c.fillStyle='#f1ffe2';c.fillRect(-w*.5+3,-l+3,w-6,l-27)
    c.restore()
  }
  c.restore()
}
function bezel(c) {
  ring(c,232,22,metal(c,-.4))
  ring(c,240,2,metal(c,-2))
  ring(c,230,18,metal(c,.5,dark))
  ring(c,220,3,metal(c,-.4))
  ring(c,217,4,'#0e1114')
  ticks(c,120,237,5,1.2,'#ffffff76')
  ticks(c,12,237,9,3,'#fff')
  c.beginPath();c.moveTo(-9,-238);c.lineTo(9,-238);c.lineTo(0,-222);c.fillStyle='#dcff22';c.fill()
  disc(c,216,ramp(c.createLinearGradient(-150,-160,154,144),
    ['#f1ffff55','#c7e1ff11','#c2eaff02','#ffffff00','#b5deff17']))
}
function texture(draw) {
  const b=document.createElement('canvas')
  b.width=b.height=1024
  const c=b.getContext('2d',{willReadFrequently:true})
  c.scale(2,2);c.translate(256,256)
  draw(c)
  let seed=13
  const pixels=c.getImageData(0,0,1024,1024),d=pixels.data
  for(let i=0;i<d.length;i+=4) if(d[i+3]) {
    seed=seed*16807%2147483647
    const noise=(seed/2147483647-.5)*17
    for(let k=0;k<3;k++) d[i+k]+=noise
  }
  c.putImageData(pixels,0,0)
  return b
}
function band(c,r,k,depth,colors,teeth=0,inner=0) {
  // A pair of front and rear half-cylinders. Cut a window through the bezel.
  const steel=ramp(c.createLinearGradient(-r,0,r,0),colors)
  c.beginPath()
  c.ellipse(0,0,r,r*k,Math.PI,0,Math.PI)
  c.ellipse(0,depth,r,r*k,0,0,Math.PI)
  c.closePath()
  if(inner) c.ellipse(0,depth,inner,inner*k,0,0,tau)
  c.fillStyle=steel
  c.fill('evenodd')
  if(teeth){
    for(let i=1;i<teeth;i++){
      const a=i/teeth*Math.PI,x=cos(a)*r,y=sin(a)*r*k
      c.fillStyle='#0a0c0dc9'
      c.fillRect(x,y-1,sin(a)*3,depth+1)
      c.fillStyle='#ffffff78'
      c.fillRect(x-1,y-1,sin(a),depth)
    }
  }
  c.beginPath()
  c.ellipse(0,depth,r,r*k,0,0,Math.PI)
  c.strokeStyle='#090b0e';c.lineWidth=2;c.stroke()
}
export function create() {
  const faces=[works,dial,bezel].map(texture)
  return (c,w,h,p,look)=>{
    const split=beat(p,.035,.43)*(1-beat(p,.61,.92))
    const turn=beat(p,.06,.93)
    const k=.835-.47*split+.157*turn+.007*look
    const tilt=.54+.23*split-.54*turn+.05*look
    const scale=min(w/615,h/632)*(1-.215*split)
    const offset=128*split
    c.save();c.translate(w*.48,h*.49)
    c.scale(scale,scale)
    if(split<1) {
      c.save()
      c.translate(0,272);c.scale(1,.071)
      const shadow=c.createRadialGradient(0,0,0,0,0,204)
      shadow.addColorStop(0,'#2d360133');shadow.addColorStop(1,'#2d360100')
      c.globalAlpha=1-split
      disc(c,205,shadow)
      c.restore()
    }
    c.rotate(tilt)
    const depth=sqrt(1-k*k)
    for(let index=0;index<3;index++) {
      const r=[238,226,243][index]
      const separation=(1-index)*(offset+21*depth)
      place(c,0,separation,()=>{
        if(index!==0){
          c.save()
          c.scale(1,k)
          c.globalAlpha=.42*(1-split)
          ring(c,r-12,31,'#020305')
          c.restore()
        }
        if(index===0){
          // Knurled crown and case shoulders.
          c.fillStyle=ramp(c.createLinearGradient(0,-34,0,34),light)
          c.fillRect(229,-14,22,28);c.fillRect(248,-34,29,68)
          for(let j=249;j<278;j+=4){
            c.fillStyle='#1314169c';c.fillRect(j,-34,2,68)
          }
          band(c,r,k,59*depth,light,96)
        } else if(index===1) band(c,r,k,21*depth,dark)
        else band(c,r,k,23*depth,light,116,212)
        c.scale(1,k)
        c.rotate(-tilt-.35+.35*turn+split*(index-1)*1.5)
        c.drawImage(faces[index],-256,-256,512,512)
        if(index===1){
          c.rotate(2.9+tau*p)
          c.fillStyle='#ff471c';c.fillRect(-1.7,-198,3.4,247)
          disc(c,7,'#fd4618',0,42);disc(c,11,'#e3e3da');disc(c,6,'#101010')
        }
      })
    }
    c.rotate(-tilt)
    const reveal=beat(split,.6,1)
    if(reveal>0){
      const offsetX=sin(tilt)*(offset+21*depth)
      const offsetY=-cos(tilt)*(offset+21*depth)
      // Project three points on the exposed outer edges into label space.
      const cues=[
        ['01',offsetX-238*cos(tilt)+49*k*sin(tilt),offsetY-238*sin(tilt)-49*k*cos(tilt),-199,-212],
        ['02',-193*cos(tilt)+116*k*sin(tilt),-193*sin(tilt)-116*k*cos(tilt),-225,-126],
        ['03',-offsetX+218*cos(tilt)+95*k*sin(tilt),-offsetY+218*sin(tilt)-95*k*cos(tilt),201,187]
      ]
      c.globalAlpha=reveal
      c.lineWidth=1.35
      c.strokeStyle='#11120f'
      c.font='bold 18px monospace'
      c.textBaseline='middle'
      for(const [label,x,y,tx,ty] of cues){
        const direction=tx<x?-1:1
        const end=x+(tx-x)*reveal
        const line=y+(ty-y)*reveal
        c.beginPath();c.moveTo(x,y);c.lineTo(end-direction*40,line);c.lineTo(end,line);c.stroke()
        disc(c,6,'#11120f',x,y);disc(c,3,'#ddff35',x,y)
        c.textAlign=direction===1?'left':'right'
        c.fillStyle='#11120f'
        c.fillText(label,end+direction*9,line)
      }
    }
    c.restore()
  }
}
