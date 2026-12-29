import {mountScene,beat} from './scene.mjs'
const modules={
  orbit:()=>import('./orbit/watch.mjs'),
  poppy:()=>import('./poppy/flower.mjs'),
  umbra:()=>import('./umbra/sky.mjs')
}
const id=document.body.className
const track=document.querySelector('#travel')
const stage=track.querySelector('.shot')
const slider=stage.querySelector('input')
const next=stage.querySelector('button')
const names=slider.dataset.names.split('|')
const chapter=stage.querySelector('.chapter')
const header=stage.querySelector('header')
const canvas=stage.querySelector('canvas')
const ctx=canvas.getContext('2d')
const quiet=matchMedia('(prefers-reduced-motion:reduce)')
if(ctx) modules[id]().then(({create})=>start(create()))

function start(draw){
  let value=0, look=0, previous, raf=0
  function paint(p){
    const w=canvas.clientWidth,h=canvas.clientHeight
    const scale=Math.min(2,window.devicePixelRatio,Math.sqrt(1900000/(w*h)))
    const width=Math.round(w*scale),height=Math.round(h*scale)
    if(canvas.width!==width||canvas.height!==height){
      canvas.width=width;canvas.height=height
    }
    value=p
    ctx.clearRect(0,0,width,height)
    draw(ctx,width,height,p,look)
    const ix=Math.round(p*2)
    if(chapter.dataset.index!==String(ix)){
      chapter.dataset.index=ix
      chapter.querySelector('b').textContent='0'+(ix+1)
      chapter.lastChild.nodeValue=' '+names[ix]
      if(id==='orbit'){
        header.querySelector('.kicker').textContent=['O—01   /   AUTOMATIC','O—01   /   EXPLODED VIEW','O—01   /   FACE ON'][ix]
        header.querySelector('.blurb').innerHTML=[
          'One centre. Three planes.<br>A study in mechanical time.',
          'A sapphire ring lifts.<br>The movement comes to light.',
          'A single revolution.<br>Back where we started.'
        ][ix]
      }
      next.firstElementChild.textContent=ix===2?'Reset':'Next'
      next.setAttribute('aria-label',ix===2?'Reset pose':'Next pose')
    }
    const percent=Math.round(p*100)+'%'
    slider.value=Math.round(p*1000)
    slider.style.setProperty('--pct',percent)
    slider.setAttribute('aria-valuetext',names[ix]+', '+percent)
    const move=beat(p,.12,.95)
    header.style.transform=id==='umbra'
      ?'translate(-50%,-50%) scale('+(1-.2*move)+')'
      :'translateY('+(-move*3)+'%) scale('+(1-(id==='poppy'?.235:.09)*move)+')'
    header.style.transformOrigin='left center'
    if(id==='umbra') header.style.transformOrigin='center'
  }
  canvas.hidden=false
  try {paint(.5)} catch(error){canvas.hidden=true;throw error}
  stage.querySelector('img').style.opacity=0
  slider.parentElement.hidden=false
  track.classList.add('live')
  const scene=mountScene(track,stage,(p,{reduced})=>{
    const fixed=reduced||getComputedStyle(stage).position!=='sticky'
    const progress=fixed?.5:p
    if(reduced) look=0
    paint(previous===progress?value:progress)
    previous=progress
  })
  // Scrubbing also moves the document, so switching to the wheel keeps the current pose.
  function seek(p,smooth){
    if(getComputedStyle(stage).position!=='sticky'){paint(p);return}
    const distance=track.offsetHeight-stage.offsetHeight
    if(!smooth) paint(p)
    window.scrollTo({top:track.offsetTop+p*distance,behavior:smooth?'smooth':'instant'})
  }
  slider.addEventListener('input',()=>seek(Number(slider.value)/1000,false))
  next.addEventListener('click',()=>seek([.5,1,0][Math.round(value*2)],true))
  stage.addEventListener('pointermove',event=>{
    if(event.pointerType!=='mouse'||quiet.matches) return
    look=event.clientX/stage.clientWidth*2-1
    if(!raf) raf=requestAnimationFrame(()=>{raf=0;paint(value)})
  })
  stage.addEventListener('pointerleave',()=>{look=0;paint(value)})
  window.addEventListener('pagehide',e=>{if(!e.persisted){scene.dispose();cancelAnimationFrame(raf)}})
}
