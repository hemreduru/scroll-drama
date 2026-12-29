import {mountScene} from './scene.mjs'
import {paper} from './paper.mjs'
const track=document.querySelector('.track')
const stage=track.querySelector('.stage')
const faces=stage.querySelectorAll('polygon')
const crease=stage.querySelector('polyline')
function draw(p){
  const view=paper(p)
  faces.forEach((face,i)=>{
    face.setAttribute('points',view.faces[i].coords)
    face.setAttribute('fill',view.faces[i].fill)
  })
  crease.setAttribute('points',view.crease)
}
track.classList.add('active')
try{
  const controller=mountScene(track,stage,(p,{reduced})=>{
    draw(!reduced&&getComputedStyle(stage).position==='sticky'?p:0)
  })
  window.addEventListener('pagehide',event=>{
    if (!event.persisted) controller.dispose()
  })
}catch(error){
  track.classList.remove('active')
  draw(0)
  throw error
}
