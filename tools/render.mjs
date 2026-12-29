// Optional maintainer tool. Run from the repository root with @napi-rs/canvas and gifenc.
import { createCanvas } from '@napi-rs/canvas'
import gifenc from 'gifenc'
import { writeFileSync } from 'node:fs'
import { lens,pavilion,typecut } from '../docs/art.mjs'
const {GIFEncoder, quantize, applyPalette} = gifenc
const make = (w,h) => createCanvas(w,h)
const ctx = canvas => canvas.getContext('2d')
for(const [name, draw, p] of [['iris',lens,0],['structure',pavilion,.69],['type',typecut,.27]]) {
  const b = name==='iris' ? make(900,900) : make(1080,690)
  draw(ctx(b),b.width,b.height,p)
  writeFileSync('docs/'+name+'.png', b.toBuffer('image/png'))
}
function hero(w,h,p){
  const b=make(w,h), c=ctx(b)
  c.scale(w/1200,h/630)
  c.fillStyle='#111110'
  c.fillRect(0,0,1200,630)
  const art=make(650,620)
  lens(ctx(art),650,620,p)
  c.drawImage(art,538,-2)
  c.fillStyle='#f5f3ed'
  c.font='bold 174px Arial, sans-serif'
  c.letterSpacing='-11px'
  c.fillText('Scroll',48,258)
  c.fillText('Drama',48,400)
  c.letterSpacing='0px'
  c.font='26px Arial, sans-serif'
  c.fillText('Cinematic web design for coding agents',57,474)
  c.fillStyle='#ff5924'
  c.fillRect(57,60,26,26)
  c.fillStyle='#f5f3ed'
  c.font='bold 20px Arial, sans-serif'
  c.fillText('hemreduru / scroll-drama',97,81)
  for(let i=0;i<60;i++){
    c.fillStyle=i/60<p?'#ff5924':'#666460'
    c.fillRect(58+i*8,549,2,13)
  }
  c.fillStyle='#ff5924'
  c.fillRect(57+p*474,541,6,29)
  return b
}
writeFileSync('docs/cover.png',hero(1200,630,0).toBuffer('image/png'))
function encode(name,w,h,draw){
  const gif=GIFEncoder()
  for(let i=0;i<64;i++){
    const p=(1-Math.cos(i*Math.PI/32))*.5
    const frame=draw(w,h,p)
    const data=ctx(frame).getImageData(0,0,w,h).data
    const palette=quantize(data,128)
    gif.writeFrame(applyPalette(data,palette),w,h,{palette,delay:60,repeat:0})
  }
  gif.finish()
  writeFileSync('docs/'+name+'.gif',gif.bytes())
}
encode('reel',840,441,hero)
encode('studies',840,265,(w,h,p)=>{
  const panel=make(w,h), b=make(w/2,h)
  pavilion(ctx(b),w/2,h,p)
  ctx(panel).drawImage(b,0,0)
  typecut(ctx(b),w/2,h,p)
  ctx(panel).drawImage(b,w/2,0)
  return panel
})
