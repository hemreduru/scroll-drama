import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync as file } from 'node:fs'
import { progress, beat, mountScene } from '../skills/scroll-drama/assets/scene.mjs'

test('the demos use the shipped module', () => {
  for (const dir of ['docs','examples/pavilion'])
    assert.deepEqual(file(dir+'/scene.mjs'),file('skills/scroll-drama/assets/scene.mjs'))
})
test('absolute progress clamps, reverses and handles zero travel',()=>{
  assert.equal(progress(40,2000,800),0)
  assert.equal(progress(-600,2000,800),.5)
  assert.equal(progress(-1300,2000,800),1)
  assert.equal(progress(0,600,600),1)
  assert.equal(beat(.15,.2,.8),0)
  assert.ok(Math.abs(beat(.5,.2,.8)-.5)<1e-8)
  assert.equal(beat(.9,.2,.8),1)
  assert.throws(()=>beat(.1,.5,.5))
})

test('batches updates, restores visibility, respects quiet mode and cleans up on errors',()=>{
  let id=0, top=0, pending=new Map(), listeners=new Map(), observer, disconnected=0
  const events={
    addEventListener:(name,fn)=>listeners.set(name,fn),
    removeEventListener:(name,fn)=>{if(listeners.get(name)===fn)listeners.delete(name)}
  }
  const media={...events, matches:false}
  globalThis.window={...events,matchMedia:()=>media}
  globalThis.document={...events,hidden:false}
  globalThis.requestAnimationFrame=fn=>{pending.set(++id,fn);return id}
  globalThis.cancelAnimationFrame=key=>pending.delete(key)
  globalThis.IntersectionObserver=class {
    constructor(fn){observer=fn}
    observe(){}
    disconnect(){disconnected++}
  }
  const flush=()=>{ const items=[...pending.values()];pending.clear();items.forEach(fn=>fn()) }
  const track={getBoundingClientRect:()=>({top,height:1800})}
  const stage={getBoundingClientRect:()=>({width:1024,height:800})}
  const poses=[]
  const instance=mountScene(track,stage,p=>poses.push(p))
  top=-500
  observer([{isIntersecting:false},{isIntersecting:true}])
  listeners.get('scroll')()
  listeners.get('scroll')()
  assert.equal(pending.size,1)
  flush()
  assert.deepEqual(poses,[0,.5])
  media.matches=true
  listeners.get('change')()
  flush()
  assert.equal(poses.at(-1),1)
  listeners.get('scroll')()
  assert.equal(pending.size,0)
  instance.refresh()
  instance.dispose()
  assert.equal(pending.size,0)
  assert.equal(listeners.size,0)
  assert.throws(()=>mountScene(track,stage,()=>{throw new Error('test')}),/test/)
  assert.equal(listeners.size,0)
  assert.equal(disconnected,2)
})
