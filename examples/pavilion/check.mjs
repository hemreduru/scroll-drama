import {paper} from './paper.mjs'
import {progress,beat} from './scene.mjs'
import assert from 'node:assert/strict'
for(let i=0;i<=1000;i++){
  const p=progress(-i,1700,700)
  const shot=paper(p)
  const reverse=paper(progress(-1000+(1000-i),1700,700))
  assert.deepEqual(shot,reverse)
  assert.equal(shot.faces.length,8)
  const coords=shot.faces.map(f=>f.coords.split(' '))
  for(let j=1;j<8;j++){
    assert.equal(coords[j][1],coords[j-1][0])
    assert.equal(coords[j][2],coords[j-1][3])
  }
  assert.equal(shot.crease,coords[4].slice(1,3).join(' '))
  for(const s of coords.flat()){
    const [x,y]=s.split(',').map(Number)
    assert.ok(x>4&&x<896&&y>4&&y<516)
  }
}
assert.throws(()=>beat(.1,.8,.2))
assert.equal(progress(0,600,600),1)
console.log(JSON.stringify([paper(0),paper(1)]))
