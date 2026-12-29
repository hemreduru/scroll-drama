import { lens, pavilion, typecut } from './art.mjs'
import { mountScene, clamp } from './scene.mjs'

const track = document.querySelector('#track')
const stage = track.querySelector('.stage')
const intro = track.querySelector('.intro')
const reduce = matchMedia('(prefers-reduced-motion: reduce)')

function study(root, draw) {
  const canvas = root.querySelector('canvas')
  const still = canvas.previousElementSibling
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  const slider = root.querySelector('input')
  const output = root.querySelector('output')
  const pose = { p: Number(slider.value)/1000, look: 0 }
  function paint(p = pose.p, look = pose.look) {
    const { width, height } = canvas.getBoundingClientRect()
    if (!width || !height) return
    const scale = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(1700000/(width*height)))
    const w = Math.round(width*scale), h = Math.round(height*scale)
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
    }
    draw(ctx, w, h, p, look)
    pose.p = p
    pose.look = look
    slider.value = Math.round(p * 1000)
    output.textContent = Math.round(p * 100) + '%'
    slider.setAttribute('aria-valuetext',output.textContent)
    if(root === stage) intro.style.transform = 'translateY('+(-p*2.8)+'%)'
  }
  canvas.hidden = false
  still.style.opacity = '0'
  if (root !== stage) {
    still.hidden = true
    canvas.removeAttribute('aria-hidden')
    canvas.setAttribute('role','img')
    canvas.setAttribute('aria-label',still.alt)
  }
  slider.parentElement.hidden = false
  slider.addEventListener('input', () => paint(Number(slider.value)/1000))
  paint()
  if ('ResizeObserver' in window) new ResizeObserver(()=>paint()).observe(canvas)
  else window.addEventListener('resize',()=>paint())
  return {paint,pose}
}

const main = study(stage, lens)
if (main) {
  track.classList.add('ready')
  let previous, previousQuiet
  const scene = mountScene(track, stage, (p, state)=>{
    const pinned = getComputedStyle(stage).position === 'sticky'
    const label = stage.querySelector('label')
    const caption = pinned ? 'Scroll or scrub' : 'Set the pose'
    if (label.textContent !== caption) label.textContent = caption
    const value = state.reduced || !pinned ? 0 : p
    if (previous !== value || state.reduced !== previousQuiet) {
      main.paint(value,0)
      previous = value
      previousQuiet = state.reduced
    }
  })
  let raf = 0, target = 0
  function aim(value) {
    target = clamp(value)*2-1
    if (!raf) raf = requestAnimationFrame(()=>{
      raf = 0
      if (!reduce.matches) main.paint(main.pose.p, target)
    })
  }
  const model = stage.querySelector('.model')
  model.addEventListener('pointermove',event=>{
    if (event.pointerType !== 'mouse' || reduce.matches) return
    const r = model.getBoundingClientRect()
    aim((event.clientX - r.left)/r.width)
  })
  model.addEventListener('pointerleave',()=>aim(.5))
  window.addEventListener('pagehide',e=>{ if (!e.persisted) scene.dispose() })
}
study(document.querySelector('#structure'), pavilion)
study(document.querySelector('#type'), typecut)
const copy = document.querySelector('.cmd button')
const code = document.querySelector('code')
copy.hidden = false
copy.addEventListener('click',async ()=>{
  try {
    await navigator.clipboard.writeText(code.textContent)
    copy.textContent = 'Copied'
  } catch {
    const range = document.createRange()
    range.selectNodeContents(code)
    const selection = getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    copy.textContent = 'Selected'
  }
  setTimeout(()=>{copy.textContent = 'Copy'},1800)
})
